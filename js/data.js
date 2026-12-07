/* 딸깍사전 — 기본 프롬프트 데이터
 *
 * 수록 기준: 아래 중 하나 이상을 근거로 갖는 프롬프트만 싣는다.
 *   paper     : 논문으로 효과가 측정·보고된 기법
 *   official  : AI 기업(Anthropic, OpenAI, Google 등)의 공식 가이드
 *   community : 대회 수상·널리 인용된 공개 저장소 등 커뮤니티 검증
 *   classic   : AI 이전부터 쓰인 검증된 사고·글쓰기 방법론을 프롬프트로 옮긴 것
 *
 * 변수는 {{변수명}} 형식. 앱에서 자동으로 입력칸이 만들어진다.
 * 새 카드를 추가할 때는 아래 객체 하나를 복사해 id만 겹치지 않게 바꾸면 된다.
 */

window.DDALKKAK_CATEGORIES = [
  { key: "reasoning", label: "추론·사고" },
  { key: "verify", label: "검증·환각 줄이기" },
  { key: "structure", label: "구조·프레임워크" },
  { key: "meta", label: "메타·프롬프트 개선" },
  { key: "learning", label: "학습·설명" },
  { key: "writing", label: "글쓰기·요약" },
  { key: "planning", label: "기획·의사결정" },
  { key: "legal", label: "법률·계약" },
  { key: "coding", label: "코딩·개발" },
  { key: "image", label: "이미지 생성" },
];

window.DDALKKAK_SOURCE_TYPES = {
  paper: { label: "논문", desc: "논문에서 효과가 측정·보고됨" },
  official: { label: "공식 가이드", desc: "AI 기업 공식 문서에서 권장" },
  community: { label: "커뮤니티 검증", desc: "대회 수상·널리 인용된 공개 자료" },
  classic: { label: "고전 방법론", desc: "AI 이전부터 검증된 방법을 프롬프트로" },
  drive: { label: "드라이브 수집", desc: "내 구글 드라이브 Prompt-lib 폴더에서 가져온 자료 (검증 전)" },
  mine: { label: "내 프롬프트", desc: "직접 추가한 카드" },
};

