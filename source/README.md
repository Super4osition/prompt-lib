# source — 카드 원본 자료 (로컬)

구글 드라이브 대신 이 폴더가 카드 원본 보관함이다. 예전 드라이브 자료와 처리를 마친 새 자료를 함께 둔다.

- **새 자료**(인스타 캡처·PDF·메모)는 `input` 폴더에 넣는다. 동기화 때 카드로 만들거나 건너뛴 파일은 이 폴더(`source`)로 옮긴다. `input` 말고는 하위 폴더를 만들지 않는다.
- **처리 여부는 폴더가 아니라 `drive/manifest.json`으로 본다.** manifest에 없는 파일이 새 자료다. 새 자료의 manifest 키는 `local:<파일 이름>`이다.
- 원본 파일은 이 PC에만 둔다. GitHub에는 이 README만 올라간다 (`.gitignore`).
- 동기화 절차: `docs/DRIVE-SYNC.md`
- 예전 드라이브 파일은 드라이브 이름 그대로 받았다. manifest의 `title`로 찾는다.
  - 드라이브 zip을 풀 때 이름이 겹친 파일은 이렇게 저장됐다.
    - `Prompt23.pdf` = `1VQp3W4PqG5oVtY7UBFdceTzPyK8eGI37`, `Prompt23(1).pdf` = `1xhZDTkGJChvXkLuGnByjaHcmwoBXUnsW`
    - `Dark Vintage Cinematic Aesthetic.pdf`와 `(1)`은 내용이 똑같다 (`1EaDJmvd…` 카드 반영, `1EmsdeaoN…` 중복으로 건너뜀)
    - `3D Posters/ Doodles Prompt.pdf` → `3D Posters_ Doodles Prompt.pdf` (`/`는 파일 이름에 못 씀)
  - 구글 문서 2개는 `.docx`로 받았다.
- manifest의 `folder` 값(`Prompt-lib`, `AI_Prompt`)은 예전 드라이브 위치 기록으로만 남긴다.
