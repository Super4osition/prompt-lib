# 딸깍사전 — js/data-drive.js 카드 기준으로 drive/manifest.json 상태를 맞춘다.
#
#   powershell -ExecutionPolicy Bypass -File drive\update-manifest.ps1
#   powershell -ExecutionPolicy Bypass -File drive\update-manifest.ps1 -Skip "<fileId>=<이유>","<fileId>=<이유>"
#
# - 카드가 있는 파일 → imported, cards = 그 파일에서 만든 카드 id
# - -Skip 로 준 파일 → skipped, note = 이유
# - 이미 skipped/removed 인 파일은 그대로 둔다
# - data-drive.js 의 totalFiles, importedFiles(imported 파일 수), lastSync 를 갱신
# - 상태·카드·메모가 바뀐 파일은 syncedAt = 오늘 (기록 페이지의 '새로 추가된 기록' 기준)
# - js/data-manifest.js 를 다시 만든다 (log.html·tests.html이 읽는 manifest 사본)
param([string[]]$Skip = @())

$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
$dataPath = Join-Path $root 'js\data-drive.js'
$manPath = Join-Path $PSScriptRoot 'manifest.json'
$utf8 = New-Object System.Text.UTF8Encoding($false)

$js = [IO.File]::ReadAllText($dataPath, $utf8)
$man = [IO.File]::ReadAllText($manPath, $utf8) | ConvertFrom-Json

# 카드 id ↔ fileId (카드 안에서 id 가 fileId 보다 먼저 나온다)
$byFile = @{}
$tokens = [regex]::Matches($js, 'id: "(drive-[^"]+)"|fileId: "([^"]+)"')
$pendingId = $null
foreach ($t in $tokens) {
  if ($t.Groups[1].Success) { $pendingId = $t.Groups[1].Value }
  elseif ($pendingId) {
    $f = $t.Groups[2].Value
    if (-not $byFile.ContainsKey($f)) { $byFile[$f] = New-Object System.Collections.ArrayList }
    [void]$byFile[$f].Add($pendingId)
    $pendingId = $null
  }
}

$skipMap = @{}
foreach ($s in $Skip) { $k, $v = $s -split '=', 2; $skipMap[$k.Trim()] = $v }

$unknown = @($byFile.Keys | Where-Object { -not $man.files.PSObject.Properties[$_] })
if ($unknown.Count) { throw "manifest에 없는 fileId: $($unknown -join ', ')" }

# 카드의 drive.modifiedTime 이 manifest 와 같은지 (원본이 바뀌었는지 판단하는 기준이라 틀리면 안 된다)
$bad = @()
$tm = [regex]::Matches($js, 'fileId: "([^"]+)", title: "[^"]*", modifiedTime: "([^"]+)" \}')
if ($tm.Count -ne [regex]::Matches($js, 'fileId: "').Count) { throw "drive: { fileId, title, modifiedTime } 형식이 아닌 카드가 있다 (문자열 하나로만 적을 것)" }
foreach ($m in $tm) {
  $f = $m.Groups[1].Value
  if ($man.files.PSObject.Properties[$f] -and $man.files.$f.modifiedTime -ne $m.Groups[2].Value) { $bad += $f }
}
if ($bad.Count) { throw "카드와 manifest의 modifiedTime 불일치: $(($bad | Select-Object -Unique) -join ', ')" }

$today = (Get-Date).ToString('yyyy-MM-dd')
$changed = 0
foreach ($p in $man.files.PSObject.Properties) {
  $id = $p.Name; $e = $p.Value
  # 기록 페이지용 필드: folder(들어 있는 폴더), syncedAt(반영·건너뜀으로 처리한 날)
  if (-not $e.PSObject.Properties['folder']) { $e | Add-Member -NotePropertyName folder -NotePropertyValue 'AI_Prompt' }
  if (-not $e.PSObject.Properties['syncedAt']) { $e | Add-Member -NotePropertyName syncedAt -NotePropertyValue '' }
  $before = "$($e.status)|$(@($e.cards) -join ',')|$($e.note)"
  if ($byFile.ContainsKey($id)) {
    $e.status = 'imported'
    $e.cards = [string[]]$byFile[$id].ToArray()
    $e.note = ''
  } elseif ($skipMap.ContainsKey($id)) {
    $e.status = 'skipped'
    $e.cards = [string[]]@()
    $e.note = $skipMap[$id]
  } elseif ($e.status -eq 'imported') {
    $e.status = 'pending'   # 카드가 지워졌으면 다시 대기
    $e.cards = [string[]]@()
  }
  $after = "$($e.status)|$(@($e.cards) -join ',')|$($e.note)"
  if ($e.status -eq 'pending') { $e.syncedAt = '' }
  elseif ($after -ne $before -or -not $e.syncedAt) { $e.syncedAt = $today; $changed++ }
}

$man.lastSync = $today
$manJson = ConvertTo-Json -InputObject $man -Depth 6
[IO.File]::WriteAllText($manPath, $manJson, $utf8)
# 파일을 더블클릭해 연 기록 페이지(log.html)는 JSON을 읽을 수 없어 같은 내용을 JS로도 쓴다
$manJsPath = Join-Path $root 'js\data-manifest.js'
[IO.File]::WriteAllText($manJsPath, "/* 자동 생성: drive/update-manifest.ps1 — 손으로 고치지 말 것 (원본: drive/manifest.json) */`nwindow.DDALKKAK_MANIFEST = $manJson;`n", $utf8)

$all = @($man.files.PSObject.Properties | ForEach-Object { $_.Value })
$imp = @($all | Where-Object status -eq 'imported').Count
$skp = @($all | Where-Object status -eq 'skipped').Count
$pen = @($all | Where-Object status -eq 'pending').Count

$js = [regex]::Replace($js, 'importedFiles: \d+', "importedFiles: $imp")
$js = [regex]::Replace($js, 'totalFiles: \d+', "totalFiles: $($all.Count)")
$js = [regex]::Replace($js, 'lastSync: "[^"]*"', "lastSync: `"$today`"")
[IO.File]::WriteAllText($dataPath, $js, $utf8)

$cards = 0; foreach ($k in $byFile.Keys) { $cards += $byFile[$k].Count }
"파일 $($all.Count)개: 반영 $imp · 건너뜀 $skp · 대기 $pen / 드라이브 카드 $($cards)장 · 이번에 바뀐 파일 $changed"