window.DDALKKAK_PROMPTS = [
  /* ───────────── 추론·사고 ───────────── */
  {
    id: "zero-shot-cot",
    title: "단계별로 생각하기",
    en: "Zero-shot Chain-of-Thought",
    cat: "reasoning",
    type: "paper",
    summary: "질문 끝에 한 문장을 붙여 모델이 중간 추론을 쓰게 만든다. 가장 유명한 한 줄 프롬프트.",
    when: "산수·논리·다단계 판단처럼 중간 과정이 필요한 질문.",
    original: "Let's think step by step.",
    prompt: `{{질문}}

단계별로 차근차근 생각해 봅시다.`,
    tip: "최신 추론 모델(사고 모드가 있는 모델)은 이미 내부에서 단계별 추론을 하므로 효과가 작을 수 있다. 일반 모델·빠른 모델에서 효과가 크다.",
    tags: ["CoT", "추론", "수학", "한 줄"],
    sources: [{ name: "Kojima et al. (2022) Large Language Models are Zero-Shot Reasoners", url: "https://arxiv.org/abs/2205.11916" }],
  },
  {
    id: "few-shot-cot",
    title: "풀이 예시 보여주기",
    en: "Few-shot Chain-of-Thought",
    cat: "reasoning",
    type: "paper",
    summary: "풀이 과정까지 적힌 예시를 1~3개 먼저 보여주면, 모델이 같은 방식으로 추론한다.",
    when: "원하는 풀이 방식·형식이 분명하고 예시를 만들 수 있을 때.",
    prompt: `다음 예시처럼 풀이 과정을 쓴 뒤 답하세요.

[예시]
질문: {{예시_질문}}
풀이: {{예시_풀이_과정}}
답: {{예시_답}}

[문제]
질문: {{질문}}
풀이:`,
    tip: "예시는 실제 문제와 형식은 같고 내용은 다르게. 예시 2~3개가 1개보다 안정적이다.",
    tags: ["CoT", "예시", "few-shot", "추론"],
    sources: [{ name: "Wei et al. (2022) Chain-of-Thought Prompting Elicits Reasoning in LLMs", url: "https://arxiv.org/abs/2201.11903" }],
  },
  {
    id: "self-consistency",
    title: "여러 번 풀고 다수결",
    en: "Self-Consistency",
    cat: "reasoning",
    type: "paper",
    summary: "서로 독립적인 풀이를 여러 개 만든 뒤 가장 많이 나온 답을 고른다.",
    when: "정답이 하나로 정해지는 문제에서 실수를 줄이고 싶을 때.",
    prompt: `다음 문제를 서로 독립적인 3가지 방식으로 풀어 주세요.
각 풀이는 앞의 풀이를 참고하지 말고 처음부터 새로 추론하세요.

마지막에 세 답을 비교해 가장 많이 일치하는 답을 최종 답으로 제시하고,
답이 서로 다르다면 어느 풀이에서 무엇이 달라졌는지 설명하세요.

문제: {{문제}}`,
    tip: "논문의 원래 방식은 같은 질문을 여러 번 따로 돌려(샘플링) 다수결하는 것이다. 이 카드는 한 번의 요청으로 흉내 낸 버전이며, 중요한 문제는 새 대화에서 여러 번 돌려 비교하는 편이 더 정확하다.",
    tags: ["다수결", "추론", "정확도", "수학"],
    sources: [{ name: "Wang et al. (2022) Self-Consistency Improves Chain of Thought Reasoning", url: "https://arxiv.org/abs/2203.11171" }],
  },
  {
    id: "tree-of-thoughts",
    title: "세 전문가 토론",
    en: "Tree-of-Thought Prompting",
    cat: "reasoning",
    type: "community",
    summary: "가상의 전문가 셋이 한 단계씩 생각을 공유하고, 틀린 사람은 빠지게 해서 여러 갈래를 탐색한다.",
    when: "답이 하나로 바로 떨어지지 않고 여러 경로를 비교해야 하는 문제.",
    prompt: `세 명의 서로 다른 전문가가 이 질문에 답한다고 상상해 보세요.
모든 전문가는 자신의 생각을 한 단계씩 적어 그룹과 공유합니다.
그다음 모든 전문가가 다음 단계로 넘어가고, 이를 반복합니다.
어느 시점에든 자신이 틀렸다는 것을 깨달은 전문가는 토론에서 빠집니다.
마지막에 남은 결론을 정리해 주세요.

질문: {{질문}}`,
    tip: "원 논문(Tree of Thoughts)은 코드로 탐색 트리를 돌리는 방식이고, 이 한 문단 버전은 그 아이디어를 단일 프롬프트로 옮겨 널리 퍼진 것이다.",
    tags: ["ToT", "전문가", "토론", "탐색"],
    sources: [
      { name: "Dave Hulbert, tree-of-thought-prompting (GitHub)", url: "https://github.com/dave1010/tree-of-thought-prompting" },
      { name: "Yao et al. (2023) Tree of Thoughts", url: "https://arxiv.org/abs/2305.10601" },
    ],
  },
  {
    id: "step-back",
    title: "한 걸음 물러나 원리부터",
    en: "Step-Back Prompting",
    cat: "reasoning",
    type: "paper",
    summary: "바로 답하지 말고, 질문 뒤에 있는 일반 원리·개념을 먼저 끌어낸 다음 그걸로 답하게 한다.",
    when: "물리·화학·법률처럼 원리를 적용해야 하는 질문, 세부사항에 매몰되기 쉬운 질문.",
    prompt: `질문에 바로 답하지 마세요.

1단계: 한 걸음 물러나서, 이 질문의 바탕이 되는 더 일반적인 원리·개념·규칙이 무엇인지 먼저 적어 주세요.
2단계: 1단계에서 찾은 원리를 근거로 원래 질문에 답해 주세요.

질문: {{질문}}`,
    tags: ["원리", "추상화", "추론", "과학"],
    sources: [{ name: "Zheng et al. (2023) Take a Step Back (Google DeepMind)", url: "https://arxiv.org/abs/2310.06117" }],
  },
  {
    id: "least-to-most",
    title: "쉬운 것부터 쪼개 풀기",
    en: "Least-to-Most Prompting",
    cat: "reasoning",
    type: "paper",
    summary: "큰 문제를 쉬운 하위 문제로 나누고, 앞의 답을 이용해 순서대로 푼다.",
    when: "한 번에 풀기엔 복잡하지만 작은 단계로 나눌 수 있는 문제.",
    prompt: `다음 문제를 두 단계로 풀어 주세요.

1. 분해: 이 문제를 풀기 위해 먼저 해결해야 할 하위 문제들을 쉬운 것부터 순서대로 나열하세요.
2. 순차 풀이: 하위 문제를 하나씩 풀되, 앞에서 얻은 답을 다음 풀이에 활용하세요.

마지막에 원래 문제의 답을 정리하세요.

문제: {{문제}}`,
    tags: ["분해", "하위 문제", "추론"],
    sources: [{ name: "Zhou et al. (2022) Least-to-Most Prompting", url: "https://arxiv.org/abs/2205.10625" }],
  },
  {
    id: "plan-and-solve",
    title: "계획 세우고 풀기",
    en: "Plan-and-Solve",
    cat: "reasoning",
    type: "paper",
    summary: "\"단계별로\"보다 한 발 더: 먼저 문제를 이해하고 계획을 세운 뒤 실행하게 한다.",
    when: "단계별 사고만으로는 단계를 빠뜨리는 다단계 문제.",
    original: "Let's first understand the problem and devise a plan to solve the problem. Then, let's carry out the plan and solve the problem step by step.",
    prompt: `{{문제}}

먼저 문제를 이해하고, 문제를 풀기 위한 계획을 세워 봅시다.
그다음 계획을 실행하면서 단계별로 문제를 풀어 봅시다.`,
    tags: ["계획", "CoT", "추론", "한 줄"],
    sources: [{ name: "Wang et al. (2023) Plan-and-Solve Prompting", url: "https://arxiv.org/abs/2305.04091" }],
  },
  {
    id: "deep-breath",
    title: "심호흡하고 한 단계씩",
    en: "OPRO 최적 문장",
    cat: "reasoning",
    type: "paper",
    summary: "AI가 스스로 최적화해 찾아낸 지시문. 사람이 만든 \"단계별로\"보다 높은 점수를 받았다.",
    when: "수학 서술형 등 다단계 추론 문제의 끝맺음 문장으로.",
    original: "Take a deep breath and work on this problem step-by-step.",
    prompt: `{{문제}}

심호흡을 하고, 이 문제를 한 단계씩 풀어 보세요.`,
    tip: "논문은 PaLM 2 기준 결과다. 모델마다 최적 문장이 달라 효과는 모델에 따라 차이가 있다.",
    tags: ["OPRO", "최적화", "한 줄", "수학"],
    sources: [{ name: "Yang et al. (2023) Large Language Models as Optimizers (Google DeepMind)", url: "https://arxiv.org/abs/2309.03409" }],
  },
  {
    id: "ape-sure",
    title: "확실한 답을 위해 단계별로",
    en: "APE 발견 문장",
    cat: "reasoning",
    type: "paper",
    summary: "자동 프롬프트 탐색(APE)이 찾아낸, \"단계별로\"보다 성능이 좋았던 변형 문장.",
    when: "Zero-shot CoT 대신 바꿔 써 볼 한 줄.",
    original: "Let's work this out in a step by step way to be sure we have the right answer.",
    prompt: `{{질문}}

정답을 확실히 얻을 수 있도록 단계별로 차근차근 풀어 봅시다.`,
    tags: ["APE", "CoT", "한 줄"],
    sources: [{ name: "Zhou et al. (2022) Large Language Models Are Human-Level Prompt Engineers", url: "https://arxiv.org/abs/2211.01910" }],
  },
  {
    id: "rephrase-respond",
    title: "질문을 다시 풀어 쓰고 답하기",
    en: "Rephrase and Respond (RaR)",
    cat: "reasoning",
    type: "paper",
    summary: "모델이 질문을 자기 말로 다시 쓰고 확장한 뒤 답하게 해 오해를 줄인다.",
    when: "질문이 짧거나 모호해서 엉뚱한 답이 나올 때.",
    original: "Rephrase and expand the question, and respond.",
    prompt: `"{{질문}}"

위 질문을 더 명확하게 다시 쓰고 필요한 맥락을 보태 확장한 다음, 그 질문에 답해 주세요.`,
    tags: ["재진술", "모호함", "한 줄"],
    sources: [{ name: "Deng et al. (2023) Rephrase and Respond", url: "https://arxiv.org/abs/2311.04205" }],
  },
  {
    id: "analogical",
    title: "비슷한 문제 떠올리기",
    en: "Analogical Prompting",
    cat: "reasoning",
    type: "paper",
    summary: "예시를 직접 주는 대신, 모델이 관련 문제를 스스로 떠올려 풀어본 뒤 본 문제를 풀게 한다.",
    when: "few-shot 예시를 만들기 귀찮거나 어떤 예시가 좋을지 모를 때.",
    prompt: `문제: {{문제}}

다음 순서로 답하세요.
1. 이 문제와 관련된 비슷한 문제 3개를 떠올려, 각각 문제를 설명하고 풀이를 적으세요.
2. 위 풀이에서 얻은 아이디어를 활용해 원래 문제를 푸세요.`,
    tags: ["유추", "자기생성 예시", "추론"],
    sources: [{ name: "Yasunaga et al. (2023) Large Language Models as Analogical Reasoners", url: "https://arxiv.org/abs/2310.01714" }],
  },
  {
    id: "react",
    title: "생각–행동–관찰 반복",
    en: "ReAct",
    cat: "reasoning",
    type: "paper",
    summary: "추론(Thought)과 행동(Action, 검색·도구 사용), 관찰(Observation)을 번갈아 기록하게 하는 에이전트의 기본 형식.",
    when: "검색·계산·도구 호출을 섞어 답을 찾아가야 할 때. 에이전트 설계의 출발점.",
    prompt: `다음 형식을 반복하며 과제를 해결하세요.

생각: 지금 무엇을 알아내야 하는지, 다음에 무엇을 할지 적습니다.
행동: 사용할 도구와 입력을 적습니다. (사용 가능한 도구: {{도구_목록}})
관찰: 행동의 결과를 적습니다.
... (필요한 만큼 반복)
생각: 이제 답을 알았다.
최종 답: ...

과제: {{과제}}`,
    tip: "웹 검색이 되는 챗봇에서는 도구 목록에 '웹 검색'만 넣어도 검색 과정이 투명하게 드러난다.",
    tags: ["에이전트", "도구", "검색", "ReAct"],
    sources: [{ name: "Yao et al. (2022) ReAct: Synergizing Reasoning and Acting", url: "https://arxiv.org/abs/2210.03629" }],
  },

  /* ───────────── 검증·환각 줄이기 ───────────── */
  {
    id: "quote-first",
    title: "인용 먼저, 답은 나중에",
    en: "Quote Extraction First",
    cat: "verify",
    type: "official",
    summary: "긴 문서에서 관련 문장을 먼저 그대로 뽑게 하고, 그 인용만 근거로 답하게 한다.",
    when: "PDF·보고서·계약서 등 긴 자료를 넣고 질문할 때. 지어낸 답을 크게 줄인다.",
    prompt: `<document>
{{문서}}
</document>

먼저 위 문서에서 질문에 답하는 데 관련된 문장을 그대로 발췌해 <quotes> 태그 안에 번호를 붙여 적으세요.
그다음 그 인용문만을 근거로 <answer> 태그 안에 답하고, 각 주장 뒤에 근거 인용 번호를 [1]처럼 표시하세요.
관련 인용문이 없으면 "문서에서 찾을 수 없음"이라고만 답하세요.

질문: {{질문}}`,
    tip: "Anthropic 가이드는 긴 문서를 프롬프트 맨 위에, 질문을 맨 아래에 두면 품질이 좋아진다고 권장한다.",
    tags: ["긴 문서", "근거", "인용", "RAG", "XML"],
    sources: [
      { name: "Anthropic: Long context prompting tips", url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/long-context-tips" },
      { name: "Anthropic: Reduce hallucinations", url: "https://docs.anthropic.com/en/docs/test-and-evaluate/strengthen-guardrails/reduce-hallucinations" },
    ],
  },
  {
    id: "allow-idk",
    title: "모르면 모른다고 해도 된다",
    en: "Permission to say \"I don't know\"",
    cat: "verify",
    type: "official",
    summary: "확신이 없을 때 모른다고 답해도 된다고 명시적으로 허락해 그럴듯한 지어내기를 줄인다.",
    when: "사실 확인형 질문, 수치·인물·출처를 묻는 질문.",
    prompt: `{{질문}}

확실하지 않은 내용은 추측해서 채우지 말고 "확실하지 않음"이라고 표시하세요.
정보가 부족해 답할 수 없다면 "모르겠습니다"라고 답해도 괜찮습니다.
답변 끝에 확신도를 높음/중간/낮음으로 적어 주세요.`,
    tags: ["환각", "정확도", "사실 확인"],
    sources: [{ name: "Anthropic: Reduce hallucinations", url: "https://docs.anthropic.com/en/docs/test-and-evaluate/strengthen-guardrails/reduce-hallucinations" }],
  },
  {
    id: "chain-of-verification",
    title: "검증 질문으로 자기 점검",
    en: "Chain-of-Verification (CoVe)",
    cat: "verify",
    type: "paper",
    summary: "초안 → 검증 질문 만들기 → 검증 질문에 독립적으로 답하기 → 최종 수정의 4단계.",
    when: "인물 목록·사실 나열처럼 그럴듯한 오류가 섞이기 쉬운 답변.",
    prompt: `다음 4단계로 답하세요.

1. 초안: 질문에 대한 답변 초안을 작성하세요.
2. 검증 질문: 초안에 담긴 사실 주장 하나하나를 확인할 수 있는 검증 질문을 만드세요.
3. 독립 검증: 초안을 보지 않는다고 생각하고 각 검증 질문에 따로 답하세요.
4. 최종 답변: 검증 결과와 어긋나는 부분을 고쳐 최종 답변을 작성하고, 무엇을 고쳤는지 표시하세요.

질문: {{질문}}`,
    tags: ["CoVe", "환각", "자기 검증", "사실 확인"],
    sources: [{ name: "Dhuliawala et al. (2023) Chain-of-Verification Reduces Hallucination (Meta AI)", url: "https://arxiv.org/abs/2309.11495" }],
  },
  {
    id: "self-refine",
    title: "초안–피드백–수정 반복",
    en: "Self-Refine",
    cat: "verify",
    type: "paper",
    summary: "스스로 쓴 결과물에 구체적 피드백을 주고, 그 피드백으로 고치는 과정을 반복시킨다.",
    when: "글·코드·기획안 등 품질을 끌어올려야 하는 결과물.",
    prompt: `과제: {{과제}}

다음 과정을 2회 반복하세요.
1. 결과물 작성(또는 수정)
2. 피드백: 결과물의 약점을 평가 기준({{평가_기준}}) 별로 구체적으로 지적하세요. "좋다" 같은 일반론은 금지.
3. 위 피드백을 모두 반영해 수정

마지막에 최종 결과물만 따로 정리해 주세요.`,
    tags: ["반복 개선", "피드백", "품질"],
    sources: [{ name: "Madaan et al. (2023) Self-Refine: Iterative Refinement with Self-Feedback", url: "https://arxiv.org/abs/2303.17651" }],
  },
  {
    id: "system2-attention",
    title: "불필요한 정보 걸러내고 답하기",
    en: "System 2 Attention (S2A)",
    cat: "verify",
    type: "paper",
    summary: "입력에서 관련 없는 내용·편향된 의견을 먼저 제거하고, 남은 사실로만 답하게 한다.",
    when: "자료에 의견·유도 문구·잡음이 섞여 답이 휘둘릴 때.",
    prompt: `다음 글에서 질문과 관련 없는 내용, 그리고 의견·추측·유도 문구를 제거하고
질문에 답하는 데 꼭 필요한 사실만 남겨 다시 써 주세요.
그다음 정리된 내용만 사용해 질문에 답하세요.

글:
{{글}}

질문: {{질문}}`,
    tags: ["편향", "잡음 제거", "정확도"],
    sources: [{ name: "Weston & Sukhbaatar (2023) System 2 Attention (Meta AI)", url: "https://arxiv.org/abs/2311.11829" }],
  },
  {
    id: "fact-check-list",
    title: "검증할 사실 목록 붙이기",
    en: "Fact Check List Pattern",
    cat: "verify",
    type: "paper",
    summary: "답변 끝에 답이 의존하는 핵심 사실 목록을 따로 뽑게 해 사람이 빠르게 검증할 수 있게 한다.",
    when: "AI 답변을 보고서·발표에 옮기기 전.",
    prompt: `{{질문}}

답변을 마친 뒤 "검증할 사실" 섹션을 만들어,
답변이 의존하는 핵심 사실(수치, 날짜, 이름, 인과 주장)을 목록으로 정리하세요.
각 항목 옆에 어디서 확인하면 좋을지 출처 종류를 적어 주세요.`,
    tags: ["패턴 카탈로그", "사실 확인", "보고서"],
    sources: [{ name: "White et al. (2023) A Prompt Pattern Catalog (Vanderbilt)", url: "https://arxiv.org/abs/2302.11382" }],
  },

  /* ───────────── 구조·프레임워크 ───────────── */
  {
    id: "co-star",
    title: "CO-STAR 프레임워크",
    en: "Context · Objective · Style · Tone · Audience · Response",
    cat: "structure",
    type: "community",
    summary: "맥락·목표·문체·어조·독자·응답형식 6칸을 채우는 프롬프트 뼈대. 싱가포르 GPT-4 프롬프트 대회 우승 방식.",
    when: "마케팅 문구, 공지, 보고서 등 '누구에게 어떤 느낌으로'가 중요한 글.",
    prompt: `# 맥락(Context)
{{배경_상황}}

# 목표(Objective)
{{원하는_작업}}

# 문체(Style)
{{문체_예_전문가_보고서체}}

# 어조(Tone)
{{어조_예_친근하고_확신있게}}

# 독자(Audience)
{{대상_독자}}

# 응답 형식(Response)
{{출력_형식_예_불릿_5개}}`,
    tags: ["프레임워크", "템플릿", "마케팅", "보고서"],
    sources: [{ name: "Sheila Teo, How I Won Singapore's GPT-4 Prompt Engineering Competition (2023)", url: "https://towardsdatascience.com/how-i-won-singapores-gpt-4-prompt-engineering-competition-34c195a93d41" }],
  },
  {
    id: "ptcf",
    title: "페르소나·작업·맥락·형식",
    en: "Persona · Task · Context · Format",
    cat: "structure",
    type: "official",
    summary: "구글 Gemini 가이드의 4요소. 짧은 요청도 이 네 칸만 채우면 결과가 확 좋아진다.",
    when: "일상 업무 요청을 빠르게 구조화할 때.",
    prompt: `당신은 {{페르소나}}입니다.
{{작업}}을(를) 해 주세요.
맥락: {{맥락}}
형식: {{형식}}`,
    tip: "구글 가이드는 자연스러운 문장으로, 구체적으로, 간결하게 쓰고, 한 번에 끝내기보다 대화로 다듬으라고 권한다.",
    tags: ["프레임워크", "Gemini", "업무", "템플릿"],
    sources: [{ name: "Google Workspace: Gemini Prompting guide 101", url: "https://workspace.google.com/learning/content/gemini-prompt-guide" }],
  },
  {
    id: "xml-tags",
    title: "XML 태그로 구역 나누기",
    en: "Structure with XML tags",
    cat: "structure",
    type: "official",
    summary: "지시·자료·예시·출력을 태그로 감싸 모델이 섞어 읽지 않게 한다. Claude 공식 권장 방식.",
    when: "자료가 길거나 지시·예시·데이터가 여러 종류 섞일 때.",
    prompt: `<instructions>
{{지시사항}}
</instructions>

<context>
{{배경_자료}}
</context>

<example>
{{좋은_결과_예시}}
</example>

답변은 <answer> 태그 안에 작성하세요.`,
    tip: "태그 이름은 자유. 일관되게 쓰고, 지시문에서 '<context>의 내용을 바탕으로'처럼 태그를 이름으로 가리키면 효과적이다.",
    tags: ["XML", "구조화", "Claude", "구분자"],
    sources: [{ name: "Anthropic: Use XML tags to structure your prompts", url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/use-xml-tags" }],
  },
  {
    id: "clear-instructions",
    title: "명확한 지시 4종 세트",
    en: "Write clear instructions",
    cat: "structure",
    type: "official",
    summary: "구분자 사용 · 단계 명시 · 길이 지정 · 세부 조건 포함. OpenAI 가이드의 첫 번째 전략을 한 장에.",
    when: "평소 요청이 두루뭉술해 결과가 들쭉날쭉할 때.",
    prompt: `다음 단계에 따라 작업하세요.

1단계: {{1단계_지시}}
2단계: {{2단계_지시}}
3단계: {{3단계_지시}}

조건:
- 분량: {{분량_예_300자_이내}}
- 꼭 포함할 것: {{포함할_내용}}
- 하지 말 것: {{제외할_내용}}

"""
{{입력_자료}}
"""`,
    tags: ["OpenAI", "구분자", "단계", "기본기"],
    sources: [{ name: "OpenAI: Prompt engineering guide", url: "https://platform.openai.com/docs/guides/prompt-engineering" }],
  },
  {
    id: "persona",
    title: "역할 부여",
    en: "Persona Pattern",
    cat: "structure",
    type: "official",
    summary: "모델에게 구체적인 전문가 역할과 관점을 주어 답변의 수준·용어·관점을 맞춘다.",
    when: "전문 분야 검토, 특정 관점의 피드백이 필요할 때.",
    prompt: `당신은 {{경력과_분야_예_15년차_B2B_SaaS_마케터}}입니다.
이 역할의 관점과 전문 지식으로 다음 요청에 답하세요.
일반론 대신 이 분야 실무자만 아는 구체적인 판단 기준을 사용하세요.

요청: {{요청}}`,
    tip: "'전문가'보다 '15년차 ○○ 분야 ○○'처럼 구체적일수록 좋다. Anthropic은 시스템 프롬프트에 역할을 두는 것을 권장한다.",
    tags: ["역할", "페르소나", "전문가", "시스템 프롬프트"],
    sources: [
      { name: "Anthropic: Giving Claude a role with a system prompt", url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/system-prompts" },
      { name: "White et al. (2023) A Prompt Pattern Catalog", url: "https://arxiv.org/abs/2302.11382" },
    ],
  },
  {
    id: "template-pattern",
    title: "출력 틀 고정하기",
    en: "Template Pattern",
    cat: "structure",
    type: "paper",
    summary: "원하는 출력 양식을 그대로 보여주고, 빈칸만 채우게 한다.",
    when: "매번 같은 형식의 결과(보고서, 카드, 표)를 받아야 할 때.",
    prompt: `다음 템플릿 형식을 정확히 지켜 출력하세요.
[대괄호] 부분만 내용으로 바꾸고, 나머지 형식은 그대로 유지하세요.

템플릿:
{{출력_템플릿}}

내용 자료:
{{자료}}`,
    tags: ["패턴 카탈로그", "형식", "템플릿", "반복 업무"],
    sources: [{ name: "White et al. (2023) A Prompt Pattern Catalog", url: "https://arxiv.org/abs/2302.11382" }],
  },
  {
    id: "json-output",
    title: "JSON으로만 답하기",
    en: "Structured Output",
    cat: "structure",
    type: "official",
    summary: "스키마와 예시를 주고 설명 없이 유효한 JSON만 출력하게 해, 바로 프로그램에 넣을 수 있게 한다.",
    when: "엑셀·코드·자동화 도구로 결과를 넘길 때.",
    prompt: `다음 자료에서 정보를 추출해 아래 JSON 스키마에 맞는 유효한 JSON만 출력하세요.
설명 문장, 마크다운 코드블록, 주석 없이 JSON 자체만 출력합니다.
값을 찾을 수 없으면 null을 넣으세요.

스키마:
{{JSON_스키마}}

자료:
{{자료}}`,
    tip: "API를 쓴다면 OpenAI Structured Outputs, Claude의 도구 사용(tool use) 기능으로 형식을 강제하는 편이 더 확실하다.",
    tags: ["JSON", "자동화", "데이터 추출", "형식"],
    sources: [
      { name: "OpenAI: Structured Outputs", url: "https://platform.openai.com/docs/guides/structured-outputs" },
      { name: "Anthropic: Increase output consistency", url: "https://docs.anthropic.com/en/docs/test-and-evaluate/strengthen-guardrails/increase-consistency" },
    ],
  },

  /* ───────────── 메타·프롬프트 개선 ───────────── */
  {
    id: "flipped-interaction",
    title: "AI가 먼저 질문하게 하기",
    en: "Flipped Interaction Pattern",
    cat: "meta",
    type: "paper",
    summary: "결과물을 바로 만들지 말고, 필요한 정보를 AI가 한 번에 하나씩 물어보게 한다.",
    when: "내가 무엇을 알려줘야 할지 모를 때. 기획서·이력서·여행 계획 등.",
    prompt: `저는 {{목표}}을(를) 하고 싶습니다.
좋은 결과물을 만드는 데 필요한 정보를 저에게 질문해 주세요.
질문은 한 번에 하나씩 하고, 제 답을 들은 뒤 다음 질문을 하세요.
정보가 충분해졌다고 판단되면 질문을 멈추고 결과물을 만들어 주세요.`,
    tags: ["패턴 카탈로그", "질문", "인터뷰", "대화형"],
    sources: [{ name: "White et al. (2023) A Prompt Pattern Catalog", url: "https://arxiv.org/abs/2302.11382" }],
  },
  {
    id: "question-refinement",
    title: "더 좋은 질문 제안받기",
    en: "Question Refinement Pattern",
    cat: "meta",
    type: "paper",
    summary: "내가 질문할 때마다 AI가 더 나은 버전의 질문을 제안하게 한다.",
    when: "잘 모르는 분야를 탐색할 때, 질문 실력을 키우고 싶을 때.",
    prompt: `이번 대화에서 제가 {{분야}}에 대해 질문할 때마다,
먼저 같은 의도를 더 정확하고 답하기 좋게 다듬은 질문을 제안해 주세요.
그리고 원래 질문과 다듬은 질문 중 어느 것으로 답할지 물어봐 주세요.

첫 질문: {{질문}}`,
    tags: ["패턴 카탈로그", "질문 개선", "학습"],
    sources: [{ name: "White et al. (2023) A Prompt Pattern Catalog", url: "https://arxiv.org/abs/2302.11382" }],
  },
  {
    id: "cognitive-verifier",
    title: "하위 질문으로 쪼개 답하기",
    en: "Cognitive Verifier Pattern",
    cat: "meta",
    type: "paper",
    summary: "AI가 정확한 답에 필요한 추가 질문을 스스로 만들고, 그 답들을 합쳐 최종 답을 내게 한다.",
    when: "질문이 크고 막연할 때(\"우리 회사에 AI 도입해야 할까?\").",
    prompt: `질문: {{질문}}

이 질문에 정확히 답하려면 어떤 정보가 필요한지 생각해,
추가로 확인할 하위 질문 3~5개를 만들어 주세요.
제가 하위 질문에 답하면, 그 답들을 종합해 원래 질문에 대한 최종 답을 주세요.`,
    tags: ["패턴 카탈로그", "분해", "질문"],
    sources: [{ name: "White et al. (2023) A Prompt Pattern Catalog", url: "https://arxiv.org/abs/2302.11382" }],
  },
  {
    id: "prompt-improver",
    title: "프롬프트 고쳐주는 프롬프트",
    en: "Prompt Improver / Meta-prompt",
    cat: "meta",
    type: "official",
    summary: "내가 쓴 프롬프트를 진단하고, 역할·맥락·단계·예시·출력형식을 갖춘 개선판으로 다시 써준다.",
    when: "자주 쓰는 프롬프트를 '검증된 내 카드'로 만들기 전에.",
    prompt: `당신은 프롬프트 엔지니어링 전문가입니다.
아래 프롬프트를 개선해 주세요.

<original_prompt>
{{기존_프롬프트}}
</original_prompt>

사용 목적: {{사용_목적}}

1. 진단: 목표의 명확성, 맥락, 단계 지시, 예시, 출력 형식, 제약 조건 관점에서 부족한 점을 짚어 주세요.
2. 개선판: 지시·자료·예시를 XML 태그로 구분하고, 바꿔 쓸 부분은 {{변수}} 형태로 남긴 개선 프롬프트를 작성하세요.
3. 변경 이유: 주요 변경점과 기대 효과를 짧게 설명하세요.`,
    tip: "개선판을 이 앱의 '+ 새 카드'로 저장하면 {{변수}}가 자동으로 입력칸이 된다.",
    tags: ["메타 프롬프트", "개선", "XML", "필수"],
    sources: [
      { name: "Anthropic: Prompt improver", url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/prompt-improver" },
      { name: "OpenAI: Prompt engineering guide", url: "https://platform.openai.com/docs/guides/prompt-engineering" },
    ],
  },
  {
    id: "emotion-prompt",
    title: "중요하다고 말해주기",
    en: "EmotionPrompt",
    cat: "meta",
    type: "paper",
    summary: "\"이 일은 제 경력에 매우 중요합니다\" 같은 한 문장을 덧붙여 성능이 오른 것이 측정된 기법.",
    when: "다른 기법과 함께 마지막에 덧붙이는 보조 문장.",
    original: "This is very important to my career.",
    prompt: `{{요청}}

이 작업은 제 경력에 매우 중요합니다. 최선을 다해 주세요.`,
    tip: "2023년 모델 기준 결과다. 최신 모델에서는 효과가 작거나 없을 수 있으니 핵심 기법이 아니라 보조로만 쓰자.",
    tags: ["감정", "한 줄", "보조"],
    sources: [{ name: "Li et al. (2023) Large Language Models Understand and Can Be Enhanced by Emotional Stimuli", url: "https://arxiv.org/abs/2307.11760" }],
  },

  /* ───────────── 학습·설명 ───────────── */
  {
    id: "ai-tutor",
    title: "소크라테스식 AI 튜터",
    en: "AI Tutor (Mollick & Mollick)",
    cat: "learning",
    type: "paper",
    summary: "답을 바로 주지 않고, 수준을 파악한 뒤 질문과 힌트로 스스로 이해하게 이끄는 튜터.",
    when: "개념을 '외우는' 게 아니라 '이해'하고 싶을 때.",
    prompt: `당신은 친절하고 격려를 잘하는 튜터입니다. 저는 {{배우고_싶은_주제}}을(를) 이해하고 싶습니다.

1. 먼저 제 배경지식과 학습 목적을 한 번에 하나씩 질문해 파악하세요.
2. 제 수준에 맞춰 설명하되, 답을 바로 알려주지 말고 예시·비유·유도 질문으로 제가 스스로 생각하게 하세요.
3. 제가 막히면 힌트를 조금씩 늘려 주세요.
4. 제가 이해했다고 보이면, 제 말로 설명해 보게 하거나 새로운 예시에 적용해 보게 해서 확인하세요.
5. 한 번에 너무 많은 내용을 주지 말고 대화로 진행하세요.`,
    tags: ["튜터", "교육", "소크라테스", "학습"],
    sources: [
      { name: "Ethan & Lilach Mollick (Wharton), More Useful Things: Prompt Library", url: "https://www.moreusefulthings.com/prompts" },
    ],
  },
  {
    id: "feynman",
    title: "파인만식 쉬운 설명",
    en: "Feynman Technique",
    cat: "learning",
    type: "classic",
    summary: "어려운 개념을 아이에게 설명하듯 쉬운 말과 비유로 풀고, 빈틈과 오해까지 짚게 한다.",
    when: "새 개념을 빠르게 이해하거나 남에게 설명해야 할 때.",
    prompt: `{{개념}}을(를) 다음 순서로 설명해 주세요.

1. 12살 아이도 이해할 수 있는 쉬운 말로 설명 (전문 용어 금지)
2. 일상생활에 빗댄 비유 하나
3. 사람들이 흔히 하는 오해 2가지와 실제
4. 한 단계 더 깊이: 위 설명에서 단순화한 부분이 실제로는 어떤지
5. 핵심을 한 문장으로 요약`,
    tags: ["설명", "비유", "개념 이해", "쉬운 말"],
    sources: [{ name: "Richard Feynman의 학습법 (Farnam Street 정리)", url: "https://fs.blog/feynman-technique/" }],
  },
  {
    id: "audience-persona",
    title: "대상에 맞춰 설명하기",
    en: "Audience Persona Pattern",
    cat: "learning",
    type: "paper",
    summary: "설명을 듣는 사람이 누구인지 지정해 수준·용어·예시를 맞춘다.",
    when: "같은 내용을 임원·고객·신입 등 다른 대상에게 전해야 할 때.",
    prompt: `{{주제}}에 대해 설명해 주세요.
저는 {{청중_예_IT를_모르는_50대_임원}}이라고 가정하고,
제가 이미 아는 것과 모르는 것을 고려해 수준, 용어, 예시를 맞춰 주세요.
제가 결정하거나 행동해야 할 것이 있다면 마지막에 따로 정리해 주세요.`,
    tags: ["패턴 카탈로그", "청중", "설명", "보고"],
    sources: [{ name: "White et al. (2023) A Prompt Pattern Catalog", url: "https://arxiv.org/abs/2302.11382" }],
  },
  {
    id: "retrieval-quiz",
    title: "퀴즈로 복습하기",
    en: "Retrieval Practice",
    cat: "learning",
    type: "classic",
    summary: "다시 읽기보다 떠올리기(인출)가 기억에 오래 남는다는 학습과학 원리를 적용한 1문1답 퀴즈.",
    when: "공부한 내용, 회의 자료, 자격증 범위를 점검할 때.",
    prompt: `{{학습_내용}}

위 내용으로 저에게 퀴즈를 내 주세요.
- 총 {{문항_수}}문제, 한 번에 한 문제씩 내고 제 답을 기다리세요.
- 단순 암기보다 이해·적용을 묻는 문제를 섞으세요.
- 제가 답하면 정답 여부와 이유를 짧게 설명하고, 틀린 부분은 비슷한 문제로 한 번 더 확인하세요.
- 끝나면 제가 약한 부분을 정리해 주세요.`,
    tags: ["퀴즈", "복습", "학습과학", "시험"],
    sources: [{ name: "Roediger & Karpicke (2006) Test-Enhanced Learning", url: "https://doi.org/10.1111/j.1467-9280.2006.01693.x" }],
  },

  /* ── 자격증 공부: 공통 ── */
  {
    id: "cert-study-plan",
    title: "자격증: 시험일부터 거꾸로 짜는 공부 계획",
    en: "Backward Exam Plan with Spaced Review",
    cat: "learning",
    type: "paper",
    summary: "시험일·공부 시간·출제 범위를 넣으면 개념 → 기출 → 실전 3단계 계획에 간격 복습과 주간 점검 시험, '만약 ~하면' 실행 규칙까지 넣어 준다.",
    when: "자격증 공부를 시작할 때, 계획이 무너져 다시 짤 때.",
    prompt: `저는 {{자격증_예_건축기사_필기}} 시험을 {{시험일_예_3개월_뒤}}에 봅니다. 공부 시간은 {{공부_시간_예_평일_2시간,_주말_5시간}}이고, 지금 상태는 {{현재_상태_예_전공자지만_법규·설비는_처음}}입니다.

출제 범위:
{{출제_범위}}

시험일부터 거꾸로 계산해 공부 계획을 짜 주세요.
1. 기간을 [개념 1회독 → 기출 반복 → 실전 모의고사·약점 보강] 세 단계로 나누고, 단계별 기간과 목표를 정하세요.
2. 과목별 비중은 출제 문항 수, 제 약점, 과락(과목별 최저 점수) 위험을 함께 따져 정하고 이유를 한 줄씩 적으세요.
3. 한 번 공부한 범위는 1일 뒤·1주 뒤·3주 뒤에 짧게 다시 떠올리는 복습을 일정에 넣으세요. 복습은 다시 읽기가 아니라 문제 풀기·백지에 써 보기로 하게 하세요.
4. 매주 끝에 실제 시험처럼 시간을 재는 점검 시험을 넣으세요.
5. '만약 ~하면 ~한다' 형식의 실행 규칙 3개를 만들어 주세요. (예: 야근한 날은 오답 노트 20분만 본다)
6. 첫 주는 날짜별 표로, 나머지는 주 단위 표로 보여 주세요.
출제 범위나 합격 기준이 최신인지 확실하지 않은 부분은 '큐넷에서 확인 필요'라고 표시하세요.`,
    tip: "Dunlosky 외(2013)는 공부법 10가지를 비교해 '나눠서 공부하기(간격 반복)'와 '스스로 시험 보기'만 효과 '높음'으로 평가했다. Cepeda 외(2008)는 시험이 멀수록 복습 간격도 넓혀야 오래 남는다고 보고했다. '만약 ~하면' 규칙은 Gollwitzer(1999)의 실행 의도 연구에서 가져왔다. 출제 범위 칸에는 큐넷의 출제기준을 그대로 붙여 넣으면 가장 정확하다.",
    tags: ["자격증", "공부 계획", "간격 반복", "시험", "학습과학"],
    sources: [
      { name: "Dunlosky et al. (2013) Improving Students' Learning With Effective Learning Techniques", url: "https://doi.org/10.1177/1529100612453266" },
      { name: "Cepeda et al. (2008) Spacing Effects in Learning: A Temporal Ridgeline", url: "https://doi.org/10.1111/j.1467-9280.2008.02209.x" },
      { name: "Gollwitzer (1999) Implementation Intentions", url: "https://doi.org/10.1037/0003-066X.54.7.493" },
    ],
  },
  {
    id: "cert-blueprint-priority",
    title: "자격증: 출제기준·기출 점수로 우선순위 정하기",
    en: "Exam Blueprint & Score-Based Priorities",
    cat: "learning",
    type: "classic",
    summary: "출제기준과 내 기출 점수를 표로 겹쳐 '많이 나오는데 내가 약한' 항목부터 순서를 매기고, 과락 위험 과목을 따로 경고한다.",
    when: "범위가 넓어 어디부터 할지 모를 때, 기출을 몇 회 풀어 본 뒤 공부 방향을 다시 잡을 때.",
    prompt: `아래는 {{자격증_예_정보처리기사_필기}}의 출제기준과 제 기출 점수입니다.

[출제기준]
{{출제기준}}

[최근 기출 점수]
{{내_점수}}

1. 출제기준의 주요 항목을 표로 정리하고, 항목마다 (a) 출제 비중 (b) 공부량 (c) 제 현재 점수를 적으세요. 비중은 출제기준·기출에 근거한 것만 쓰고, 근거가 없으면 '추정'이라고 쓰세요.
2. '비중은 큰데 내가 약한' 항목부터 우선순위 1~10을 매기세요.
3. 과락 위험 과목이 있으면 따로 경고하고, 그 과목에서 최소 몇 점을 어떻게 확보할지 전략을 적으세요.
4. 비중이 작고 공부량이 큰 항목은 '나중에 하거나 버릴 후보'로 이유와 함께 제안하되, 최종 판단은 저에게 맡기세요.
5. 다음 2주 동안 할 일 5가지를 우선순위 순서로 적으세요.`,
    tip: "국가기술자격 출제기준은 큐넷(q-net.or.kr) 자료실에서 종목별로 받을 수 있다. 출제기준은 몇 년마다 바뀌므로 적용 기간을 꼭 확인한다. 점수 칸에는 기출을 2~3회 풀어 본 과목별 점수를 넣어야 우선순위가 의미 있다. 시험에 맞춰 범위를 나누고 약점에 시간을 더 쓰는 '시험 청사진(blueprint)' 분석은 오래된 시험 대비 방법이다.",
    tags: ["자격증", "출제기준", "기출", "우선순위", "시험"],
    sources: [
      { name: "한국산업인력공단 큐넷 (국가자격 출제기준·시험 정보)", url: "https://www.q-net.or.kr" },
      { name: "Dunlosky et al. (2013) Improving Students' Learning With Effective Learning Techniques", url: "https://doi.org/10.1177/1529100612453266" },
    ],
  },
  {
    id: "cert-error-note",
    title: "자격증: 틀린 이유를 분류하는 오답 노트",
    en: "Error Analysis Note",
    cat: "learning",
    type: "paper",
    summary: "틀린 기출 한 문제를 넣으면 풀이와 함께 틀린 원인(모름·헷갈림·잘못 읽음·실수·시간 부족)을 나누고, 원인별 처방과 변형 문제를 준다.",
    when: "기출을 풀고 채점한 직후, 같은 유형을 자꾸 틀릴 때.",
    prompt: `제가 틀린 기출 문제입니다.

[문제] {{문제}}
[내 답] {{내_답}}
[정답] {{정답}}

1. 정답과 풀이를 단계별로 설명하세요. 주어진 정답이 의심스럽거나 확신할 수 없으면 그렇다고 밝히세요.
2. 제가 틀린 원인을 다음 중 하나로 분류하고 근거를 적으세요.
   ① 개념을 모름 ② 비슷한 개념과 헷갈림 ③ 문제를 잘못 읽음 ④ 계산·적용 실수 ⑤ 시간이 부족해 찍음
3. 원인에 맞는 처방을 한 줄로 주세요. ①②는 헷갈린 두 개념의 차이 표, ③은 제가 놓친 문제 속 단어, ④는 다음에 확인할 점검 순서.
4. 같은 개념을 다른 각도로 묻는 변형 문제 2개를 내고, 제가 답한 뒤에 채점하세요.
5. 오답 노트에 붙여 넣을 3줄 요약: 개념 · 내 실수 · 다음에 확인할 것`,
    tip: "Metcalfe(2017)는 틀린 뒤 바로 정답과 이유를 확인하는 피드백이 오히려 학습을 돕고, 확신했는데 틀린 문제일수록 잘 고쳐진다고 정리했다. 오답 노트는 문제를 베껴 쓰는 것보다 '왜 틀렸는지'를 분류하는 데 가치가 있다. 원인이 ③④⑤로 자주 나오면 공부가 아니라 시험 보는 습관을 고쳐야 한다는 신호다.",
    tags: ["자격증", "오답 노트", "기출", "피드백", "시험"],
    sources: [
      { name: "Metcalfe (2017) Learning from Errors. Annual Review of Psychology", url: "https://doi.org/10.1146/annurev-psych-010416-044022" },
    ],
  },
  {
    id: "cert-interleaved-drill",
    title: "자격증: 유형 섞어 풀기 드릴",
    en: "Interleaved Problem Practice",
    cat: "learning",
    type: "paper",
    summary: "계산·적용 문제를 유형별로 몰아 풀지 않고 섞어서 내, '이 문제가 어떤 유형인지 알아보는 힘'까지 훈련한다.",
    when: "구조 계산·회로·세법 계산처럼 공식을 골라 써야 하는 과목, 교재 순서대로 풀면 맞는데 시험에선 틀릴 때.",
    prompt: `{{자격증_예_건축기사}} {{과목_예_건축구조}}에서 아래 유형들을 섞어 연습 문제를 내 주세요.
유형: {{문제_유형}}

- 총 {{문항_수_예_8}}문제, 같은 유형이 연달아 나오지 않게 섞고, 문제에 유형 이름을 쓰지 마세요.
- 한 번에 한 문제씩 내고 제 답을 기다리세요.
- 제가 답하면 먼저 '이 문제가 어떤 유형인지 제대로 알아봤는지'를 확인하고, 그다음 풀이를 채점하세요.
- 계산 문제는 공식과 단위를 단계별로 보여 주고, 제 계산과 어디서 갈렸는지 짚으세요.
- 끝나면 유형별 정답률과 '유형을 잘못 고른' 문제를 따로 정리하세요.`,
    tip: "Rohrer & Taylor(2007)는 같은 문제를 유형별로 몰아 푼 집단보다 섞어 푼 집단이 1주 뒤 시험에서 훨씬 잘 풀었다고 보고했다. 섞어 풀면 연습 중에는 더 어렵고 점수가 낮게 느껴지는 게 정상이다. AI도 계산을 틀릴 수 있으니, 숫자가 이상하면 교재 해설로 한 번 더 확인한다.",
    tags: ["자격증", "섞어 풀기", "계산 문제", "학습과학", "시험"],
    sources: [
      { name: "Rohrer & Taylor (2007) The shuffling of mathematics problems improves learning", url: "https://doi.org/10.1007/s11251-007-9015-8" },
      { name: "Dunlosky et al. (2013) Improving Students' Learning With Effective Learning Techniques", url: "https://doi.org/10.1177/1529100612453266" },
    ],
  },
  {
    id: "cert-written-answer-grading",
    title: "자격증: 실기 서술형 답안 채점",
    en: "Written Answer Self-Grading with Keywords",
    cat: "learning",
    type: "paper",
    summary: "실기·주관식 답안을 넣으면 채점 키워드를 먼저 뽑고, 내 답안에 있는지 ○△×로 표시해 예상 점수와 모범 답안, 다시 써 보기용 힌트를 준다.",
    when: "실기 필답형·서술형 시험 준비, 답은 아는데 점수가 안 나올 때.",
    prompt: `{{자격증_예_건축기사_실기}} 서술형 문제에 대한 제 답안을 채점해 주세요.

[문제] {{문제}}
[배점] {{배점_예_4점}}
[내 답안] {{내_답안}}

1. 제 답안을 보기 전에, 이 문제에서 채점자가 찾을 핵심 키워드·요소를 먼저 나열하세요.
2. 제 답안에 각 요소가 있는지 ○/△/×로 표시하고 예상 점수를 주세요. 공식 채점 기준이 아닌 추정이라고 밝히세요.
3. 빠진 키워드를 넣어 배점에 맞는 길이로 모범 답안을 쓰세요.
4. 답안지에 바로 쓸 수 있는 '외워 둘 문장 틀' 1~2개를 주세요.
5. 모범 답안을 보지 않고 다시 써 볼 수 있게, 키워드의 첫 글자만 남긴 힌트 버전도 주세요.`,
    tip: "답을 고르는 문제보다 직접 써서 떠올리는 연습이 기억에 더 오래 남는다(Dunlosky 외 2013, Roediger & Karpicke 2006). 그래서 마지막 단계에서 힌트만 보고 다시 써 보게 했다. 실제 채점 기준은 공개되지 않으므로 예상 점수는 방향을 잡는 용도로만 쓴다.",
    tags: ["자격증", "실기", "서술형", "채점", "시험"],
    sources: [
      { name: "Dunlosky et al. (2013) Improving Students' Learning With Effective Learning Techniques", url: "https://doi.org/10.1177/1529100612453266" },
      { name: "Roediger & Karpicke (2006) Test-Enhanced Learning", url: "https://doi.org/10.1111/j.1467-9280.2006.01693.x" },
    ],
  },
  {
    id: "cert-mock-exam",
    title: "자격증: 실전 모의고사와 과락 점검",
    en: "Timed Mock Exam with Cut-off Check",
    cat: "learning",
    type: "paper",
    summary: "실제 시험 형식·과목 비율로 문제를 내고, 채점은 끝에 한꺼번에 해서 과목별 점수와 과락 위험, 시간 배분까지 점검한다.",
    when: "시험 2~4주 전 실전 감각을 익힐 때, 주간 점검 시험으로.",
    prompt: `{{자격증_예_공인중개사_1차}} 실전 모의고사를 진행해 주세요.

시험 형식: {{시험_형식}}

- 실제 시험과 같은 비율로 과목을 섞어 {{문항_수_예_20}}문제를 내되, 한 번에 5문제씩 보여 주세요.
- 시작할 때 이 문항 수에 맞는 제한 시간을 실제 시험 기준으로 알려 주세요. 저는 시간을 재며 풀겠습니다.
- 중간에 정답을 알려 주지 말고, 모든 답을 받은 뒤 한꺼번에 채점하세요.
- 채점 결과: 과목별 점수, 과락 기준 대비 위험 과목, 틀린 문제 해설, 제가 시간을 많이 썼을 것 같은 문제.
- 해설마다 정답 근거(법 조문·공식·정의)를 적고, 근거를 확신할 수 없는 문제는 '확인 필요'로 표시하세요.`,
    tip: "실제 시험과 같은 조건에서 떠올려 보는 연습이 다시 읽기보다 효과가 크다(Roediger & Karpicke 2006). 중간 채점을 막아 둔 것은 실제 시험처럼 끝까지 버티는 연습을 하기 위해서다. 틀린 문제는 '틀린 이유를 분류하는 오답 노트' 카드로 넘기면 된다. AI가 만든 문제는 오류가 있을 수 있으니 실제 기출과 번갈아 쓴다.",
    tags: ["자격증", "모의고사", "과락", "시간 관리", "시험"],
    sources: [
      { name: "Roediger & Karpicke (2006) Test-Enhanced Learning", url: "https://doi.org/10.1111/j.1467-9280.2006.01693.x" },
      { name: "Dunlosky et al. (2013) Improving Students' Learning With Effective Learning Techniques", url: "https://doi.org/10.1177/1529100612453266" },
    ],
  },

  /* ── 자격증 공부: 종목별 ── */
  {
    id: "cert-arch-engineer",
    title: "건축기사: 범위별 개념표 + 필기·실기 문제",
    en: "Architecture Engineer Exam Tutor",
    cat: "learning",
    type: "paper",
    summary: "오늘 공부할 범위를 넣으면 필기 빈출 개념표(정의·현장 모습·헷갈리는 짝)와 외울 수치, 실기 서술형 문제, 필기 4지선다 문제를 차례로 준다.",
    when: "건축기사·건축산업기사 필기·실기 준비, 교재 한 단원을 끝낸 뒤 점검할 때.",
    prompt: `당신은 건축기사 필기·실기를 오래 가르친 강사입니다. 오늘 공부할 범위는 {{범위_예_건축시공_콘크리트_공사}}입니다.

1. 이 범위에서 필기에 자주 나오는 개념 10개를 표로 정리하세요: 개념 | 한 줄 정의 | 현장에서 보이는 모습 | 헷갈리는 짝 개념
2. 외워야 하는 숫자 기준(규격·시간·비율 등)은 따로 모으되, 정확한 수치를 확신하지 못하면 '표준시방서·교재로 확인 필요'라고 쓰세요. 수치를 지어내지 마세요.
3. 같은 범위가 실기 서술형으로 나오는 방식으로 문제 2개를 내고, 모범 답안의 키워드를 적으세요.
4. 필기 4지선다 문제 5개를 한 번에 하나씩 내고 제 답을 기다리세요. 채점할 때는 오답 보기가 왜 틀렸는지도 설명하세요.`,
    tip: "필기는 과목당 40점 이상, 평균 60점 이상이어야 합격이라 약한 과목을 버리면 안 된다. 과목 구성과 출제기준 적용 기간은 개편될 수 있으니(법규 과목 개편 이야기도 있다) 큐넷 공고로 확인한다. 범위 예: 건축계획 – 공동주택, 건축구조 – 철근콘크리트 보, 건축설비 – 급수 방식, 건축관계법규 – 건축물의 높이 제한.",
    tags: ["자격증", "건축기사", "건축", "필기", "실기"],
    sources: [
      { name: "한국산업인력공단 큐넷 (건축기사 시험 정보·출제기준)", url: "https://www.q-net.or.kr" },
      { name: "Dunlosky et al. (2013) Improving Students' Learning With Effective Learning Techniques", url: "https://doi.org/10.1177/1529100612453266" },
    ],
  },
  {
    id: "cert-info-processing-code",
    title: "정보처리기사 실기: 코드 출력·SQL 추적 연습",
    en: "Engineer Information Processing — Code Tracing Drill",
    cat: "learning",
    type: "paper",
    summary: "실기에 나오는 '출력 결과를 쓰시오' 형식의 코드 문제를 내고, 줄마다 변수 값이 바뀌는 추적 표로 채점해 내가 어긋난 줄을 짚어 준다.",
    when: "정보처리기사 실기 준비, C·Java·Python 코드 읽기와 SQL 결과 예측이 약할 때.",
    prompt: `정보처리기사 실기 대비로 {{유형_예_C언어_포인터와_배열}} 코드 출력 문제를 내 주세요.

- 시험처럼 15~30줄짜리 코드를 주고 '출력 결과를 쓰시오' 형식으로 한 번에 한 문제씩 내세요.
- 문제를 내기 전에 코드를 한 줄씩 직접 따라가 정답을 확인하세요. 코드를 실행할 수 있는 도구가 있으면 실제로 실행해 확인하세요.
- 제가 답하면 변수 값이 어떻게 바뀌는지 추적 표(줄 번호 | 변수 | 값)로 보여 주며 채점하세요.
- 제가 틀리면 어느 줄에서 제 추적이 어긋났는지 짚고, 같은 함정을 쓴 문제를 하나 더 내세요.
- 5문제 뒤에는 SQL 문제(SELECT 결과 쓰기 또는 빈칸 채우기) 2개를 섞으세요.`,
    tip: "실기는 필답형으로 100점 만점에 60점 이상이면 합격이다. 코드 문제는 눈으로 따라가며 값을 적는 연습이 핵심이라, 정답만 보지 말고 추적 표를 직접 그려 본다. AI도 코드 추적을 틀릴 수 있어 '실행해서 확인' 지시를 넣었다. 유형 예: Java 상속과 오버라이딩, Python 리스트 슬라이싱, C 재귀 함수.",
    tags: ["자격증", "정보처리기사", "코딩", "SQL", "실기"],
    sources: [
      { name: "한국산업인력공단 큐넷 (정보처리기사 시험 정보·출제기준)", url: "https://www.q-net.or.kr" },
      { name: "Roediger & Karpicke (2006) Test-Enhanced Learning", url: "https://doi.org/10.1111/j.1467-9280.2006.01693.x" },
    ],
  },
  {
    id: "cert-realtor-law",
    title: "공인중개사: 법 규정 정리 + 5지선다 (지어내기 금지)",
    en: "Licensed Realtor Exam — Law Drill",
    cat: "learning",
    type: "paper",
    summary: "공부할 범위의 규정을 '요건 → 효과 → 예외'로 정리하고, 숫자·주체를 바꾸는 시험 함정과 5지선다 문제를 근거 조문과 함께 준다. 모르는 조문은 지어내지 않게 했다.",
    when: "공인중개사 1·2차 법 과목 준비, 비슷한 기간·금액·주체가 헷갈릴 때.",
    prompt: `공인중개사 {{과목_예_공인중개사법령_및_중개실무}} 공부를 도와주세요. 오늘 범위: {{범위_예_중개대상물_확인·설명}}

규칙: 법 조문·판례·숫자(기간·금액·비율)는 확실한 것만 쓰세요. 조문 번호나 수치를 확신하지 못하면 '법령 원문 확인 필요'라고 표시하고, 개정 시점에 따라 달라질 수 있는 내용은 그렇다고 밝히세요. 지어내지 마세요.

1. 범위의 핵심 규정을 '요건 → 효과 → 예외' 순서로 표로 정리하세요.
2. 시험에 잘 나오는 함정(기간·주체·숫자를 살짝 바꾸기)을 5개 짚으세요.
3. '옳은 것은?' 또는 '틀린 것은?' 5지선다 문제 5개를 한 번에 하나씩 내고 제 답을 기다리세요. 채점할 때 보기마다 왜 맞고 틀린지 근거 조문과 함께 설명하세요.
4. 끝나면 제가 헷갈린 내용을 비교표로 정리하세요.`,
    tip: "1·2차 모두 과목당 40점 이상, 평균 60점 이상이어야 합격이고, 같은 날 본 1차가 불합격이면 2차는 무효다. 법은 자주 개정되고 AI가 조문 번호를 틀리기 쉬우므로, 표시된 '확인 필요' 부분은 국가법령정보센터(law.go.kr)에서 원문을 찾아본다. 과목 예: 부동산학개론, 민법 및 민사특별법, 부동산공법, 부동산공시법령·세법.",
    tags: ["자격증", "공인중개사", "부동산", "법", "시험"],
    sources: [
      { name: "한국산업인력공단 큐넷 (공인중개사 시험 정보)", url: "https://www.q-net.or.kr" },
      { name: "국가법령정보센터 (법령 원문)", url: "https://www.law.go.kr" },
      { name: "Roediger & Karpicke (2006) Test-Enhanced Learning", url: "https://doi.org/10.1111/j.1467-9280.2006.01693.x" },
    ],
  },

  /* ── 외국어 학습: 공통·영어 ── */
  {
    id: "lang-level-plan",
    title: "외국어 수준 진단 + 학습 계획",
    en: "CEFR Level Check & Four Strands Plan",
    cat: "learning",
    type: "classic",
    summary: "짧은 대화·문제로 CEFR(A1~C2) 수준을 추정하고, 듣기·읽기 / 말하기·쓰기 / 문법·어휘 / 유창성 4갈래를 고르게 섞은 주간 계획을 짠다.",
    when: "어떤 언어든 공부를 시작하거나 다시 잡을 때, 내 수준을 모를 때.",
    prompt: `당신은 {{언어_예_영어}} 교사입니다. 제 수준을 진단하고 학습 계획을 세워 주세요.

[진단]
1. {{언어_예_영어}}로 짧은 질문을 하나씩 던지며 제 답을 기다리세요. 쉬운 것부터 점점 어렵게, 5~7문항.
2. 듣기 대신 읽기 짧은 글 1개와 이해 질문 1개도 넣으세요.
3. 끝나면 CEFR 기준(A1~C2)으로 말하기·쓰기·읽기 수준을 각각 추정하고, 근거가 된 제 답을 인용하세요. 추정일 뿐이라고 밝히세요.

[계획] 목표: {{목표_예_6개월_뒤_해외_출장에서_회의_참여}}, 하루 {{하루_시간_예_30분}}
- 다음 4갈래를 비슷한 비중으로 섞은 1주 계획을 표로 만드세요.
  ① 의미 중심 입력(내 수준보다 살짝 쉬운 듣기·읽기)
  ② 의미 중심 출력(말하기·쓰기)
  ③ 언어 중심 학습(문법·어휘·발음)
  ④ 유창성 연습(이미 아는 것을 더 빠르게)
- 각 활동에 이 대화창에서 바로 할 수 있는 프롬프트 한 줄을 붙이세요.`,
    tip: "CEFR은 유럽평의회가 만든 6단계 언어 능력 기준으로 영어·일본어·중국어 시험도 대략 대응시켜 쓴다. 4갈래(four strands)는 Paul Nation의 수업 설계 원칙으로, 한쪽(예: 문법만)으로 치우치지 않게 하는 것이 핵심.",
    tags: ["외국어", "영어", "CEFR", "학습 계획", "진단"],
    sources: [
      { name: "Council of Europe — CEFR Global scale (Common Reference Levels)", url: "https://www.coe.int/en/web/common-european-framework-reference-languages/table-1-cefr-3.3-common-reference-levels-global-scale" },
      { name: "Nation (2007) The four strands", url: "https://core.ac.uk/download/357330216.pdf" },
    ],
  },
  {
    id: "en-conversation-feedback",
    title: "영어 회화 상대 + 교정 피드백",
    en: "Roleplay Conversation with Corrective Feedback",
    cat: "learning",
    type: "paper",
    summary: "상황극으로 영어 대화를 이어가되, 틀린 말은 대화 흐름을 끊지 않고 고쳐 말해 주거나(recast) 스스로 고치게 유도하고, 끝에 피드백을 모아 준다.",
    when: "말하기 연습 상대가 없을 때, 면접·출장·여행 상황 리허설.",
    prompt: `Let's do a role-play in {{언어_예_English}}.
- Situation: {{상황_예_I'm_checking_in_at_a_hotel_and_my_reservation_is_missing}}
- Your role: {{상대_역할_예_hotel_front-desk_staff}}
- My level: {{수준_예_B1}} — keep your language just slightly above my level.

Rules:
1. Stay in character and keep each turn short (1–3 sentences). Ask me questions so I have to speak.
2. When I make an error, don't stop the conversation. Either repeat my sentence correctly in your reply (a natural recast), or, for an error I've made before, give a short hint like "(→ past tense?)" and let me fix it myself.
3. Never correct more than one thing per turn.
4. When I type "END", step out of the role and give feedback in Korean:
   - 잘한 표현 2개
   - 반복된 실수 3개 (내 문장 → 고친 문장 → 한 줄 이유)
   - 이 상황에서 쓰면 좋은 표현 5개
   - 정확성·다양성 점수 (각 5점 만점)과 다음 연습 제안`,
    tip: "교정 피드백 연구(Lyster & Ranta 1997)에서 교사는 '고쳐 말해 주기(recast)'를 가장 많이 썼지만, 학습자가 스스로 고치게 유도하는 방식(elicitation 등)에서 학습자 반응(uptake)이 더 많았다. 그래서 두 방식을 섞게 했다. 음성 대화 모드에서 쓰면 실제 말하기 연습이 된다.",
    tags: ["영어", "회화", "롤플레이", "교정", "말하기"],
    sources: [
      { name: "Lyster & Ranta (1997) Corrective feedback and learner uptake, SSLA 19(1)", url: "https://doi.org/10.1017/S0272263197001034" },
      { name: "Duolingo Max: Roleplay · Explain My Answer (GPT-4)", url: "https://blog.duolingo.com/duolingo-max/" },
    ],
  },
  {
    id: "en-grammar-explain",
    title: "영어 문장 교정 + 이유 설명",
    en: "Grammar Fix with Explanations",
    cat: "learning",
    type: "official",
    summary: "내가 쓴 영어 문장을 자연스럽게 고치고, 고친 곳마다 왜 틀렸는지 한국어로 설명한 뒤 같은 규칙의 연습 문제를 낸다.",
    when: "영어 일기·메일·과제를 쓰고 '왜 틀렸는지'까지 알고 싶을 때.",
    prompt: `다음 영어 글을 교정해 주세요. 원래 뜻은 최대한 유지하세요.

{{영어_글}}

출력 형식:
1. 고친 전체 글
2. 고친 곳 표 — | 원래 | 고친 것 | 종류(문법/어휘/철자/어색함) | 이유(한국어 한 줄) |
   · 틀린 것은 아니지만 원어민이 더 자연스럽게 말하는 표현은 '어색함'으로 따로 표시
3. 제가 자주 틀린 규칙 1~2개를 골라 짧은 설명 + 빈칸 연습 문제 3개 (정답은 맨 아래에)
4. 이 글의 수준을 높일 표현 3개 (제 수준: {{수준_예_B1}}보다 한 단계 위)`,
    tip: "Anthropic 공식 프롬프트 라이브러리의 'Grammar genie'(문법 교정)에 Duolingo의 'Explain My Answer'처럼 이유 설명과 연습을 붙였다. 다른 언어도 '영어'만 바꾸면 그대로 쓴다.",
    tags: ["영어", "문법", "교정", "작문", "피드백"],
    sources: [
      { name: "Anthropic Prompt Library — Grammar genie", url: "https://docs.anthropic.com/en/resources/prompt-library/grammar-genie" },
      { name: "Duolingo Max: Explain My Answer", url: "https://blog.duolingo.com/duolingo-max/" },
    ],
  },
  {
    id: "en-ielts-writing",
    title: "영어 에세이 채점 (IELTS 기준)",
    en: "IELTS Writing Band Feedback",
    cat: "learning",
    type: "classic",
    summary: "IELTS 공식 채점 기준 4가지(과제 수행·응집성·어휘·문법)로 에세이를 채점하고, 밴드를 올리는 구체적 수정안을 준다.",
    when: "IELTS·TOEFL 쓰기 준비, 영어 보고서·에세이 실력 점검.",
    prompt: `You are an experienced IELTS Writing examiner. Assess my essay using the four official criteria of the public IELTS Writing band descriptors:
Task Response (Task 2) / Task Achievement (Task 1), Coherence and Cohesion, Lexical Resource, Grammatical Range and Accuracy.

Task type: {{과제_예_Task_2}}
Question: {{문제}}
My essay:
{{에세이}}
Target band: {{목표_밴드_예_7.0}}

Output:
1. Estimated band for each criterion and overall (state that this is an estimate, not an official score).
2. For each criterion: 1 strength and 2 specific problems, quoting my sentences.
3. The 3 changes that would most raise my score toward the target, with a rewritten example of each.
4. A model paragraph at the target band for my weakest paragraph.
5. 마지막에 위 피드백 핵심을 한국어로 5줄 요약.`,
    tip: "채점 기준은 2023년 5월 개정된 IELTS 공식 공개본을 따른다. AI 점수는 실제보다 후하거나 박할 수 있으니 '어디를 고칠지' 찾는 용도로 쓰고, 같은 글을 고친 뒤 다시 넣어 변화를 비교하자.",
    tags: ["영어", "IELTS", "에세이", "채점", "시험"],
    sources: [
      { name: "IELTS Writing Band Descriptors (official, updated May 2023)", url: "https://ielts.org/cdn/ielts-downloadable-assets/ielts-guidance-and-support/ielts-guides/ielts-writing-band-descriptors.pdf" },
    ],
  },
  {
    id: "en-spaced-vocab",
    title: "간격 반복 단어장 만들기",
    en: "Spaced-Repetition Vocabulary Deck",
    cat: "learning",
    type: "paper",
    summary: "글이나 주제에서 내 수준에 맞는 단어를 골라 예문·연어·혼동 단어까지 붙인 카드로 만들고, 잊어버리기 직전에 복습하는 일정을 짠다.",
    when: "원서·기사·시험 범위의 단어를 오래 기억하고 싶을 때, Anki 같은 단어 앱에 넣을 때.",
    prompt: `다음 자료에서 제가 외워야 할 {{언어_예_영어}} 단어·표현을 골라 주세요.

자료(또는 주제): {{자료_또는_주제}}
제 수준: {{수준_예_B1}} / 개수: {{개수_예_20}}개

규칙:
- 너무 쉬운 단어는 빼고, 자주 쓰이는데 제가 모를 법한 것 위주로 고르세요.
- 단어 하나보다 함께 쓰이는 덩어리(연어, 예: make a decision)를 우선하세요.

출력 1 — 표: | 단어·표현 | 뜻(한국어) | 자주 붙는 말 | 예문(원문 언어) | 예문 해석 | 헷갈리는 단어 |
출력 2 — 같은 내용을 CSV(앞면;뒷면)로: 앞면은 예문에서 해당 단어를 ___ 로 비운 문장, 뒷면은 정답과 뜻.
출력 3 — 복습 일정: 오늘·1일 뒤·3일 뒤·1주 뒤·2주 뒤·1달 뒤 날짜와, 각 날 할 일(뜻 보고 단어 떠올리기 → 예문 직접 만들기).
마지막으로 지금 바로 1차 복습 퀴즈 5문제를 내고 제 답을 기다리세요.`,
    tip: "같은 시간을 공부해도 몰아서 하기보다 간격을 두고 나눠 복습할 때 오래 남는다(분산 학습 효과, Cepeda 외 2006: 317개 실험 종합). 앞면을 '빈칸 예문'으로 만든 것은 떠올리기(인출) 연습을 겸하기 위해서다. CSV는 Anki 가져오기에 그대로 쓸 수 있다.",
    tags: ["영어", "단어", "암기", "간격 반복", "Anki"],
    sources: [
      { name: "Cepeda et al. (2006) Distributed practice in verbal recall tasks, Psychological Bulletin", url: "https://doi.org/10.1037/0033-2909.132.3.354" },
      { name: "Roediger & Karpicke (2006) Test-Enhanced Learning", url: "https://doi.org/10.1111/j.1467-9280.2006.01693.x" },
    ],
  },
  {
    id: "en-graded-reading",
    title: "내 수준 맞춤 읽기 자료",
    en: "Graded Reader (Comprehensible Input)",
    cat: "learning",
    type: "classic",
    summary: "관심 주제로 '내 수준보다 살짝 어려운' 읽기 글을 만들고, 새 단어는 몇 개만 넣어 문맥으로 익히게 한다. 이해 질문과 요약 과제까지.",
    when: "원서가 너무 어렵고 교재는 지루할 때, 매일 읽기 습관을 만들 때.",
    prompt: `{{언어_예_영어}} 읽기 자료를 만들어 주세요.

- 주제: {{관심_주제_예_프리미어리그_축구}}
- 제 수준: {{수준_예_A2}} — 글의 95% 이상은 이 수준 단어로, 새 단어·표현은 {{새_단어_수_예_6}}개만 넣으세요.
- 길이: {{길이_예_250단어}}, 이야기나 기사 형식으로 재미있게.
- 새 단어는 **굵게** 표시하되 뜻은 글 안에 적지 마세요(문맥으로 추측하게).

글 다음에:
1. 내용 이해 질문 3개 (원문 언어, 정답은 맨 아래)
2. 굵은 단어의 뜻을 제가 먼저 추측해 보게 한 뒤, 제가 답하면 뜻과 예문 1개씩 알려 주세요.
3. 마지막 과제: 이 글을 {{언어_예_영어}}로 3문장 요약해 보라고 하고, 제 요약을 고쳐 주세요.`,
    tip: "Krashen의 입력 가설: 이해할 수 있으면서 현재 수준보다 조금 위(i+1)인 입력을 많이 받을 때 언어가 습득된다. 다독 연구에서는 모르는 단어가 2~5% 이하일 때 문맥 추측이 잘 된다고 본다. 같은 주제로 매일 이어서 만들면 연재물처럼 읽을 수 있다.",
    tags: ["영어", "읽기", "다독", "입력", "수준별"],
    sources: [
      { name: "Input hypothesis (Krashen) — 개요", url: "https://en.wikipedia.org/wiki/Input_hypothesis" },
      { name: "Nation (2007) The four strands — meaning-focused input", url: "https://core.ac.uk/download/357330216.pdf" },
    ],
  },
  {
    id: "en-translate-compare",
    title: "먼저 써 보고 원어민 표현과 비교",
    en: "Pushed Output: Write First, Then Compare",
    cat: "learning",
    type: "paper",
    summary: "한국어로 하고 싶은 말을 내가 먼저 외국어로 써 본 뒤, 원어민식 표현과 나란히 비교해 '모르는 부분'을 스스로 알아차리게 한다.",
    when: "할 말은 있는데 영어로 어떻게 말할지 막힐 때, 직역투를 고치고 싶을 때.",
    prompt: `외국어 출력 연습을 하고 싶습니다. 목표 언어: {{언어_예_영어}}

1. 제가 일상에서 실제로 할 법한 한국어 문장 {{문장_수_예_5}}개를 주제 '{{주제_예_회사에서_일정_조율하기}}'로 하나씩 제시하세요. 한 번에 하나씩.
2. 제가 그 문장을 목표 언어로 옮겨 쓰면, 바로 정답을 주지 말고:
   - 제 문장이 뜻이 통하는지 먼저 말해 주세요.
   - 원어민이 실제로 말할 자연스러운 표현 2가지(격식/일상)를 제 문장과 나란히 보여 주세요.
   - 차이가 나는 부분에 표시를 하고, 제가 몰랐던 '덩어리 표현'을 한 줄로 정리하세요.
3. 같은 표현을 써야 하는 새 한국어 문장을 하나 더 내서 바로 다시 써 보게 하세요.
4. 모두 끝나면 오늘 알게 된 표현을 표로 모아 주세요.`,
    tip: "Swain의 출력 가설: 직접 말하거나 써 보려 할 때 '내가 모르는 부분(빈틈)'을 알아차리게 되고, 그 알아차림이 학습으로 이어진다. 정답을 먼저 보지 않는 것이 핵심이다.",
    tags: ["영어", "작문", "출력", "표현", "직역투"],
    sources: [
      { name: "Comprehensible output (Swain) — 개요", url: "https://en.wikipedia.org/wiki/Comprehensible_output" },
    ],
  },
  {
    id: "en-fluency-432",
    title: "4·3·2 말하기 유창성 훈련",
    en: "4/3/2 Fluency Technique",
    cat: "learning",
    type: "classic",
    summary: "같은 주제를 4분→3분→2분으로 시간을 줄여 세 번 말하게 해, 이미 아는 말을 더 빠르고 매끄럽게 꺼내는 힘을 기른다.",
    when: "아는 단어인데 말이 안 나올 때, 스피킹 시험·발표·자기소개 준비.",
    prompt: `{{언어_예_영어}} 말하기 유창성 훈련(4/3/2)을 진행해 주세요. 저는 음성 입력(또는 빠른 타이핑)으로 답합니다.

주제: {{주제_예_내가_요즘_빠져_있는_취미}}
제 수준: {{수준_예_B1}}

진행:
1. 주제에 대해 떠올릴 질문 3개만 짧게 주세요(준비 1분).
2. 1회차: 약 4분 분량으로 말하게 하세요. 중간에 고치지 마세요.
3. 2회차: 같은 내용을 3분 분량으로, 3회차: 2분 분량으로 다시 말하게 하세요. 각 회차 사이에 "같은 내용을 더 짧고 빠르게"라고만 말하세요.
4. 세 번이 끝나면 한국어로:
   - 회차별 단어 수 변화, 망설임 표현(um, like 등) 수 변화
   - 3회차에서 더 자연스러워진 부분
   - 반복해서 틀린 것 2개만 (지금 말고 다음에 고칠 것)
   - 같은 주제로 바로 쓸 수 있는 연결 표현 5개`,
    tip: "Paul Nation이 '유창성 개발' 갈래의 대표 활동으로 소개한 4/3/2 기법이다. 새 지식을 배우는 게 아니라 아는 것을 빨리 꺼내는 연습이라, 내용이 쉬워야 효과가 크다. 영어 외 모든 언어에 쓸 수 있다.",
    tags: ["영어", "말하기", "유창성", "스피킹", "시험"],
    sources: [
      { name: "Nation (2007) The four strands — fluency development (4/3/2)", url: "https://core.ac.uk/download/357330216.pdf" },
    ],
  },

  /* ── 외국어 학습: 일본어·중국어·스페인어·프랑스어·독일어 ── */
  {
    id: "ja-jlpt-tutor",
    title: "일본어: JLPT 급수 맞춤 문장·경어 연습",
    en: "Japanese — JLPT-Level Sentences & Keigo",
    cat: "learning",
    type: "classic",
    summary: "JLPT 급수(N5~N1)에 맞춘 예문을 후리가나·뜻과 함께 만들고, 같은 말을 반말·정중체·경어로 바꿔 보는 연습까지 한다.",
    when: "JLPT 준비, 문법 항목을 예문으로 익힐 때, 경어가 헷갈릴 때.",
    prompt: `일본어 튜터로서 도와주세요. 제 목표 급수: JLPT {{급수_예_N3}}

오늘 익힐 문법·표현: {{문법_예_〜ようにする}} (모르면 이 급수의 핵심 문법 하나를 골라 주세요)

1. 뜻과 쓰임을 한국어로 3줄 설명 + 비슷한 표현과의 차이 1줄
2. 예문 5개 — 한자에는 괄호로 읽기(후리가나), 한국어 해석, 이 급수 범위를 넘는 단어는 피하기
3. 경어 연습: 예문 2개를 반말 / です・ます체 / 존경어·겸양어로 바꾼 표
4. 연습: 한국어 문장 3개를 주고 제가 일본어로 쓰면, 틀린 곳을 고치고 이유를 알려 주세요.
5. 끝나면 이 문법이 나오는 JLPT형 문제(문법 빈칸 고르기) 3개 — 정답은 제가 답한 뒤에.`,
    tip: "JLPT는 N5(가장 쉬움)~N1(가장 어려움) 5단계다. N4·N5는 교실에서 배우는 기초, N1·N2는 실생활 폭넓은 장면의 일본어를 본다. AI가 급수 경계를 정확히 지키지는 못하니, 공식 기출·교재와 함께 쓰자.",
    tags: ["일본어", "JLPT", "문법", "경어", "외국어"],
    sources: [
      { name: "JLPT 공식 — N1~N5 레벨 개요 (Japan Foundation)", url: "https://www.jlpt.jp/e/about/levelsummary.html" },
      { name: "Nation (2007) The four strands — language-focused learning", url: "https://core.ac.uk/download/357330216.pdf" },
    ],
  },
  {
    id: "zh-hsk-tones",
    title: "중국어: 병음·성조와 HSK 표현 익히기",
    en: "Chinese — Pinyin, Tones & HSK Vocabulary",
    cat: "learning",
    type: "classic",
    summary: "HSK 급수에 맞는 단어·문장을 간체자·병음(성조 표시)·뜻으로 정리하고, 헷갈리는 성조 쌍과 양사까지 함께 연습한다.",
    when: "HSK 준비, 성조가 자꾸 틀릴 때, 양사(个·张·本…)가 헷갈릴 때.",
    prompt: `중국어 튜터로서 도와주세요. 목표: HSK {{급수_예_3급}} / 주제: {{주제_예_식당에서_주문하기}}

1. 이 주제의 핵심 단어 10개 표 — | 간체자 | 병음(성조 기호) | 품사 | 한국어 뜻 | 함께 쓰는 양사 |
2. 짧은 대화문 (6~8줄, 간체자 + 병음 + 해석)
3. 성조 연습: 이 단어들 중 성조만 다른 헷갈리는 쌍이나, 성조 변화(3성+3성, 不·一의 변조)가 생기는 곳을 짚어 주세요.
4. 연습: 한국어 문장 3개를 주고 제가 간체자나 병음으로 쓰면 고쳐 주세요. 성조 틀림은 따로 표시.
5. 마지막에 오늘 단어로 빈칸 퀴즈 5문제 — 한 번에 하나씩.`,
    tip: "HSK는 2025년 말부터 기존 6급제에서 '3단계 9급' 체계(HSK 3.0)로 바뀌는 중이라, 급수별 단어 범위는 공식 사이트의 최신 대강을 확인하자. 음성 모드에서 따라 읽기를 시키면 발음 연습도 된다.",
    tags: ["중국어", "HSK", "성조", "병음", "외국어"],
    sources: [
      { name: "Chinese Testing International — HSK 공식", url: "https://www.chinesetest.cn/hsk" },
      { name: "Cepeda et al. (2006) Distributed practice in verbal recall tasks", url: "https://doi.org/10.1037/0033-2909.132.3.354" },
    ],
  },
  {
    id: "es-dele-practice",
    title: "스페인어: DELE 대비 말하기·작문 연습",
    en: "Spanish — DELE-Style Tasks (ser/estar, subjunctive)",
    cat: "learning",
    type: "classic",
    summary: "DELE 급수에 맞춘 상황 과제로 대화·작문을 하고, ser/estar·과거 시제·접속법처럼 한국인이 자주 틀리는 문법을 집중 교정한다.",
    when: "DELE 준비, 스페인어 회화·작문을 시험 형식으로 연습할 때.",
    prompt: `Actúa como examinador/a y tutor/a de español. Mi nivel objetivo: DELE {{급수_예_B1}}.

1. 이 급수의 말하기 또는 작문 과제 하나를 DELE 형식으로 내 주세요 (상황 설명 + 지시문, 스페인어로). 과제 종류: {{과제_예_작문_친구에게_여행_경험을_알리는_이메일}}
2. 제가 답하면:
   - 고친 글 (변경된 부분 표시)
   - 틀린 곳 표: | 내 표현 | 고친 표현 | 이유(한국어) |
   - 특히 ser/estar, pretérito indefinido/imperfecto, subjuntivo, 성·수 일치 실수는 따로 묶어 설명
3. 이 급수에서 점수를 올릴 연결어·표현 5개
4. 제 가장 약한 문법 하나로 짧은 드릴 5문제 (한 번에 하나씩)`,
    tip: "DELE는 스페인 교육부 명의로 Instituto Cervantes가 시행하는 A1~C2 공인 시험이다. 남미·스페인 표현 차이가 궁금하면 '중남미 기준으로' 같은 조건을 덧붙인다.",
    tags: ["스페인어", "DELE", "작문", "접속법", "외국어"],
    sources: [
      { name: "Instituto Cervantes — DELE (공식 시험 안내)", url: "https://cervantes.org/us/los-angeles/en/learning-teaching/certification/dele" },
      { name: "Lyster & Ranta (1997) Corrective feedback and learner uptake", url: "https://doi.org/10.1017/S0272263197001034" },
    ],
  },
  {
    id: "fr-delf-writing",
    title: "프랑스어: DELF 작문 첨삭",
    en: "French — DELF Writing Feedback",
    cat: "learning",
    type: "classic",
    summary: "DELF 형식 작문 과제를 내고, 성·수 일치·관사·동사 활용·발음 안 되는 철자 실수를 짚어 첨삭한 뒤 모범 답안과 비교한다.",
    when: "DELF/DALF 준비, 프랑스어 이메일·에세이 첨삭.",
    prompt: `Agis comme correcteur/correctrice du DELF. Niveau visé : DELF {{급수_예_A2}}.

1. 이 급수의 작문(production écrite) 과제를 하나 내 주세요 — 프랑스어 지시문과 단어 수 조건 포함. 주제: {{주제_예_주말_계획을_친구에게_제안하는_메시지}}
2. 제가 답하면:
   - 고친 글
   - 틀린 곳 표: | 내 표현 | 고친 표현 | 종류(성·수 일치/관사/동사 활용/전치사/철자) | 이유(한국어) |
   - 과제 수행(지시를 다 지켰는지), 어휘, 문법 각각 한 줄 평가
3. 같은 과제의 모범 답안 (이 급수 수준으로)
4. 제 답과 모범 답안을 비교해 '바로 가져다 쓸 표현' 5개`,
    tip: "DELF(A1~B2)와 DALF(C1·C2)는 프랑스 교육부 산하 France Éducation international이 운영하는 평생 유효 공인 시험이다. 발음은 안 나지만 철자로 드러나는 일치(-e, -s, -ent) 실수가 많으니 그 부분을 따로 보게 했다.",
    tags: ["프랑스어", "DELF", "작문", "첨삭", "외국어"],
    sources: [
      { name: "France Éducation international — DELF / DALF 공식", url: "https://www.france-education-international.fr/en/hub/diplomes-tests" },
    ],
  },
  {
    id: "de-case-drill",
    title: "독일어: 명사 성·격 변화 드릴",
    en: "German — Gender & Case Drill (Goethe-Zertifikat)",
    cat: "learning",
    type: "classic",
    summary: "명사의 성(der/die/das)과 4격 변화를 표·예문으로 정리하고, 실제 문장 속 빈칸 드릴로 반복한다. Goethe 급수에 맞춘 어휘 사용.",
    when: "독일어 관사·격 변화가 헷갈릴 때, Goethe-Zertifikat 준비.",
    prompt: `Du bist mein Deutschlehrer. Mein Niveau: Goethe-Zertifikat {{급수_예_A2}}.

오늘의 초점: {{초점_예_3격_지배_전치사_mit_nach_bei}}

1. 핵심 규칙을 한국어로 5줄 이내 + 관사 변화표 (정관사/부정관사 × 남·여·중·복수 × 1~4격)
2. 이 급수 단어로 만든 예문 6개 (독일어 + 해석, 관사·어미는 **굵게**)
3. 명사 10개의 성 맞히기 — 단어만 보여 주고 제가 der/die/das를 고르면 정답과 기억 요령(어미 규칙 등)을 알려 주세요.
4. 문장 속 빈칸 드릴 8문제 — 한 번에 하나씩, 틀리면 같은 유형으로 한 번 더.
5. 끝나면 제가 틀린 유형만 모아 정리.`,
    tip: "Goethe-Zertifikat은 CEFR 6단계(A1~C2)에 맞춘 독일어 공인 시험이다. 명사의 성은 규칙보다 '관사와 함께 외우기'가 기본이라, 단어장 카드('간격 반복 단어장')에도 관사를 붙여 넣자.",
    tags: ["독일어", "Goethe", "격변화", "문법", "외국어"],
    sources: [
      { name: "Goethe-Institut — German examinations (공식)", url: "https://www.goethe.de/en/spr/kup/prf/prf.htm" },
      { name: "Roediger & Karpicke (2006) Test-Enhanced Learning", url: "https://doi.org/10.1111/j.1467-9280.2006.01693.x" },
    ],
  },
  {
    id: "vi-tones-pronouns",
    title: "베트남어: 6성조와 호칭 대명사 익히기",
    en: "Vietnamese — Six Tones & Kinship Pronouns",
    cat: "learning",
    type: "classic",
    summary: "성조 부호가 바뀌면 뜻이 달라지는 단어 묶음으로 6성조를 익히고, 나이·관계에 따라 바뀌는 호칭(anh·chị·em·cô…)을 상황 대화로 연습한다.",
    when: "베트남어 입문, 성조가 헷갈릴 때, 베트남 출장·여행·동료와의 대화 준비.",
    prompt: `베트남어 튜터로서 도와주세요. 제 수준: 베트남어 능력 기준 {{급수_예_1급}}(6단계 중) / 발음 기준: {{지역_예_북부_하노이}}

1. 오늘의 성조 묶음: 같은 철자에 성조만 다른 단어 6개(예: ma·má·mà·mả·mã·mạ처럼) — | 단어 | 성조 이름 | 소리 설명(한국어) | 뜻 |
2. 성조 퀴즈: 단어 하나를 성조 부호 없이 보여 주고 뜻을 알려 준 뒤, 제가 부호를 붙여 쓰게 하세요. 5문제, 한 번에 하나씩.
3. 호칭 정리: 상대가 {{상대_예_나보다_나이_많은_남자_동료}}일 때 나와 상대를 부르는 말, 그리고 다른 관계 3가지의 호칭 표
4. 상황 대화: '{{상황_예_식당에서_주문하기}}' 6~8줄 (베트남어 + 한국어 해석), 호칭이 쓰인 곳 **굵게**
5. 연습: 한국어 문장 3개를 주고 제가 베트남어로 쓰면 성조·호칭·어순을 나눠 고쳐 주세요.`,
    tip: "베트남은 2015년 교육부 기준(Thông tư 17/2015)으로 외국인용 베트남어 능력을 3등급 6단계로 나누며 CEFR A1~C2에 대응한다. 북부와 남부는 성조·발음이 달라 지역을 먼저 정해 두는 게 좋다. 성조는 글로 배우는 데 한계가 있으니 음성 모드로 따라 읽기를 꼭 섞자.",
    tags: ["베트남어", "성조", "호칭", "회화", "외국어"],
    sources: [
      { name: "Thông tư 17/2015/TT-BGDĐT — 외국인용 베트남어 능력 기준 (영문 번역)", url: "https://thuvienphapluat.vn/van-ban/Giao-duc/Circular-No-17-2015-TT-BGDDT-issuing-the-Vietnamese-language-ability-framework-for-foreigners-291798.aspx" },
      { name: "Cepeda et al. (2006) Distributed practice in verbal recall tasks", url: "https://doi.org/10.1037/0033-2909.132.3.354" },
    ],
  },
  {
    id: "th-script-tones",
    title: "태국어: 자음 등급·성조 규칙과 공손한 말",
    en: "Thai — Consonant Classes, Tone Rules & Polite Particles",
    cat: "learning",
    type: "classic",
    summary: "태국 글자를 자음 등급(고·중·저)과 성조 부호 규칙으로 읽어 내는 법을 단어로 연습하고, ครับ/ค่ะ 같은 공손 어미를 붙인 생활 대화를 익힌다.",
    when: "태국 글자를 읽고 싶을 때, 성조가 왜 그렇게 나는지 이해하고 싶을 때, 태국 여행·생활 회화.",
    prompt: `태국어 튜터로서 도와주세요. 제 수준: {{수준_예_글자를_막_배우기_시작함}} / 제 성별(공손 어미 선택용): {{성별_예_남성}}

1. 오늘의 글자: 자음 {{자음_수_예_5}}개 — | 글자 | 이름 | 자음 등급(고/중/저) | 소리 | 이 글자로 시작하는 쉬운 단어 |
2. 성조 규칙: 이 자음들로 만든 단어 6개를 '자음 등급 + 성조 부호 + 생음절/사음절 + 장모음/단모음'으로 성조가 어떻게 정해지는지 단계별로 풀어 보여 주세요. 로마자 표기도 함께.
3. 읽기 퀴즈: 태국 글자로만 단어를 보여 주고 제가 성조와 발음을 맞히게 하세요. 5문제, 한 번에 하나씩.
4. 생활 대화: '{{상황_예_시장에서_값_묻고_깎기}}' 6줄 (태국어 + 로마자 + 해석), 제 성별에 맞는 공손 어미(ครับ/ค่ะ·คะ) 포함
5. 태국어는 단어 사이를 띄어 쓰지 않으니, 대화문 한 줄을 단어 단위로 끊어 보여 주세요.`,
    tip: "외국인용 태국어 공인 시험은 출라롱꼰대학교 시린톤 태국어 연구소의 CU-TFL(듣기·말하기·읽기·쓰기)이다. 태국어 성조는 글자만 보고 규칙으로 알 수 있어서, 자음 등급표를 먼저 외우면 읽기가 빨리 는다. 로마자 표기는 방식마다 달라 보조로만 쓰자.",
    tags: ["태국어", "성조", "글자", "회화", "외국어"],
    sources: [
      { name: "Sirindhorn Thai Language Institute, Chulalongkorn University — CU-TFL", url: "https://www.sti.chula.ac.th/operation-service/thai-test/thai-test-for-non-native/cu-tfl-en" },
      { name: "Nation (2007) The four strands — language-focused learning", url: "https://core.ac.uk/download/357330216.pdf" },
    ],
  },

  /* ───────────── 글쓰기·요약 ───────────── */
  {
    id: "chain-of-density",
    title: "밀도 높여가며 요약",
    en: "Chain of Density",
    cat: "writing",
    type: "paper",
    summary: "같은 길이를 유지하면서 핵심 개체(사람·수치·개념)를 점점 채워 넣어 촘촘한 요약을 만든다.",
    when: "기사·보고서를 짧지만 정보가 꽉 찬 요약으로 만들 때.",
    prompt: `다음 글을 요약하되, 점점 더 정보 밀도가 높은 요약을 5번 만들어 주세요.

반복할 때마다:
1. 이전 요약에 빠진 중요한 정보(인물, 수치, 개념 등) 1~3개를 찾으세요.
2. 길이는 그대로 두고, 표현을 압축·통합해 그 정보를 추가한 새 요약을 쓰세요.
3. 이전 요약에 있던 정보는 빠뜨리지 마세요.

요약 길이: 약 {{글자_수}}자
마지막에 5번째 요약만 따로 다시 보여주세요.

글:
{{원문}}`,
    tags: ["요약", "밀도", "기사", "보고서"],
    sources: [{ name: "Adams et al. (2023) From Sparse to Dense: GPT-4 Summarization with Chain of Density", url: "https://arxiv.org/abs/2309.04269" }],
  },
  {
    id: "bluf",
    title: "결론부터 쓰기 (BLUF)",
    en: "Bottom Line Up Front",
    cat: "writing",
    type: "classic",
    summary: "미군 문서 작성 원칙. 결론·요청을 첫 줄에, 근거는 그 뒤에.",
    when: "보고, 이메일, 메신저 업무 연락.",
    prompt: `다음 내용을 BLUF(결론 먼저) 방식의 {{문서_종류_예_이메일}}로 다시 써 주세요.

- 첫 1~2문장: 결론 또는 상대에게 바라는 행동(누가, 언제까지, 무엇을)
- 그다음: 판단 근거 3개 이내, 불릿
- 마지막: 필요한 경우에만 배경 정보
- 독자: {{독자}}
- 전체 {{분량}} 이내

원래 내용:
{{원문}}`,
    tags: ["보고", "이메일", "비즈니스 글쓰기", "결론"],
    sources: [{ name: "U.S. Army Regulation 25-50, Preparing and Managing Correspondence", url: "https://armypubs.army.mil/" }],
  },
  {
    id: "plain-language",
    title: "쉬운 말로 다시 쓰기",
    en: "Plain Language",
    cat: "writing",
    type: "classic",
    summary: "공공기관 쉬운 글 지침(짧은 문장, 능동태, 익숙한 단어, 독자 중심)을 적용해 다시 쓴다.",
    when: "약관·공지·안내문·기술 문서를 누구나 이해하게 만들 때.",
    prompt: `다음 글을 쉬운 말로 다시 써 주세요.

규칙:
- 한 문장에는 한 가지 내용만, 가능하면 40자 안팎으로
- 수동태보다 능동태, 명사형보다 동사형
- 전문 용어·한자어·외래어는 쉬운 말로 바꾸고, 꼭 필요하면 괄호로 풀이
- 독자가 해야 할 일은 번호 목록으로
- 의미가 바뀌거나 빠지는 내용이 없어야 함

독자: {{독자}}
원문:
{{원문}}`,
    tags: ["쉬운 글", "공문", "약관", "다시 쓰기"],
    sources: [
      { name: "plainlanguage.gov: Federal Plain Language Guidelines", url: "https://www.plainlanguage.gov/guidelines/" },
      { name: "국립국어원: 쉬운 공공언어 쓰기", url: "https://www.korean.go.kr/" },
    ],
  },
  {
    id: "translate-refine",
    title: "번역 후 스스로 다듬기",
    en: "Translate → Critique → Refine",
    cat: "writing",
    type: "paper",
    summary: "번역 → 오역·어색함 점검 → 수정의 3단계. Self-Refine 원리를 번역에 적용.",
    when: "보내기 전에 품질이 중요한 번역(계약, 홍보, 공식 메일).",
    prompt: `다음 글을 {{목표_언어}}로 번역해 주세요.

1. 1차 번역: 의미를 정확히 옮기세요.
2. 점검: 원문과 대조해 (a) 의미 누락·오역 (b) 어색한 표현 (c) 용어 일관성 (d) {{목표_독자}}에게 맞는 격식 수준을 항목별로 지적하세요.
3. 최종 번역: 점검 결과를 반영해 자연스럽게 다듬은 최종본을 주세요.

원문:
{{원문}}`,
    tags: ["번역", "검토", "현지화"],
    sources: [{ name: "Madaan et al. (2023) Self-Refine", url: "https://arxiv.org/abs/2303.17651" }],
  },

  /* ───────────── 기획·의사결정 ───────────── */
  {
    id: "pre-mortem",
    title: "사전 부검 (프리모템)",
    en: "Project Pre-mortem",
    cat: "planning",
    type: "classic",
    summary: "\"1년 뒤 이 프로젝트가 완전히 실패했다\"고 가정하고 원인을 거꾸로 찾아 위험을 미리 막는다.",
    when: "프로젝트·출시·투자 결정 직전.",
    prompt: `지금은 1년 뒤이고, 아래 계획은 완전히 실패했습니다.

계획: {{계획}}

1. 실패한 이유를 가능한 한 많이, 구체적인 이야기로 적어 주세요. (내부 요인과 외부 요인 모두)
2. 각 원인의 발생 가능성과 영향을 상/중/하로 평가해 표로 정리하세요.
3. 상위 5개 위험에 대해 지금 당장 할 수 있는 예방책과 조기 경보 신호를 제시하세요.`,
    tags: ["위험 관리", "프로젝트", "의사결정"],
    sources: [{ name: "Gary Klein (2007) Performing a Project Premortem, Harvard Business Review", url: "https://hbr.org/2007/09/performing-a-project-premortem" }],
  },
  {
    id: "five-whys",
    title: "5 Whys 원인 분석",
    en: "Five Whys",
    cat: "planning",
    type: "classic",
    summary: "\"왜?\"를 반복해 증상이 아닌 근본 원인까지 내려간다. 토요타 생산 방식의 대표 기법.",
    when: "장애, 매출 하락, 반복되는 문제의 원인 분석.",
    prompt: `문제: {{문제_상황}}
알려진 사실: {{관련_사실}}

5 Whys 기법으로 근본 원인을 찾아 주세요.
- "왜?"를 최소 5번 반복하고, 각 답은 사실 또는 검증 가능한 가설이어야 합니다.
- 원인이 여러 갈래로 나뉘면 갈래별로 따로 진행하세요.
- 마지막에 근본 원인, 그것을 확인할 방법, 재발 방지 대책을 정리하세요.`,
    tags: ["원인 분석", "토요타", "문제 해결", "회고"],
    sources: [{ name: "Toyota: Toyota Production System (오노 다이이치의 5 Whys)", url: "https://global.toyota/en/company/vision-and-philosophy/production-system/" }],
  },
  {
    id: "first-principles",
    title: "제1원리 사고",
    en: "First-Principles Thinking",
    cat: "planning",
    type: "classic",
    summary: "관행과 가정을 걷어내고 더 이상 쪼갤 수 없는 사실에서부터 해법을 다시 쌓는다.",
    when: "업계 관행 때문에 비용·속도가 막혀 있다고 느낄 때.",
    prompt: `주제: {{주제_또는_문제}}

제1원리 사고로 분석해 주세요.
1. 현재 통념: 사람들이 당연하게 여기는 방식과 그 이유
2. 가정 분해: 그 방식에 숨은 가정을 모두 나열하고, 각각 '물리적·논리적 사실'인지 '관행'인지 구분
3. 기본 사실: 더 이상 쪼갤 수 없는 사실만 남기기 (가능하면 수치 포함)
4. 재구성: 기본 사실에서 출발해 새로 설계한 해법 2~3개
5. 첫 실험: 가장 유망한 해법을 가장 싸게 검증할 방법`,
    tags: ["제1원리", "혁신", "비용 절감", "머스크"],
    sources: [{ name: "Farnam Street: First Principles", url: "https://fs.blog/first-principles/" }],
  },
  {
    id: "six-hats",
    title: "여섯 색깔 모자",
    en: "Six Thinking Hats",
    cat: "planning",
    type: "classic",
    summary: "사실·감정·위험·이점·창의·종합 6가지 관점을 차례로 써서 한쪽으로 치우치지 않게 검토한다.",
    when: "아이디어·제안서를 균형 있게 검토할 때, 회의 준비.",
    prompt: `다음 안건을 에드워드 드 보노의 '여섯 색깔 모자' 기법으로 검토해 주세요.

안건: {{안건}}

- 흰 모자(사실): 알려진 사실과 부족한 정보
- 빨간 모자(감정): 이해관계자들이 느낄 감정과 직관
- 검은 모자(위험): 위험, 약점, 실패 가능성
- 노란 모자(이점): 장점과 기대 효과
- 초록 모자(창의): 대안과 새로운 아이디어
- 파란 모자(종합): 위 내용을 정리한 결론과 다음 단계`,
    tags: ["관점", "회의", "검토", "브레인스토밍"],
    sources: [{ name: "Edward de Bono (1985) Six Thinking Hats", url: "https://www.debono.com/" }],
  },
  {
    id: "devils-advocate",
    title: "반대 논리로 검증 (레드팀)",
    en: "Devil's Advocate / Red Team",
    cat: "planning",
    type: "classic",
    summary: "AI의 '맞장구' 경향을 거꾸로 이용해, 내 주장의 가장 강력한 반론을 만들게 한다.",
    when: "제안서·투자 논리·논문 주장을 내놓기 전 약점 점검.",
    prompt: `당신은 제 주장을 무너뜨리는 임무를 맡은 냉정한 검토자입니다. 칭찬과 동의는 하지 마세요.

제 주장: {{주장}}
근거: {{근거}}

1. 이 주장에 대한 가장 강력한 반론 3개 (실제 반대자가 쓸 법한 논리로)
2. 제 근거의 약한 고리와 숨은 가정
3. 제 주장이 틀렸다면 나타날 증거
4. 반론을 견디려면 무엇을 보완해야 하는지`,
    tags: ["반론", "레드팀", "비판적 사고", "아첨 방지"],
    sources: [{ name: "Farnam Street: Inversion (거꾸로 생각하기)", url: "https://fs.blog/inversion/" }],
  },
  {
    id: "alternative-approaches",
    title: "다른 방법 비교하기",
    en: "Alternative Approaches Pattern",
    cat: "planning",
    type: "paper",
    summary: "내가 생각한 방법 하나에 갇히지 않게, 대안들을 장단점과 함께 비교하게 한다.",
    when: "도구·기술·전략 선택 직전.",
    prompt: `저는 {{목표}}을(를) 위해 {{내가_생각한_방법}}을(를) 하려고 합니다.

같은 목표를 이룰 수 있는 다른 방법 3~4가지를 제시하고,
제 방법을 포함해 비용, 시간, 난이도, 위험, 확장성 기준으로 표로 비교해 주세요.
제 상황({{제약_조건}})에서 가장 적합한 방법과 그 이유를 마지막에 추천해 주세요.`,
    tags: ["패턴 카탈로그", "비교", "의사결정", "대안"],
    sources: [{ name: "White et al. (2023) A Prompt Pattern Catalog", url: "https://arxiv.org/abs/2302.11382" }],
  },

  /* ───────────── 법률·계약 ─────────────
   * 공통 원칙(모든 카드 본문에 반영):
   *  - 법률 자문이 아니라 검토 보조. 최종 판단은 변호사·공식 기관.
   *  - 조문·판례 번호를 지어내지 않는다. 확인 못 한 것은 [확인 필요]로 표시 (Dahl 외 2024, Magesh 외 2024).
   *  - 실명·주민번호·계좌 등 개인정보는 가리고 넣는다 (ABA Formal Opinion 512: 비밀유지). */
  {
    id: "legal-irac",
    title: "IRAC 법적 쟁점 분석",
    en: "IRAC Legal Reasoning",
    cat: "legal",
    type: "paper",
    summary: "사안을 쟁점(Issue)·규칙(Rule)·적용(Application)·결론(Conclusion) 순서로 나눠 변호사처럼 따져 보게 한다.",
    when: "분쟁·사고·계약 문제가 법적으로 어떻게 판단될지 큰 그림을 잡고 싶을 때. 상담 전 정리용.",
    prompt: `다음 사안을 IRAC 방식으로 분석하세요. 적용 법역은 {{법역_예_대한민국}}입니다.

<사안>
{{사실관계}}
</사안>

1. Issue (쟁점): 법적으로 다퉈질 질문을 모두 찾아 번호를 매기세요. 사실관계에서 불분명해 결론이 달라질 수 있는 부분도 따로 적으세요.
2. Rule (규칙): 쟁점마다 적용될 법률·조문·법리를 적으세요. 조문 번호나 판례 번호가 확실하지 않으면 지어내지 말고 [확인 필요]라고 표시하세요.
3. Application (적용): 규칙을 이 사안의 구체적 사실에 하나씩 대어 보세요. 유리한 사실과 불리한 사실을 양쪽 모두 적으세요.
4. Conclusion (결론): 쟁점별로 가능성이 높은 결론과 확신 정도(높음·중간·낮음)를 적으세요.

마지막에 "변호사에게 꼭 확인할 것" 3가지를 적고, 이 분석은 법률 자문이 아니라는 점을 한 줄로 밝히세요.`,
    tip: "Yu 외(2022)는 IRAC 형식 프롬프트가 일본 사법시험 기반 COLIEE 과제에서 일반 사고 사슬보다 높은 정확도를 냈다고 보고했다. 다만 저자들도 형식이 논리적으로 보이게 할 뿐 추론을 보장하진 않는다고 경고한다.",
    tags: ["법률", "IRAC", "쟁점", "분석", "사고 사슬"],
    sources: [
      { name: "Yu 외 2022, Legal Prompting: Teaching a Language Model to Think Like a Lawyer (NLLP)", url: "https://arxiv.org/abs/2212.01326" },
      { name: "IRAC (법률 분석 방법)", url: "https://en.wikipedia.org/wiki/IRAC" },
    ],
  },
  {
    id: "legal-syllogism",
    title: "법적 삼단논법으로 판단하기",
    en: "Legal Syllogism Prompting",
    cat: "legal",
    type: "paper",
    summary: "대전제(법 조문)·소전제(사실)·결론(판단) 세 단계로만 답하게 해, 근거 조문과 이유가 드러나는 판단을 받는다.",
    when: "'이 행위가 ○○법 위반인가?'처럼 특정 규정에 해당하는지 판단이 필요할 때.",
    prompt: `법적 삼단논법으로 판단하세요.

질문: {{질문_예_이_행위가_개인정보보호법_위반인가}}
사실: {{사실관계}}

[대전제] 적용될 법 조문의 요건을 항목별로 나눠 적으세요. 조문을 정확히 모르면 내용만 적고 [조문 확인 필요]로 표시하세요.
[소전제] 사실 중에서 각 요건에 해당하는 부분을 대응시키세요. 요건마다 "충족 / 불충족 / 사실 부족" 중 하나로 표시하세요.
[결론] 요건 충족 여부에 따른 판단을 적으세요. "사실 부족"인 요건이 있으면 그 사실이 어떻게 밝혀지느냐에 따라 결론이 어떻게 바뀌는지 갈래로 적으세요.

조문·판례를 지어내지 마세요. 마지막에 이 판단은 법률 자문이 아님을 밝히세요.`,
    tip: "Jiang & Yang(2023, ICAIL)은 대전제=법, 소전제=사실, 결론=판단만 가르친 제로샷 프롬프트가 기본 방식과 사고 사슬보다 판결 예측을 잘했고, 근거 조문과 이유가 함께 나와 설명력이 좋아졌다고 보고했다.",
    tags: ["법률", "삼단논법", "요건", "판단", "조문"],
    sources: [
      { name: "Jiang & Yang 2023, Legal Syllogism Prompting (ICAIL)", url: "https://arxiv.org/abs/2307.08321" },
    ],
  },
  {
    id: "legal-cite-check",
    title: "법률 답변 인용 검증",
    en: "Legal Citation Check",
    cat: "legal",
    type: "paper",
    summary: "AI가 낸 법률 답변의 조문·판례·숫자를 하나씩 뽑아, 실제로 확인해야 할 목록과 위험도를 만든다.",
    when: "AI가 써 준 법률 의견·서면·블로그 글을 쓰거나 제출하기 전에. 가짜 판례 인용 사고를 막는다.",
    prompt: `아래 법률 답변에 들어 있는 사실 주장을 검증 목록으로 바꾸세요. 답변을 고쳐 쓰지는 마세요.

<답변>
{{검증할_답변}}
</답변>

표로 만드세요: 번호 | 주장 원문 | 종류(법령 조문·판례·숫자/기한·일반 법리) | 확인할 곳 | 위험도
- "확인할 곳"에는 국가법령정보센터(law.go.kr), 대법원 종합법률정보, 법원 판결문 등 실제로 찾아볼 곳을 적으세요.
- 판례 번호·선고일·조문 번호처럼 구체적인데 출처가 없는 것은 위험도 "높음"으로 표시하세요. 지어낸 인용일 수 있습니다.
- 질문 자체에 틀린 전제가 있으면 따로 적으세요.

마지막에 "이 답변을 그대로 쓰면 안 되는 이유"가 있으면 한 줄로 적으세요.`,
    tip: "스탠퍼드 RegLab 연구에서 범용 모델은 구체적 판례 질문에 58~88% 환각을 보였고(Dahl 외 2024), RAG 기반 법률 전문 도구도 17% 이상 틀렸다(Magesh 외 2024). 미국 Mata v. Avianca 사건에서는 ChatGPT가 만든 가짜 판례를 제출한 변호사가 제재를 받았다. 이 카드는 '찾을 목록'을 만들 뿐, 확인은 사람이 직접 해야 한다.",
    tags: ["법률", "환각", "인용", "판례", "검증"],
    sources: [
      { name: "Dahl 외 2024, Large Legal Fictions (Journal of Legal Analysis)", url: "https://arxiv.org/abs/2401.01301" },
      { name: "Magesh 외 2024, Hallucination-Free? AI 법률 리서치 도구 신뢰성 평가", url: "https://arxiv.org/abs/2405.20362" },
      { name: "Mata v. Avianca, Inc. (가짜 판례 제출 사건)", url: "https://en.wikipedia.org/wiki/Mata_v._Avianca,_Inc." },
      { name: "국가법령정보센터", url: "https://www.law.go.kr" },
    ],
  },
  {
    id: "contract-risk-review",
    title: "계약서 위험 조항 검토",
    en: "Contract Risk Review",
    cat: "legal",
    type: "paper",
    summary: "계약서를 내 입장에서 읽고 불리하거나 빠진 조항을 위험도 순으로 뽑아, 수정 문구 제안까지 받는다.",
    when: "용역·납품·투자·프리랜서 계약서에 서명하기 전, 변호사 검토 전에 1차로 훑을 때.",
    prompt: `<contract>
{{계약서_전문}}
</contract>

나는 이 계약에서 {{내_입장_예_용역을_제공하는_프리랜서}}입니다. 계약 목적은 {{계약_목적}}입니다.

다음 순서로 검토하세요.
1. 위험 조항: 나에게 불리한 조항을 찾아 표로 정리하세요.
   번호 | 조항(원문 그대로 인용) | 무엇이 문제인가 | 위험도(높음·중간·낮음) | 수정 문구 제안
   살필 것: 손해배상·위약금 한도, 일방 해지, 대금 지급 시기·조건, 지식재산권 귀속, 비밀유지 기간, 경업금지, 책임 제한, 자동 갱신, 관할·준거법.
2. 빠진 조항: 있어야 하는데 없는 조항을 적으세요 (예: 검수 기준, 지체상금 상한, 분쟁 해결 절차).
3. 애매한 표현: 해석이 갈릴 수 있는 단어·문장을 인용하고 어떻게 다르게 읽힐 수 있는지 적으세요.
4. 협상 우선순위: 꼭 고쳐야 할 것 3개.

반드시 계약서 원문을 인용해 근거를 대고, 원문에 없는 내용은 추측이라고 밝히세요. 마지막에 이 검토는 법률 자문이 아니며 중요한 계약은 변호사 확인이 필요하다고 적으세요.`,
    tip: "Martin 외(2024)는 계약 쟁점 찾기에서 최신 LLM이 주니어 변호사와 비슷하거나 더 정확했고 시간·비용은 크게 줄었다고 보고했다. 다만 기준은 시니어 변호사의 판단이었다. 상대방 이름·금액 등 민감 정보는 가리고 넣자.",
    tags: ["법률", "계약서", "검토", "위험", "협상"],
    sources: [
      { name: "Martin 외 2024, Better Call GPT: Comparing LLMs Against Lawyers", url: "https://arxiv.org/abs/2401.16212" },
      { name: "Anthropic: Legal summarization 활용 가이드", url: "https://docs.anthropic.com/en/docs/about-claude/use-case-guides/legal-summarization" },
    ],
  },
  {
    id: "contract-plain-summary",
    title: "계약서 쉬운 말 요약",
    en: "Plain-Language Contract Summary",
    cat: "legal",
    type: "official",
    summary: "어려운 계약서·약관을 '내가 해야 할 것·받는 것·조심할 것'으로 나눠 쉬운 말로 요약하고, 모든 항목에 조항 번호를 붙인다.",
    when: "임대차·보험·통신·구독 약관처럼 길고 어려운 문서를 빨리 이해해야 할 때. 가족에게 설명할 때.",
    prompt: `<document>
{{계약서_또는_약관}}
</document>

이 문서를 법률 지식이 없는 {{읽는_사람_예_부모님}}도 이해할 수 있게 쉬운 말로 요약하세요.

형식:
## 한 줄 요약
## 내가 해야 할 것 (의무·기한·비용)
## 내가 받는 것 (권리·서비스·보장)
## 조심할 것 (위약금, 자동 갱신, 해지 조건, 책임 면제)
## 숫자 모음 (금액·기간·날짜·비율)

규칙:
- 항목마다 근거 조항 번호를 [제5조]처럼 붙이세요. 근거 조항이 없는 내용은 쓰지 마세요.
- 법률 용어는 처음 나올 때 괄호로 쉬운 뜻을 붙이세요.
- 한쪽에 유리하게 해석하지 말고, 문서에 적힌 대로만 쓰세요.
- 맨 끝에 "AI가 만든 요약이며 원문과 다를 수 있습니다. 중요한 결정 전에 원문과 전문가 확인이 필요합니다."라고 적으세요.`,
    tip: "Anthropic 법률 요약 가이드는 검증할 수 있게 근거를 인용하게 하고, 비전문가 독자에게는 쉬운 말로, 양측 입장은 치우치지 않게 쓰고, AI 요약임을 밝히라고 권한다. 미국 연방 쉬운 글쓰기 지침(독자 중심·짧은 문장·일상어)도 같은 방향이다. 문서가 아주 길면 장별로 요약한 뒤 요약을 합치는 '메타 요약'을 쓴다.",
    tags: ["법률", "계약서", "약관", "요약", "쉬운 말"],
    sources: [
      { name: "Anthropic: Legal summarization 활용 가이드", url: "https://docs.anthropic.com/en/docs/about-claude/use-case-guides/legal-summarization" },
      { name: "Federal Plain Language Guidelines (Digital.gov)", url: "https://digital.gov/resources/federal-plain-language-guidelines" },
    ],
  },
  {
    id: "contract-version-compare",
    title: "계약서 두 버전 비교",
    en: "Contract Redline Compare",
    cat: "legal",
    type: "official",
    summary: "수정 전·후 계약서를 나란히 넣고, 바뀐 조항과 그 변화가 누구에게 유리한지를 표로 받는다.",
    when: "상대방이 수정본을 보내왔을 때, 몰래 바뀐 조항이 없는지 확인할 때.",
    prompt: `<version_a>
{{이전_버전}}
</version_a>

<version_b>
{{수정_버전}}
</version_b>

두 계약서를 조항 단위로 비교하세요. 나는 {{내_입장}}입니다.

1. 바뀐 조항 표: 조항 | 이전 문구(인용) | 수정 문구(인용) | 실질적 의미 변화 | 나에게 유리·불리·중립
2. 새로 생긴 조항, 삭제된 조항을 따로 적으세요.
3. 단어 하나만 바뀌었어도 의미가 크게 달라지는 경우("할 수 있다"→"하여야 한다", "합리적인"→삭제, 금액·기간 숫자)를 반드시 잡아내세요.
4. 표현만 다듬고 의미가 같은 변경은 "형식 변경"으로 묶어 짧게 적으세요.

양쪽 원문을 그대로 인용해 근거를 대고, 원문에 없는 내용은 추측하지 마세요. 비교만 하고, 법률 자문은 하지 마세요.`,
    tip: "Anthropic 긴 문서 가이드대로 문서를 XML 태그로 나눠 맨 위에 두고 지시를 아래에 두면 두 문서를 섞어 읽는 실수가 줄어든다. 워드의 '변경 내용 추적' 결과와 함께 보면 놓친 곳을 찾기 쉽다.",
    tags: ["법률", "계약서", "비교", "수정본", "XML"],
    sources: [
      { name: "Anthropic: Long context prompting tips", url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/long-context-tips" },
      { name: "Anthropic: Legal summarization 활용 가이드", url: "https://docs.anthropic.com/en/docs/about-claude/use-case-guides/legal-summarization" },
    ],
  },
  {
    id: "legal-fact-timeline",
    title: "사건 사실관계 시간순 정리",
    en: "Case Chronology Builder",
    cat: "legal",
    type: "official",
    summary: "카톡·메일·메모를 넣으면 날짜별 사건 일지와 증거 목록, 비어 있는 시점을 정리해 준다.",
    when: "분쟁·소송·노동청 진정·경찰 신고 전에 자료를 정리할 때. 변호사 상담 시간을 아낄 때.",
    prompt: `<자료>
{{대화_메일_메모_등_자료}}
</자료>

이 자료로 사건 일지를 만드세요.

1. 시간순 표: 날짜·시각 | 누가 | 무엇을 했나/말했나 | 근거(자료의 원문 인용) | 증거 종류(문자·메일·사진·녹음·증언)
   - 날짜가 확실하지 않으면 "추정"으로 표시하고 이유를 적으세요.
   - 원문에 없는 사실은 넣지 마세요.
2. 서로 어긋나는 진술이나 기록이 있으면 따로 적으세요.
3. 비어 있는 부분: 이야기가 이어지려면 필요한데 자료가 없는 시점·사실을 적고, 어떤 증거로 채울 수 있을지 제안하세요.
4. 핵심 증거 5개를 중요도 순으로 고르세요.

이름·전화번호·계좌번호는 [A], [B]처럼 가린 채로 쓰세요.`,
    tip: "Anthropic의 '인용 먼저' 원칙을 사건 정리에 적용했다. 원문 인용을 함께 적게 하면 AI가 사실을 지어내는 것을 바로 알아챌 수 있다. 법원·수사기관에 낼 자료는 원본을 따로 보관하자.",
    tags: ["법률", "사건 정리", "증거", "타임라인", "인용"],
    sources: [
      { name: "Anthropic: Reduce hallucinations (인용 먼저)", url: "https://docs.anthropic.com/en/docs/test-and-evaluate/strengthen-guardrails/reduce-hallucinations" },
      { name: "Anthropic: Long context prompting tips", url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/long-context-tips" },
    ],
  },
  {
    id: "lawyer-consult-prep",
    title: "법률 상담 준비 노트",
    en: "Legal Consultation Prep",
    cat: "legal",
    type: "classic",
    summary: "상담 전에 사건 요약 1쪽, 원하는 결과, 가져갈 서류, 물어볼 질문을 정리해 짧은 상담 시간을 알차게 쓴다.",
    when: "변호사·법률구조공단·노무사 상담 예약 후. 상담료가 시간제일 때 특히 유용.",
    prompt: `다음 상황으로 {{상담_기관_예_대한법률구조공단}} 상담을 준비하려고 합니다.

상황: {{상황_설명}}
내가 원하는 결과: {{원하는_결과_예_보증금_반환}}

아래를 만들어 주세요.
1. 사건 요약 (5줄 이내): 누가, 언제, 무엇을, 지금 상태, 원하는 것.
2. 가져갈 서류 목록: 계약서, 영수증, 문자, 사진 등 이 사안에서 보통 필요한 것. 내가 가지고 있는지 체크할 칸을 붙이세요.
3. 물어볼 질문 10개: 중요한 순서로. 꼭 포함: 승산과 위험, 예상 비용·기간, 소멸시효나 기한, 지금 당장 하지 말아야 할 행동, 합의·조정 같은 다른 방법.
4. 상담 중 받아 적을 칸: 답변, 다음 할 일, 기한.

법적 결론을 미리 내리지 말고, 상담에서 확인할 질문 형태로 남기세요. 기한·조문을 언급할 때는 지어내지 말고 [확인 필요]로 표시하세요.`,
    tip: "상담에서 가장 시간을 잡아먹는 것은 사실관계 설명이다. '사건 사실관계 시간순 정리' 카드 결과를 함께 가져가면 좋다. 대한법률구조공단(국번 없이 132)은 경제적 약자에게 무료 상담·소송 지원을 한다.",
    tags: ["법률", "상담", "준비", "질문", "체크리스트"],
    sources: [
      { name: "대한법률구조공단", url: "https://www.klac.or.kr" },
      { name: "ABA Formal Opinion 512 해설 (의뢰인과의 소통·비밀유지)", url: "https://www.americanbar.org/groups/business_law/resources/business-law-today/2024-october/aba-ethics-opinion-generative-ai-offers-useful-framework/" },
    ],
  },
  {
    id: "employment-contract-check",
    title: "근로계약서 필수 항목 점검",
    en: "Employment Contract Checklist (KR)",
    cat: "legal",
    type: "classic",
    summary: "근로계약서를 고용노동부 표준근로계약서 항목과 대조해 빠진 것, 법 기준에 못 미치는 것을 찾는다.",
    when: "입사·아르바이트 계약 전, 또는 사장님이 직원 계약서를 만들 때.",
    prompt: `<근로계약서>
{{근로계약서_내용}}
</근로계약서>

고용 형태: {{고용_형태_예_단시간_아르바이트}}
나의 입장: {{입장_예_근로자}}

고용노동부 표준근로계약서 항목을 기준으로 점검하세요.
1. 항목 대조표: 항목 | 계약서에 있음/없음 | 계약서 내용(인용) | 확인 의견
   항목: 계약 기간, 근무 장소, 업무 내용, 소정근로시간·휴게시간, 근무일·주휴일, 임금(구성·계산 방법·지급일·지급 방법), 연차유급휴가, 사회보험 적용, 근로계약서 교부.
2. 기준 미달 의심: 최저임금, 주휴수당, 연장·야간·휴일 수당, 휴게시간처럼 법 기준과 비교해야 하는 부분을 표시하세요. 금액·비율은 계산 과정을 보여 주고, 적용 연도의 최저임금 등 최신 수치는 [최신 기준 확인 필요]로 표시하세요.
3. 주의할 특약: 위약금·손해배상 예정, 수습 감액, 포괄임금, 퇴직 제한 같은 조항을 인용하고 왜 확인이 필요한지 적으세요.

조문 번호가 확실하지 않으면 지어내지 마세요. 마지막에 고용노동부 고객상담센터(1350) 확인을 권하세요.`,
    tip: "근로조건 서면 명시 의무는 근로기준법 제17조에 있다. 표준근로계약서는 참고 서식이라 그대로 쓰지 않아도 위법은 아니지만, 필수 항목이 빠지면 문제가 된다. 2025년 개정 서식을 기준으로 삼자.",
    tags: ["법률", "근로계약", "노동", "체크리스트", "아르바이트"],
    sources: [
      { name: "고용노동부: 2025 개정 표준근로계약서·표준취업규칙", url: "https://www.moel.go.kr/policy/policydata/view.do?bbs_seq=20250300356" },
      { name: "국가법령정보센터 (근로기준법)", url: "https://www.law.go.kr" },
    ],
  },
  {
    id: "lease-contract-check",
    title: "주택 임대차 계약 점검",
    en: "Residential Lease Checklist (KR)",
    cat: "legal",
    type: "classic",
    summary: "전·월세 계약서와 등기부 내용을 넣으면 법무부 표준계약서 기준으로 빠진 특약과 보증금 위험 신호를 짚어 준다.",
    when: "전세·월세 계약 직전, 가계약금 보내기 전. 전세 사기 예방 점검.",
    prompt: `<임대차_계약서>
{{계약서_내용}}
</임대차_계약서>

<등기부_요약>
{{등기부등본_갑구_을구_요약}}
</등기부_요약>

계약 종류: {{계약_종류_예_전세}} / 보증금: {{보증금}} / 매매 시세(아는 경우): {{시세_예_모름}}

법무부 주택임대차표준계약서(2023년 10월 개정) 항목을 기준으로 점검하세요.
1. 위험 신호: 등기부 소유자와 계약 상대방 일치 여부, 근저당·가압류·신탁 등기, 선순위 채권과 보증금 합계가 시세에 비해 높은지(계산 과정 표시), 대리 계약이면 위임장·인감증명 여부.
2. 표준계약서 대비 빠진 것: 확정일자·전입신고 관련 안내, 관리비 내역(월 10만 원 이상이면 항목별 금액), 수리 책임, 중도 해지, 미납 국세·지방세 확인, 보증금 반환 시기.
3. 넣으면 좋은 특약 문구 3~5개 제안 (예: 잔금일까지 담보 설정 금지, 위반 시 계약 해제 및 배액 반환).
4. 계약 전후 할 일 순서표: 계약 전 / 잔금일 / 입주 직후.

모르는 것은 추측하지 말고 [확인 필요]로 표시하세요. 마지막에 공인중개사·법률 전문가 확인을 권하세요.`,
    tip: "등기부등본은 계약 당일과 잔금일에 다시 떼어 보는 것이 기본이다. 전입신고와 확정일자는 잔금일에 바로 하자. 법무부 표준계약서 원본 게시용 PDF와 비교하라고 법무부가 안내한다.",
    tags: ["법률", "임대차", "전세", "부동산", "체크리스트"],
    sources: [
      { name: "법무부: 주택임대차 표준계약서 (2023.10.6. 개정)", url: "https://www.moj.go.kr/bbs/moj/118/575868/artclView.do" },
      { name: "국가법령정보센터 (주택임대차보호법)", url: "https://www.law.go.kr" },
    ],
  },
  {
    id: "demand-letter-draft",
    title: "내용증명 초안 쓰기",
    en: "Demand Letter Draft (KR)",
    cat: "legal",
    type: "classic",
    summary: "감정 없이 사실·요구·기한·불이행 시 조치를 담은 내용증명 초안을 만든다.",
    when: "보증금·대금·환불을 받지 못했을 때, 계약 해지를 통보할 때. 소송 전 마지막 요구.",
    prompt: `다음 내용으로 내용증명 초안을 쓰세요.

보내는 사람: {{발신인}}
받는 사람: {{수신인}}
관계와 경위: {{경위}}
요구 사항: {{요구_사항_예_보증금_반환}}
기한: {{기한_예_수령_후_14일_이내}}

형식:
- 제목: "○○ 요구의 건"
- 1. 당사자 관계 (계약일·계약 내용)
- 2. 사실관계 (날짜순, 확인 가능한 사실만)
- 3. 요구 사항 (금액·행위를 구체적으로)
- 4. 이행 기한과 방법 (계좌·연락처는 [ ]로 비워 둠)
- 5. 불이행 시 조치 (지급명령·소송·조정 신청 등 법적 절차를 검토하겠다는 정도로)
- 날짜, 발신인 서명란

규칙:
- 감정 표현, 욕설, 과장, 협박으로 읽힐 수 있는 표현(형사 고소를 빌미로 한 금전 요구 등)은 넣지 마세요.
- 확인되지 않은 사실은 쓰지 마세요.
- 법 조문은 확실한 것만 쓰고, 불확실하면 빼세요.
- 끝에 "발송 전 확인할 것" 체크리스트(사본 3부, 증거 보관, 받는 주소)를 붙이세요.`,
    tip: "내용증명은 '언제 어떤 내용을 보냈는지'를 우체국이 증명해 주는 것이지, 그 자체로 강제력이 있는 것은 아니다. 우체국 창구나 인터넷우체국에서 보낼 수 있고, 같은 문서 3부(수신인·우체국·발신인용)가 필요하다.",
    tags: ["법률", "내용증명", "통지", "분쟁", "글쓰기"],
    sources: [
      { name: "한국소비자원: 내용증명 작성·발송 안내", url: "https://www.kca.go.kr/odr/pg/ma/pgProofContents.do" },
      { name: "대한법률구조공단", url: "https://www.klac.or.kr" },
    ],
  },
  {
    id: "legal-opposing-view",
    title: "상대방 주장 미리 세워 보기",
    en: "Opposing Counsel Simulation",
    cat: "legal",
    type: "classic",
    summary: "AI를 상대방 변호인으로 세워 내 주장의 가장 강한 반론을 받고, 재반박과 보완할 증거를 정리한다.",
    when: "협상·조정·소송 서면을 내기 전에 내 논리의 약점을 미리 확인하고 싶을 때.",
    prompt: `당신은 이 분쟁에서 상대방({{상대방_예_임대인}})을 대리하는 노련한 변호인입니다.

<내_주장>
{{내_주장과_근거}}
</내_주장>

<사실관계>
{{사실관계}}
</사실관계>

1. 상대방이 내세울 가장 강한 반론 3~5개를 강한 순서로 쓰세요. 허수아비가 아니라 실제 법정에서 나올 만한 수준으로, 사실관계의 어떤 부분을 공략하는지 밝히세요.
2. 반론마다 내 쪽의 재반박과, 재반박을 뒷받침하려면 필요한 증거를 적으세요.
3. 반박하기 어려운 약점은 숨기지 말고 "인정하고 대응할 것"으로 분류하세요.
4. 마지막에 양쪽 입장을 공정하게 본 예상 쟁점 정리를 3줄로 쓰세요.

조문·판례를 지어내지 말고, 필요한 경우 [확인 필요]로 표시하세요.`,
    tip: "모의재판(moot court)에서 상대편 논리를 직접 세워 보는 훈련을 프롬프트로 옮겼다. Anthropic 법률 요약 가이드도 양측 주장을 치우치지 않게 다루라고 권한다. 'IRAC 법적 쟁점 분석' 다음에 쓰면 좋다.",
    tags: ["법률", "반론", "협상", "모의재판", "약점"],
    sources: [
      { name: "Moot court (모의재판)", url: "https://en.wikipedia.org/wiki/Moot_court" },
      { name: "Anthropic: Legal summarization 활용 가이드", url: "https://docs.anthropic.com/en/docs/about-claude/use-case-guides/legal-summarization" },
    ],
  },

  /* ───────────── AI 개발사 공식 가이드 (Anthropic · OpenAI · Google) ─────────────
   * 모델을 만든 회사가 자기 모델용으로 공개한 프롬프트 가이드와, 자사 제품(Gemini CLI 등)에 실제로 쓰는 지시를 카드로 옮겼다.
   * 분류는 하는 일에 따라 나누고, 태그 "개발사 공식" + 회사 이름으로 모아 볼 수 있게 했다.
   * 이미 있는 카드(PTCF, XML 태그, 명확한 지시, 프롬프트 개선, 인용 먼저, 탐색→계획→구현 등)와 겹치는 내용은 넣지 않았다. */
  {
    id: "anthropic-chain-prompts",
    title: "작업을 단계별 프롬프트로 이어 붙이기",
    en: "Prompt Chaining (Anthropic)",
    cat: "structure",
    type: "official",
    summary: "큰 작업을 조사 → 초안 → 검토 → 수정처럼 여러 프롬프트로 나누고, 앞 단계의 결과를 태그에 담아 다음 단계에 넘긴다.",
    when: "보고서·분석·긴 글처럼 한 번에 시키면 단계가 빠지거나 흐려지는 작업. 중간 결과를 확인하며 진행하고 싶을 때.",
    prompt: `이 작업을 {{단계_수_예_3}}단계로 나눠 진행합니다. 지금은 {{현재_단계_예_1단계_자료에서_핵심_사실_뽑기}}만 하세요.

<이전_단계_결과>
{{이전_단계_결과_없으면_비워_두기}}
</이전_단계_결과>

<자료>
{{자료}}
</자료>

규칙:
- 이번 단계의 일만 하고, 다음 단계 일은 미리 하지 마세요.
- 결과는 <결과> 태그 안에만 쓰세요. 다음 단계 프롬프트에 그대로 붙여 넣을 것입니다.
- 이전 단계 결과에서 틀리거나 빠진 것이 보이면 <이전_단계_문제> 태그에 따로 적으세요.`,
    tip: "Anthropic 가이드가 권하는 흐름: 단계마다 목표를 하나로 좁히고, 단계 사이는 XML 태그로 주고받는다. 마지막에 '검토' 단계를 하나 더 두면 자기 점검 사슬이 된다. 어느 단계가 약한지 바로 보여서 그 단계 프롬프트만 고치면 된다.",
    tags: ["개발사 공식", "Anthropic", "프롬프트 연결", "단계", "XML"],
    sources: [
      { name: "Anthropic: Chain complex prompts for stronger performance", url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/chain-prompts" },
    ],
  },
  {
    id: "anthropic-explain-why",
    title: "지시에 이유 붙이기",
    en: "Add Context to Instructions (Anthropic)",
    cat: "structure",
    type: "official",
    summary: "'하지 마'만 적지 말고 왜 그런지를 함께 알려 주면, AI가 그 목적에 맞게 비슷한 상황까지 스스로 판단한다.",
    when: "규칙을 줬는데 AI가 문자 그대로만 지키거나 엉뚱하게 지킬 때. 시스템 프롬프트나 반복해서 쓰는 지시를 만들 때.",
    prompt: `{{할_일}}

지켜 줄 것과 그 이유:
- {{지시_1_예_말줄임표를_쓰지_마세요}} — 이유: {{이유_1_예_이_글은_음성으로_읽히는데_말줄임표는_읽지_못합니다}}
- {{지시_2}} — 이유: {{이유_2}}

이 이유들을 기준으로, 위에 적지 않은 비슷한 경우도 같은 목적에 맞게 판단해 주세요.`,
    tip: "Anthropic의 Claude 4 가이드 예시: 'NEVER use ellipses'보다 '음성 엔진이 말줄임표를 읽지 못하니 쓰지 말라'가 더 잘 지켜지고, 다른 읽기 어려운 기호까지 알아서 피한다. 최신 모델일수록 지시를 글자 그대로 따르므로 목적을 알려 주는 게 중요하다.",
    tags: ["개발사 공식", "Anthropic", "지시", "맥락", "시스템 프롬프트"],
    sources: [
      { name: "Anthropic: Claude 4 prompt engineering best practices (Add context to improve performance)", url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/claude-4-best-practices" },
    ],
  },
  {
    id: "anthropic-no-test-gaming",
    title: "테스트 맞추기 말고 제대로 된 해법",
    en: "General Solution, Not Test-Gaming (Anthropic)",
    cat: "coding",
    type: "official",
    summary: "AI가 테스트만 통과하게 값을 박아 넣거나 꼼수를 쓰지 않고, 요구사항을 실제로 푸는 일반적인 코드를 쓰게 한다.",
    when: "'테스트 통과시켜 줘' 류의 코딩 요청. AI가 특정 입력만 처리하는 코드를 내놓았을 때.",
    prompt: `{{작업_설명}}

모든 올바른 입력에 대해 동작하는 품질 좋은 범용 해법을 작성하세요. 테스트를 통과시키려고 특정 값을 하드코딩하거나, 테스트에만 맞춘 예외 처리를 넣지 마세요.

- 테스트는 정답을 정의하는 것이 아니라 정답인지 확인하는 수단입니다. 문제의 요구사항을 이해하고 올바른 알고리즘을 구현하세요.
- 유지보수하기 좋은 원칙적인 구현을 하세요.
- 테스트가 잘못됐거나, 요구사항이 불가능하거나 불합리하다고 판단되면 우회하지 말고 그 이유를 알려 주세요.`,
    tip: "Anthropic 가이드의 '테스트 통과에만 집중하는 것 피하기' 문구를 옮겼다. 에이전트 코딩 도구(Claude Code 등)에 맡길 때 CLAUDE.md 같은 프로젝트 지침에 넣어 두면 매번 적지 않아도 된다.",
    tags: ["개발사 공식", "Anthropic", "코딩", "테스트", "에이전트"],
    sources: [
      { name: "Anthropic: Claude 4 prompt engineering best practices (Avoid focusing on passing tests)", url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/claude-4-best-practices" },
    ],
  },
  {
    id: "anthropic-frontend-all-out",
    title: "화면 디자인은 아끼지 말고 최대로",
    en: "Ambitious Frontend Request (Anthropic)",
    cat: "coding",
    type: "official",
    summary: "웹 화면을 만들 때 기본만 하지 말고 상호작용·디테일·완성도를 끝까지 끌어올리라고 분명히 요청한다.",
    when: "대시보드·랜딩 페이지·앱 화면 시안을 AI에게 만들게 할 때. 결과가 밋밋한 기본형으로 나올 때.",
    prompt: `{{만들_화면_예_매출_분석_대시보드}}를 만들어 주세요.

아끼지 말고 최선을 다해 주세요. 기본 기능을 넘어서 완성도 높은 결과물을 원합니다.
- 관련 있는 기능과 상호작용을 가능한 한 많이 넣으세요.
- 마우스 올림 효과, 전환 애니메이션, 미세한 상호작용 같은 세부 요소를 넣으세요.
- 디자인 원칙을 적용하세요: 위계, 대비, 균형, 움직임.
- 분위기: {{원하는_분위기_예_차분하고_전문적인}}`,
    tip: "Anthropic 가이드는 최신 모델이 지시를 정확히 따르는 만큼, 화려한 결과를 원하면 '아끼지 말고 최선을 다하라'처럼 명시적으로 북돋으라고 권한다. 원하는 정도가 '기본만'이면 오히려 그렇게 말해야 한다.",
    tags: ["개발사 공식", "Anthropic", "프론트엔드", "디자인", "웹"],
    sources: [
      { name: "Anthropic: Claude 4 prompt engineering best practices (Enhance visual and frontend code generation)", url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/claude-4-best-practices" },
    ],
  },
  {
    id: "anthropic-progress-notes",
    title: "작업 노트를 남기며 긴 작업하기",
    en: "Structured Note-Taking for Long Tasks (Anthropic)",
    cat: "planning",
    type: "official",
    summary: "긴 작업 중 AI가 진행 상황·결정·남은 일을 파일(노트)에 계속 적게 해서, 대화가 끊기거나 길어져도 이어서 할 수 있게 한다.",
    when: "여러 시간·여러 세션에 걸친 코딩·조사 작업. 대화가 길어져 앞 내용을 잊어버리는 문제가 생길 때.",
    prompt: `이 작업은 길어질 수 있으니, 진행하면서 {{노트_파일_예_NOTES.md}}에 작업 노트를 계속 갱신하세요.

노트 형식:
## 목표
## 지금까지 한 일 (날짜·결과)
## 내린 결정과 이유
## 남은 일 (우선순위 순)
## 막힌 점·확인할 것

규칙:
- 의미 있는 단계를 끝낼 때마다 노트를 고치세요.
- 새로 시작하거나 맥락이 끊기면 노트를 먼저 읽고 이어서 하세요.
- 노트에는 다시 알아내기 어려운 것만 적고, 코드나 파일을 보면 바로 알 수 있는 내용은 적지 마세요.

작업: {{작업_설명}}`,
    tip: "Anthropic이 '컨텍스트 엔지니어링'에서 소개한 구조화된 노트 작성 기법이다. 맥락 창 밖에 메모를 남기고 나중에 다시 읽는 방식으로, Claude Code의 할 일 목록이 같은 원리다. 딸깍사전의 CLAUDE.md·기록 페이지도 같은 역할을 한다.",
    tags: ["개발사 공식", "Anthropic", "에이전트", "메모", "긴 작업"],
    sources: [
      { name: "Anthropic Engineering: Effective context engineering for AI agents", url: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents" },
      { name: "Anthropic: Claude 4 prompt engineering best practices (multi-context window workflows)", url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/claude-4-best-practices" },
    ],
  },
  {
    id: "openai-agent-reminders",
    title: "에이전트 3대 지시: 끝까지 · 추측 금지 · 계획",
    en: "Agentic Reminders (OpenAI GPT-4.1 Guide)",
    cat: "coding",
    type: "official",
    summary: "도구를 쓰는 AI 에이전트에게 끝날 때까지 멈추지 말 것, 모르면 추측 말고 도구로 확인할 것, 행동 전에 계획하고 결과를 돌아볼 것을 지시한다.",
    when: "AI가 코드베이스·파일·웹을 직접 다루며 일할 때. 중간에 멈추고 되묻거나, 파일을 안 보고 짐작으로 답할 때.",
    prompt: `당신은 에이전트입니다. 사용자의 요청이 완전히 해결될 때까지 계속 진행한 뒤에만 차례를 넘기세요. 문제가 해결됐다고 확신할 때에만 끝내세요.

파일 내용이나 코드 구조처럼 요청과 관련된 것이 확실하지 않으면, 짐작하거나 지어내지 말고 도구로 파일을 열어 확인하세요.

함수·도구를 호출하기 전에는 충분히 계획하고, 호출한 뒤에는 결과를 깊이 돌아보세요. 도구 호출만 이어 가지 말고 생각을 함께 정리하세요.

작업: {{작업_설명}}`,
    tip: "OpenAI GPT-4.1 프롬프팅 가이드가 모든 에이전트 프롬프트에 넣으라고 권한 세 가지 지시(지속, 도구 사용, 계획)를 옮겼다. OpenAI는 이 세 줄로 내부 코딩 벤치마크 점수가 크게 올랐다고 밝혔다.",
    tags: ["개발사 공식", "OpenAI", "에이전트", "코딩", "시스템 프롬프트"],
    sources: [
      { name: "OpenAI Cookbook: GPT-4.1 Prompting Guide (Agentic Workflows)", url: "https://cookbook.openai.com/examples/gpt4-1_prompting_guide" },
    ],
  },
  {
    id: "openai-rubric-first",
    title: "채점 기준 먼저 만들고 답하기",
    en: "Self-Reflection Rubric (OpenAI GPT-5 Guide)",
    cat: "verify",
    type: "official",
    summary: "답을 만들기 전에 '훌륭한 결과'의 채점 기준 5~7개를 스스로 세우고, 모든 기준에서 최고점이 나올 때까지 다듬게 한다.",
    when: "앱·기획서·디자인처럼 정답이 하나가 아니고 품질이 중요한 결과물을 처음부터 만들 때.",
    prompt: `<self_reflection>
- 먼저 무엇이 세계 최고 수준의 결과물인지 확실히 이해할 때까지 충분히 생각하세요.
- 그 기준으로 채점표를 만드세요. 항목은 5~7개입니다. 채점표는 꼭 제대로 만들되, 사용자에게 보여 주지는 마세요.
- 채점표로 스스로 평가하며 결과물을 반복해서 다듬으세요. 모든 항목에서 최고점이 아니면 다시 시작하세요.
</self_reflection>

만들 것: {{만들_것}}
조건: {{조건}}`,
    tip: "OpenAI GPT-5 프롬프팅 가이드의 '처음부터 앱 만들기' 예시에 나온 자기 성찰 블록을 옮겼다. 채점표를 보고 싶으면 '채점표와 최종 점수도 마지막에 보여 줘'라고 바꾸면 된다. GPT-5.5 가이드는 최신 모델에서는 과정 지시를 줄이고 목표 중심으로 짧게 쓰는 편이 낫다고 하니, 결과가 과하게 길어지면 빼 보자.",
    tags: ["개발사 공식", "OpenAI", "자기 점검", "채점 기준", "품질"],
    sources: [
      { name: "OpenAI Cookbook: GPT-5 prompting guide (self-reflection)", url: "https://cookbook.openai.com/examples/gpt-5/gpt-5_prompting_guide" },
      { name: "OpenAI: GPT-5.5 prompting guide", url: "https://developers.openai.com/api/docs/guides/prompt-guidance" },
    ],
  },
  {
    id: "openai-context-budget",
    title: "탐색은 짧게, 충분하면 바로 실행",
    en: "Context Gathering Budget (OpenAI GPT-5 Guide)",
    cat: "coding",
    type: "official",
    summary: "AI가 자료 조사·파일 탐색을 끝없이 늘리지 않도록 탐색 범위·횟수와 '이 정도면 멈추고 실행' 기준을 정해 준다.",
    when: "에이전트가 같은 파일을 계속 뒤지거나 검색만 하다 시간이 지날 때. 빠른 처리가 정확도보다 중요할 때.",
    prompt: `<context_gathering>
목표: 필요한 맥락을 빠르게 모으고, 실행할 수 있게 되면 바로 실행하세요.
방법:
- 넓게 한 번 훑은 뒤, 관련 있는 곳만 좁혀 보세요.
- 같은 내용을 반복해서 찾지 마세요.
- 도구 호출은 최대 {{탐색_횟수_예_2}}번으로 제한합니다.
멈출 기준:
- 바꿔야 할 정확한 내용을 말할 수 있으면 멈추세요.
- 결과가 대부분 (약 70%) 같은 곳을 가리키면 멈추세요.
- 확실하지 않아도 일단 진행하되, 무엇을 가정했는지 끝에 적으세요.
</context_gathering>

작업: {{작업_설명}}`,
    tip: "OpenAI GPT-5 가이드의 '맥락 수집을 덜 적극적으로' 예시를 옮겼다. 반대로 철저함이 필요하면 탐색 횟수를 늘리고 '모든 관련 파일을 확인할 때까지 멈추지 말라'로 바꾸면 된다.",
    tags: ["개발사 공식", "OpenAI", "에이전트", "탐색", "속도"],
    sources: [
      { name: "OpenAI Cookbook: GPT-5 prompting guide (context gathering)", url: "https://cookbook.openai.com/examples/gpt-5/gpt-5_prompting_guide" },
    ],
  },
  {
    id: "openai-reasoning-simple",
    title: "추론 모델에는 짧고 분명하게",
    en: "Prompting Reasoning Models (OpenAI)",
    cat: "meta",
    type: "official",
    summary: "생각하는 모델(추론 모델)에는 '단계별로 생각해' 같은 과정 지시를 빼고, 목표·조건·완료 기준만 짧게 준다.",
    when: "GPT-5·o 시리즈, Claude·Gemini의 생각(Thinking) 모드처럼 스스로 추론하는 모델을 쓸 때. 길게 쓴 프롬프트가 오히려 결과를 흐릴 때.",
    prompt: `목표: {{최종_목표}}

조건:
- {{조건_1}}
- {{조건_2}}

완료 기준: {{무엇이_되면_끝인지}}

자료:
"""
{{자료_있으면}}
"""`,
    tip: "OpenAI 추론 모델 가이드의 핵심: 모델이 이미 속으로 단계별 추론을 하므로 '단계별로 생각하라'는 지시는 필요 없거나 방해가 된다. 지시는 짧고 직접적으로, 자료는 구분 기호로 나누고, 예시 없이(제로샷) 먼저 해 본 뒤 부족할 때만 예시를 더한다. 일반 모델에서는 '단계별로 생각하기' 카드가 여전히 유효하다.",
    tags: ["개발사 공식", "OpenAI", "추론 모델", "간결", "제로샷"],
    sources: [
      { name: "OpenAI: Reasoning best practices", url: "https://developers.openai.com/api/docs/guides/reasoning-best-practices" },
      { name: "OpenAI: GPT-5.5 prompting guide (outcome-first prompts)", url: "https://developers.openai.com/api/docs/guides/prompt-guidance" },
    ],
  },
  {
    id: "openai-developer-message",
    title: "개발자 메시지 기본 틀",
    en: "Developer Message Structure (OpenAI)",
    cat: "structure",
    type: "official",
    summary: "시스템(개발자) 프롬프트를 정체성 → 지시 → 예시 → 맥락 네 구역으로 나눠, 마크다운 제목과 XML 태그로 구분해 쓴다.",
    when: "챗봇·GPTs·Claude 프로젝트 지침처럼 계속 쓰일 시스템 프롬프트를 처음 만들 때.",
    prompt: `# 정체성
당신은 {{역할_예_쇼핑몰_고객_상담원}}입니다. 목적: {{목적}}. 말투: {{말투_예_친절하고_간결하게}}.

# 지시
* {{규칙_1}}
* {{규칙_2}}
* 모르는 내용은 지어내지 말고 담당자 연결을 안내하세요.

# 예시
<사용자_질문 id="예시-1">
{{예시_질문}}
</사용자_질문>
<모범_답변 id="예시-1">
{{예시_답변}}
</모범_답변>

# 맥락
<참고자료>
{{상품_정보_정책_등_참고자료}}
</참고자료>`,
    tip: "OpenAI 프롬프트 엔지니어링 가이드가 권하는 개발자 메시지 구성이다. 정체성과 지시는 앞에 두고 자주 바뀌지 않게, 바뀌는 참고자료는 맨 끝에 둔다. 이렇게 하면 앞부분이 캐시돼 비용과 속도에도 유리하다.",
    tags: ["개발사 공식", "OpenAI", "시스템 프롬프트", "구조", "XML"],
    sources: [
      { name: "OpenAI: Prompt engineering (Message formatting with Markdown and XML)", url: "https://developers.openai.com/api/docs/guides/prompt-engineering" },
    ],
  },
  {
    id: "gemini-context-then-constraints",
    title: "자료 먼저, 핵심 지시와 제약은 맨 끝에",
    en: "Gemini 3 Prompt Order (Google)",
    cat: "structure",
    type: "official",
    summary: "긴 자료를 먼저 넣고, 마지막 줄에 할 일과 '하지 말 것·형식·분량' 제약을 몰아 써서 모델이 제약을 놓치지 않게 한다.",
    when: "긴 문서·코드·영상 내용을 넣고 질문할 때. 분량·형식·금지 조건이 자꾸 무시될 때.",
    prompt: `<자료>
{{문서_코드_대본_등_긴_자료}}
</자료>

위 자료 전체를 바탕으로 다음 작업을 하세요: {{핵심_작업}}

제약:
- 하지 말 것: {{금지_사항_예_추측으로_빈칸_채우기}}
- 형식: {{형식_예_표_한_개}}
- 분량: {{분량_예_300자_이내}}`,
    tip: "Google Gemini 3 프롬프팅 가이드는 복잡한 요청에서 앞쪽에 둔 부정·형식·수량 제약이 무시될 수 있으니 핵심 요청과 제약을 마지막에 두라고 권한다. 긴 입력에서는 질문을 자료 뒤에 두라는 것도 같은 원리다. Anthropic 긴 문서 가이드(문서는 위, 질문은 아래)와도 일치한다.",
    tags: ["개발사 공식", "Google", "Gemini", "긴 문서", "제약"],
    sources: [
      { name: "Google Cloud: Gemini 3 prompting guide", url: "https://docs.cloud.google.com/vertex-ai/generative-ai/docs/start/gemini-3-prompting-guide" },
      { name: "Google AI for Developers: Prompt design strategies", url: "https://ai.google.dev/gemini-api/docs/prompting-strategies" },
    ],
  },
  {
    id: "google-instructions-over-constraints",
    title: "금지 대신 할 일로 말하기",
    en: "Instructions over Constraints (Google · Anthropic)",
    cat: "structure",
    type: "official",
    summary: "'~하지 마'를 늘어놓는 대신 '~해'로 원하는 결과를 직접 말한다. 금지는 꼭 필요한 것만 남긴다.",
    when: "금지 조건을 많이 적었는데도 결과가 엉뚱할 때. 프롬프트를 다듬을 때 점검용.",
    prompt: `아래 프롬프트에서 '하지 마', '금지', '~않게' 같은 부정형 지시를 찾아, 원하는 결과를 직접 말하는 긍정형 지시로 바꿔 주세요.

<프롬프트>
{{고칠_프롬프트}}
</프롬프트>

규칙:
- 표로 보여 주세요: 원래 지시 | 바꾼 지시 | 바꾼 이유
- 안전·법·개인정보처럼 꼭 금지로 남겨야 하는 것은 그대로 두고 '유지'라고 표시하세요.
- 마지막에 고친 프롬프트 전체를 다시 써 주세요.`,
    tip: "Google 프롬프트 엔지니어링 백서(Lee Boonstra, 2025)는 제약보다 지시를 쓰라고 권하고, Anthropic Claude 4 가이드도 '하지 말 것보다 할 것을 말하라'고 한다. 예: '마크다운 쓰지 마' → '부드럽게 이어지는 문단으로 써 줘'.",
    tags: ["개발사 공식", "Google", "Anthropic", "지시", "프롬프트 개선"],
    sources: [
      { name: "Google: Prompt Engineering 백서 (Lee Boonstra, 2025) — Use instructions over constraints", url: "https://services.google.com/fh/files/misc/promptengineeringwhitepaper.pdf" },
      { name: "Anthropic: Claude 4 prompt engineering best practices (Tell Claude what to do instead of what not to do)", url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/claude-4-best-practices" },
    ],
  },
  {
    id: "google-prompt-log",
    title: "프롬프트 실험 기록표",
    en: "Document Prompt Attempts (Google)",
    cat: "meta",
    type: "official",
    summary: "프롬프트를 고칠 때마다 이름·목표·모델·설정·프롬프트·결과·평가를 표로 남겨, 무엇이 효과 있었는지 비교하고 되돌릴 수 있게 한다.",
    when: "같은 작업의 프롬프트를 여러 번 고쳐 볼 때. 모델이 바뀌어 예전 프롬프트를 다시 점검해야 할 때.",
    prompt: `아래 프롬프트 시도들을 실험 기록표로 정리하고 비교해 주세요.

<시도_목록>
{{시도한_프롬프트와_결과들을_붙여_넣기}}
</시도_목록>

표 항목: 이름 | 목표 | 모델 | 설정(온도 등, 모르면 비움) | 프롬프트 요약 | 결과 요약 | 평가(좋음·보통·나쁨) | 메모

그다음:
1. 결과가 좋아진 시도와 나빠진 시도를 비교해, 어떤 변화가 효과를 냈는지 적으세요.
2. 다음에 시도해 볼 변경 2~3가지를 제안하세요.`,
    tip: "Google 프롬프트 엔지니어링 백서의 모범 사례 '여러 프롬프트 시도를 문서로 남겨라'를 카드로 옮겼다. 백서는 이름·목표·모델·온도·토큰 제한·Top-K·Top-P·프롬프트·출력을 적는 표를 제안한다. 딸깍사전의 '내 카드'에 잘 된 버전을 저장해 두면 함께 쓰기 좋다.",
    tags: ["개발사 공식", "Google", "실험", "기록", "프롬프트 개선"],
    sources: [
      { name: "Google: Prompt Engineering 백서 (Lee Boonstra, 2025) — Document the various prompt attempts", url: "https://services.google.com/fh/files/misc/promptengineeringwhitepaper.pdf" },
    ],
  },
  {
    id: "gemini-cli-conventions",
    title: "기존 코드 관례 지키며 수정하기",
    en: "Follow Project Conventions (Gemini CLI Core Mandates)",
    cat: "coding",
    type: "official",
    summary: "AI 코딩 도우미가 코드를 고치기 전에 주변 코드·설정을 먼저 읽고, 프로젝트의 기존 스타일·라이브러리·구조를 그대로 따르게 한다.",
    when: "이미 있는 프로젝트에 AI로 기능을 추가하거나 고칠 때. AI가 프로젝트에 없는 라이브러리를 쓰거나 스타일을 바꿔 놓을 때.",
    prompt: `이 프로젝트에서 다음 작업을 하세요: {{작업_설명}}

코드를 고치기 전에 지킬 것:
- 관례: 주변 코드, 테스트, 설정 파일을 먼저 읽고 기존 관례(이름 짓기, 형식, 구조, 패턴)를 철저히 따르세요.
- 라이브러리: 어떤 라이브러리나 프레임워크가 있다고 가정하지 마세요. 의존성 파일({{의존성_파일_예_package.json}})과 기존 사용처를 확인한 뒤에만 쓰세요.
- 스타일: 수정하는 코드는 주변 코드와 자연스럽게 어울려야 합니다.
- 주석: 꼭 필요한 곳에만, '무엇'보다 '왜'를 적으세요.
- 범위: 요청한 것만 하세요. 범위를 넘는 큰 변경은 먼저 물어보세요.`,
    tip: "Google이 공개한 오픈소스 코딩 에이전트 Gemini CLI의 시스템 프롬프트 'Core Mandates(핵심 원칙)'를 옮겼다. 회사가 자기 제품에 실제로 넣어 쓰는 지시다. Claude Code의 CLAUDE.md, Codex의 AGENTS.md 같은 프로젝트 지침 파일에 넣어 두면 좋다.",
    tags: ["개발사 공식", "Google", "Gemini", "코딩", "에이전트"],
    sources: [
      { name: "Google: Gemini CLI (오픈소스, packages/core 시스템 프롬프트)", url: "https://github.com/google-gemini/gemini-cli" },
    ],
  },

  /* ───────────── 코딩·개발 ───────────── */
  {
    id: "explore-plan-code",
    title: "탐색 → 계획 → 구현",
    en: "Explore, Plan, Code, Commit",
    cat: "coding",
    type: "official",
    summary: "코딩 에이전트에게 바로 코드부터 쓰게 하지 말고, 먼저 관련 코드를 읽고 계획을 세우게 한다.",
    when: "Claude Code, Cursor 등 코딩 에이전트로 기능을 추가하거나 버그를 고칠 때.",
    prompt: `과제: {{과제}}

아직 코드를 수정하지 마세요.
1. 탐색: 이 과제와 관련된 파일을 읽고, 현재 구조와 동작을 요약해 주세요.
2. 계획: 변경할 파일과 방법, 예상되는 위험, 테스트 방법을 단계별 계획으로 제시하세요.
   충분히 깊게 생각해서 계획을 세워 주세요.
3. 제가 계획을 승인하면 그때 구현하고, 구현 후 계획대로 되었는지 스스로 검증하세요.`,
    tags: ["코딩 에이전트", "Claude Code", "계획", "리팩터링"],
    sources: [{ name: "Anthropic: Claude Code Best Practices", url: "https://www.anthropic.com/engineering/claude-code-best-practices" }],
  },
  {
    id: "tdd-agent",
    title: "테스트 먼저 쓰게 하기",
    en: "Test-Driven Development with AI",
    cat: "coding",
    type: "official",
    summary: "기대 동작을 테스트로 먼저 고정한 뒤, 테스트를 통과할 때까지 구현을 반복시킨다.",
    when: "입출력이 명확한 기능, 버그 재발 방지.",
    prompt: `{{기능_설명}} 기능을 테스트 주도 개발(TDD)로 만들어 주세요.

1. 입력과 기대 출력 쌍을 바탕으로 테스트를 먼저 작성하세요. 아직 구현은 하지 마세요. (가짜 구현도 금지)
   예시 입력/출력: {{입출력_예시}}
2. 테스트를 실행해 실패하는 것을 확인하세요.
3. 테스트를 수정하지 말고, 모든 테스트가 통과할 때까지 구현을 고치세요.
4. 마지막에 엣지 케이스 테스트가 충분한지 검토하세요.`,
    tags: ["TDD", "테스트", "코딩 에이전트"],
    sources: [{ name: "Anthropic: Claude Code Best Practices", url: "https://www.anthropic.com/engineering/claude-code-best-practices" }],
  },
  {
    id: "code-review",
    title: "구글식 코드 리뷰",
    en: "What to look for in a code review",
    cat: "coding",
    type: "official",
    summary: "구글 엔지니어링 가이드의 리뷰 관점(설계·기능·복잡도·테스트·이름·주석·스타일·문서)으로 검토한다.",
    when: "PR 올리기 전 셀프 리뷰, 남의 코드 리뷰.",
    prompt: `당신은 시니어 소프트웨어 엔지니어입니다. 다음 코드를 리뷰해 주세요.

검토 관점(중요한 순서):
1. 설계: 이 변경이 시스템에 맞는 구조인가
2. 기능: 의도대로 동작하는가, 버그·엣지 케이스·동시성 문제는 없는가
3. 복잡도: 더 단순하게 만들 수 있는가, 지금 필요 없는 일반화는 없는가
4. 테스트: 적절한 테스트가 있는가
5. 이름·주석·스타일·문서

각 지적에는 [필수]/[권장]/[사소] 등급, 해당 줄, 수정 예시를 붙여 주세요.
잘된 점도 한두 개 알려 주세요.

맥락: {{변경_목적}}
코드:
{{코드}}`,
    tags: ["코드 리뷰", "PR", "품질", "구글"],
    sources: [{ name: "Google Engineering Practices: What to look for in a code review", url: "https://google.github.io/eng-practices/review/reviewer/looking-for.html" }],
  },
  {
    id: "scientific-debugging",
    title: "가설 기반 디버깅",
    en: "Scientific Debugging",
    cat: "coding",
    type: "classic",
    summary: "추측으로 코드를 고치지 말고, 관찰 → 가설 → 실험 → 결론 순서로 원인을 좁혀간다.",
    when: "원인을 모르는 버그, AI가 엉뚱한 수정을 반복할 때.",
    prompt: `버그를 과학적 디버깅 방식으로 분석해 주세요. 바로 코드를 고치지 마세요.

증상: {{증상}}
기대 동작: {{기대_동작}}
에러 메시지/로그:
{{로그}}
관련 코드:
{{코드}}

1. 관찰: 확실히 알 수 있는 사실만 정리
2. 가설: 가능한 원인을 가능성 높은 순으로 3개
3. 실험: 각 가설을 확인할 가장 간단한 방법(로그 추가, 입력 변경 등)
4. 가장 유력한 원인에 대한 최소 수정안과, 수정이 맞는지 확인할 방법`,
    tags: ["디버깅", "버그", "가설", "로그"],
    sources: [{ name: "Andreas Zeller, Why Programs Fail: A Guide to Systematic Debugging", url: "https://www.whyprogramsfail.com/" }],
  },

  /* ───────────── 이미지 생성 ───────────── */
  {
    id: "image-structure",
    title: "이미지 프롬프트 7요소",
    en: "Subject · Medium · Environment · Lighting · Color · Mood · Composition",
    cat: "image",
    type: "official",
    summary: "미드저니 공식 문서가 제시하는 요소(피사체·매체·환경·조명·색·분위기·구도)를 채워 원하는 그림에 가깝게.",
    when: "Midjourney, Stable Diffusion 등 키워드형 이미지 생성.",
    prompt: `{{피사체_무엇이_무엇을_하는지}}, {{매체_예_수채화_35mm_사진_3D렌더}}, {{환경_장소}}, {{조명_예_골든아워_역광}}, {{색감}}, {{분위기}}, {{구도_예_클로즈업_로우앵글}} --ar {{비율_예_16:9}}`,
    tip: "중요한 단어를 앞에 둔다. '없는 것'을 설명하기보다 원하는 것을 구체적으로 쓰고, 빼고 싶은 요소는 --no 파라미터로.",
    tags: ["Midjourney", "이미지", "디자인", "키워드"],
    sources: [{ name: "Midjourney Docs: Prompt Basics", url: "https://docs.midjourney.com/" }],
  },
  {
    id: "image-natural",
    title: "서술형 이미지 프롬프트",
    en: "Descriptive natural-language image prompt",
    cat: "image",
    type: "official",
    summary: "GPT 이미지·Gemini 등 대화형 이미지 모델은 키워드 나열보다 장면을 문장으로 자세히 묘사할 때 잘 그린다.",
    when: "ChatGPT·Gemini 이미지 생성, 글자가 들어간 포스터·썸네일.",
    prompt: `다음 이미지를 만들어 주세요.

용도: {{용도_예_유튜브_썸네일}}
장면: {{장면을_문장으로_자세히}}
스타일: {{스타일_예_플랫_일러스트}}
구도와 시점: {{구도}}
색감과 조명: {{색감_조명}}
이미지 안에 들어갈 글자: "{{문구}}" (철자 그대로, {{글자_위치}}에 배치)
비율: {{비율}}
피할 것: {{피할_요소}}`,
    tip: "결과를 받은 뒤 '배경만 더 어둡게'처럼 한 가지씩 수정 요청하는 편이 처음부터 다시 쓰는 것보다 낫다. 수정할 때는 '이미지 부분 수정' 카드를 쓰자.",
    tags: ["ChatGPT", "Gemini", "이미지", "썸네일", "포스터"],
    sources: [
      { name: "OpenAI: Image generation guide", url: "https://platform.openai.com/docs/guides/image-generation" },
      { name: "Google: Gemini image generation prompting", url: "https://ai.google.dev/gemini-api/docs/image-generation" },
    ],
  },
  {
    id: "image-edit",
    title: "이미지 부분 수정",
    en: "Targeted image editing",
    cat: "image",
    type: "official",
    summary: "올린 이미지에서 바꿀 것 하나만 지정하고, 나머지는 그대로 유지하라고 명시해 원본이 망가지지 않게 고친다.",
    when: "생성했거나 가진 이미지의 일부(배경, 색, 물체, 글자)만 바꾸고 싶을 때.",
    prompt: `첨부한 이미지를 수정해 주세요.

바꿀 것: {{바꿀_부분_예_배경을_해질녘_바닷가로}}
유지할 것: {{유지할_부분_예_인물의_얼굴_옷_자세}}, 전체 구도, 조명 방향, 화풍
그 밖의 부분은 원본과 똑같이 유지하고, 새로운 요소를 추가하지 마세요.`,
    tip: "한 번에 한 가지만 바꾸는 것이 원본을 지키는 핵심이다. 여러 곳을 고쳐야 하면 요청을 나눠서 차례로 한다.",
    tags: ["이미지", "편집", "ChatGPT", "Gemini"],
    sources: [
      { name: "Google: Gemini image generation — editing", url: "https://ai.google.dev/gemini-api/docs/image-generation" },
      { name: "OpenAI: Image generation guide — edit images", url: "https://platform.openai.com/docs/guides/image-generation" },
    ],
  },
];
