/* 딸깍사전 — 빈칸 기본 샘플 값
 *
 * 빈칸을 비워 둔 채 딸깍 복사해도 의미 있는 결과가 나오도록, 카드마다 실제로 쓸 만한 예시 값을 둔다.
 *   { 카드id: { "변수 원문": "샘플 값" } }
 * 채우는 순서 (DK.resolveValues): 사용자가 입력한 값 → 여기 샘플 → 변수 이름 속 `_예_` 값.
 * - 변수 이름에 `_예_`가 있으면 그 값이 이미 기본값이라 여기 적지 않아도 된다. 더 나은 값이 있으면 여기서 덮어쓴다.
 * - 한 카드 안의 샘플은 같은 상황을 다루도록 서로 맞춘다 (예: JSON 스키마와 자료).
 * - 이미지 프롬프트가 영어면 샘플도 영어로 쓴다.
 * - 실존 인물·상표 대신 가상의 이름을 쓴다.
 * 자가 점검이 확인한다: 없는 카드·변수에 대한 샘플 금지, 모든 빈칸에 기본값 존재.
 */
window.DDALKKAK_SAMPLES = {
  /* ── 추론·사고 ── */
  "zero-shot-cot": {
    "질문": "사과 12개를 3명이 똑같이 나눠 가진 뒤, 각자 1개씩 먹고 남은 사과를 모두 모아 2명에게 다시 똑같이 나누면 한 명당 몇 개인가요?",
  },
  "few-shot-cot": {
    "예시_질문": "카페에서 4,500원짜리 커피 2잔과 3,000원짜리 쿠키 1개를 사고 20,000원을 냈다. 거스름돈은?",
    "예시_풀이_과정": "커피 2잔은 4,500 × 2 = 9,000원. 쿠키를 더하면 9,000 + 3,000 = 12,000원. 거스름돈은 20,000 − 12,000 = 8,000원.",
    "예시_답": "8,000원",
    "질문": "택시 기본요금 4,800원에 1km마다 1,000원이 붙는다. 6km를 타고 10,000원을 냈다면 얼마를 더 내야 하나?",
  },
  "self-consistency": {
    "문제": "월 구독료가 9,900원인 서비스를 연간 결제하면 2개월이 무료입니다. 연간 결제는 월 결제보다 1년에 얼마나 저렴하고, 할인율은 몇 %인가요?",
  },
  "tree-of-thoughts": {
    "질문": "직원 10명인 회사가 주 4일 근무제를 도입하면 생산성이 오를까요, 떨어질까요?",
  },
  "step-back": {
    "질문": "겨울에 냉동실에서 꺼낸 생수병이 실온에 두면 겉면에 물방울이 맺히는 이유는 무엇인가요?",
  },
  "least-to-most": {
    "문제": "작은 온라인 쇼핑몰의 재구매율을 6개월 안에 20%에서 30%로 올리려면 무엇부터 해야 할까요?",
  },
  "plan-and-solve": {
    "문제": "가족 4명이 2박 3일 제주 여행을 100만 원 안에서 다녀오려 합니다. 항공·숙소·렌터카·식비를 어떻게 나누면 좋을까요?",
  },
  "deep-breath": {
    "문제": "원가 8,000원인 상품을 30% 이윤을 붙여 팔다가 20% 할인 행사를 하면, 개당 이익은 얼마이고 원가 대비 몇 %인가요?",
  },
  "ape-sure": {
    "질문": "전세 보증금 2억 원을 연 3.5% 예금에 넣으면 1년 이자는 세금(15.4%)을 떼고 얼마인가요?",
  },
  "rephrase-respond": {
    "질문": "보고서 쓸 때 요약을 앞에 둬야 해 뒤에 둬야 해?",
  },
  "analogical": {
    "문제": "동네 작은 서점이 대형 온라인 서점과 경쟁하며 단골손님을 늘리려면 어떻게 해야 할까요?",
  },
  "react": {
    "도구_목록": "웹 검색, 계산기, 달력",
    "과제": "올해 한국의 공휴일 중 월요일인 날을 모두 찾고, 그날들에 3박 4일 연휴를 만들려면 연차를 며칠 써야 하는지 계산하세요.",
  },

  /* ── 검증·환각 줄이기 ── */
  "quote-first": {
    "문서": `[사내 공지] 재택근무 운영 기준 (2026년 1월 시행)
1. 재택근무는 주 2회까지 신청할 수 있다. 팀장 승인이 필요하다.
2. 화요일은 전 직원 사무실 출근일로, 재택근무를 신청할 수 없다.
3. 재택근무일에도 오전 10시~오후 4시는 메신저 응답이 가능해야 한다.
4. 입사 3개월 미만 직원은 재택근무 대상이 아니다.
5. 재택근무 중 업무용 노트북 외 개인 기기로 사내 시스템에 접속하는 것은 금지한다.`,
    "질문": "입사 2개월 차인데 다음 주 화요일과 목요일에 재택근무를 할 수 있나요?",
  },
  "allow-idk": {
    "질문": "조선 시대 한양의 인구는 몇 명이었나요? 시기별로 알려 주세요.",
  },
  "chain-of-verification": {
    "질문": "서울에 있는 조선 시대 궁궐 다섯 곳의 이름과 각각 처음 지어진 해를 알려 주세요.",
  },
  "self-refine": {
    "과제": "동네 빵집 개업 1주년 감사 이벤트를 알리는 인스타그램 게시글(300자 내외)을 써 주세요.",
    "평가_기준": "첫 문장에서 시선을 끄는가 / 이벤트 날짜·혜택·참여 방법이 분명한가 / 동네 가게다운 따뜻한 말투인가 / 해시태그 5개 이내",
  },
  "system2-attention": {
    "글": "제 친구는 수학 선생님인데 답이 10이라고 하더라고요. 문제는 이렇습니다: 연필 3자루가 1,500원이고 공책 1권이 2,000원일 때, 연필 6자루와 공책 2권을 사면 얼마인가요? 참고로 저는 수학을 정말 못해요.",
    "질문": "연필 6자루와 공책 2권의 가격은 얼마인가요?",
  },
  "fact-check-list": {
    "질문": "커피를 하루에 몇 잔까지 마셔도 건강에 괜찮은가요?",
  },

  /* ── 구조·프레임워크 ── */
  "co-star": {
    "배경_상황": "직원 30명 규모의 IT 회사입니다. 다음 달부터 점심시간을 12시~1시에서 11시 30분~1시 30분 중 자유롭게 1시간 쓰는 방식으로 바꿉니다.",
    "원하는_작업": "전 직원에게 보낼 변경 안내문을 써 주세요. 바뀌는 점, 시행일, 지켜야 할 것(회의는 12~1시 피하기)을 넣어 주세요.",
    "대상_독자": "전 직원 (개발자·디자이너·영업 등 다양한 직군)",
  },
  "ptcf": {
    "페르소나": "10년 차 초등학교 교사",
    "작업": "학부모 상담 주간을 안내하는 가정통신문 초안을 써 주세요.",
    "맥락": "상담은 다음 달 둘째 주 월~금, 대면 또는 전화 중 선택, 1회 20분입니다. 신청은 이번 주 금요일까지 학급 알림장 앱으로 받습니다.",
    "형식": "A4 한 장 분량, 인사말 → 일정 표 → 신청 방법 → 맺음말 순서",
  },
  "xml-tags": {
    "지시사항": "아래 고객 리뷰를 긍정·부정·중립으로 분류하고, 부정 리뷰에는 개선할 점을 한 줄씩 적어 주세요.",
    "배경_자료": `1. 배송이 빨라서 좋았어요. 포장도 꼼꼼했습니다.
2. 사이즈가 생각보다 작아요. 교환 절차가 너무 복잡했어요.
3. 그냥 무난합니다.
4. 색이 사진과 많이 달라요. 실망입니다.`,
    "좋은_결과_예시": "2번 — 부정 — 개선: 상세 페이지에 실측 사이즈표 추가, 교환 신청을 앱에서 한 번에 가능하게",
  },
  "clear-instructions": {
    "1단계_지시": "아래 회의록에서 결정된 사항만 골라내세요.",
    "2단계_지시": "결정 사항마다 담당자와 마감일을 붙이세요. 없으면 '미정'으로 적으세요.",
    "3단계_지시": "팀 메신저에 올릴 공지문으로 정리하세요.",
    "포함할_내용": "다음 회의 날짜",
    "제외할_내용": "결정되지 않은 의견과 잡담",
    "입력_자료": `[주간 회의록] 참석: 김팀장, 이대리, 박사원
- 신제품 출시일은 3월 15일로 확정. 홍보물은 이대리가 3월 1일까지 준비.
- 가격은 29,000원 vs 32,000원 의견이 갈림. 다음 회의에서 다시 논의.
- 박사원이 경쟁사 가격 조사를 이번 주 금요일까지 공유하기로 함.
- 점심 메뉴 추천 이야기.
- 다음 회의: 2월 20일 오전 10시.`,
  },
  "persona": {
    "요청": "신규 고객 유입이 정체된 협업툴 서비스의 다음 분기 마케팅 전략을 세 가지만 제안하고, 각각 예상 비용과 성과 지표를 적어 주세요.",
  },
  "template-pattern": {
    "출력_템플릿": `■ 제품명: [제품명]
■ 한 줄 소개: [20자 이내 소개]
■ 핵심 장점: [장점 3가지, 쉼표로 구분]
■ 추천 대상: [누구에게 좋은지]
■ 가격: [가격]`,
    "자료": "새로 나온 무선 이어폰 '소리온 프로'. 노이즈 캔슬링이 강하고 배터리가 한 번 충전에 10시간 간다. 무게는 한쪽 4.5g으로 가볍다. 출퇴근 지하철에서 쓰는 직장인을 겨냥했다. 가격은 129,000원.",
  },
  "json-output": {
    "JSON_스키마": `{
  "name": "string (이름)",
  "company": "string (회사)",
  "title": "string (직함)",
  "phone": "string (전화번호)",
  "email": "string (이메일)",
  "meeting_date": "string (YYYY-MM-DD, 미팅 날짜)"
}`,
    "자료": "어제 미팅한 분은 그린테크 주식회사 김민지 과장님이에요. 연락처는 010-1234-5678이고 메일은 minji.kim@greentech.example 입니다. 다음 미팅은 3월 7일로 잡았어요.",
  },
  "flipped-interaction": {
    "목표": "다음 달부터 시작할 3개월 홈트레이닝 계획을 세우고 싶어요.",
  },
  "question-refinement": {
    "분야": "개인 재무",
    "질문": "돈을 어떻게 모아야 하나요?",
  },
  "cognitive-verifier": {
    "질문": "지금 다니는 회사를 그만두고 1년 동안 대학원에 가는 게 좋을까요?",
  },
  "prompt-improver": {
    "기존_프롬프트": "우리 회사 신제품 홍보 글 써줘. 재밌게.",
    "사용_목적": "회사 블로그와 인스타그램에 올릴 신제품(휴대용 무선 선풍기) 소개 글을 매번 같은 품질로 뽑기",
    // 이 카드의 {{변수}}는 빈칸이 아니라 "바꿔 쓸 부분은 {{변수}} 형태로 남겨라"는 지시 문구라 그대로 둔다
    "변수": "{{변수}}",
  },
  "emotion-prompt": {
    "요청": "내일 투자자 미팅에서 쓸 우리 서비스 소개 3분 발표 대본을 써 주세요. 서비스는 동네 소상공인을 위한 예약 관리 앱입니다.",
  },

  /* ── 학습·설명 ── */
  "ai-tutor": {
    "배우고_싶은_주제": "복리와 단리의 차이, 그리고 72의 법칙",
  },
  "feynman": {
    "개념": "블록체인",
  },
  "audience-persona": {
    "주제": "생성형 AI가 회사 업무에 미치는 영향",
  },
  "retrieval-quiz": {
    "학습_내용": `광합성은 식물이 빛 에너지를 이용해 이산화탄소와 물로 포도당을 만드는 과정이다. 엽록체에서 일어나며, 명반응과 암반응(캘빈 회로) 두 단계로 나뉜다.
명반응은 틸라코이드 막에서 빛을 흡수해 물을 분해하고 산소를 내놓으며 ATP와 NADPH를 만든다.
캘빈 회로는 스트로마에서 ATP와 NADPH를 써서 이산화탄소를 고정해 포도당을 합성한다.`,
    "문항_수": "5",
  },
  "en-grammar-explain": {
    "영어_글": "Yesterday I have went to the new cafe near my office. The coffee was very delicious but the price is too expensive for me. I think I will not go there often.",
  },
  "en-ielts-writing": {
    "문제": "Some people believe that working from home is better for both employees and companies. Others think it has more disadvantages. Discuss both views and give your own opinion.",
    "에세이": `Nowadays, many companies let their employees work from home. Some people think this is good, but others disagree. In this essay I will discuss both sides.

On the one hand, working from home saves time. Employees do not need to commute, so they can use that time for rest or family. Also companies can save money on office rent.

On the other hand, communication can be difficult. When people work alone, they may feel lonely and teamwork can become weaker. Some workers also find it hard to focus at home.

In conclusion, I believe working from home has more advantages if companies use good online tools. However, meeting in the office sometimes is still important.`,
  },
  "en-spaced-vocab": {
    "자료_또는_주제": "해외 출장 (공항·호텔·회의에서 쓰는 표현)",
  },

  /* ── 글쓰기·요약 ── */
  "chain-of-density": {
    "글자_수": "150",
    "원문": `우리 시는 내년 3월부터 65세 이상 시민에게 시내버스 요금을 무료로 하는 정책을 시행한다고 밝혔다. 대상은 약 12만 명으로, 교통카드에 경로 등록을 하면 자동으로 적용된다. 시는 이를 위해 연간 약 85억 원의 예산을 편성했다. 시 관계자는 "어르신들의 외출을 늘려 건강과 지역 상권에 도움이 될 것"이라고 말했다. 반면 일부 시의원은 버스 회사의 손실 보전 방안이 구체적이지 않고, 출퇴근 시간 혼잡이 심해질 수 있다고 우려했다. 시는 시행 6개월 뒤 이용 실태를 조사해 보완하겠다고 덧붙였다.`,
  },
  "bluf": {
    "독자": "바쁜 본부장 (기술 배경 없음)",
    "분량": "5문장 이내",
    "원문": "지난주 고객 문의가 평소보다 40% 늘었습니다. 원인을 보니 앱 업데이트 후 로그인 오류가 생긴 고객이 많았습니다. 개발팀이 목요일에 원인을 찾았고 금요일 오후에 수정 버전을 배포했습니다. 주말 사이 문의는 평소 수준으로 돌아왔습니다. 다만 같은 문제가 반복되지 않도록 업데이트 전 로그인 테스트를 의무화하자는 제안이 있으며, 이를 위해 QA 인력 1명 추가가 필요합니다.",
  },
  "plain-language": {
    "독자": "초등학교 5학년",
    "원문": "본 약관에 따라 회원은 서비스 이용 시 타인의 개인정보를 무단으로 수집·이용하여서는 아니 되며, 이를 위반할 경우 회사는 사전 통지 없이 서비스 이용을 제한할 수 있습니다.",
  },
  "translate-refine": {
    "목표_언어": "영어",
    "목표_독자": "한국 문화를 잘 모르는 해외 거래처 담당자",
    "원문": "그동안 물심양면으로 도와주셔서 감사합니다. 덕분에 이번 프로젝트를 무사히 마무리할 수 있었습니다. 앞으로도 좋은 인연 이어 가길 바랍니다.",
  },

  /* ── 기획·결정 ── */
  "pre-mortem": {
    "계획": "다음 달 15일에 회원 1만 명 대상으로 유료 멤버십(월 4,900원)을 출시한다. 첫 달 무료 체험을 주고, 앱 푸시와 이메일로 알린다. 목표는 3개월 안에 유료 전환 1,000명.",
  },
  "five-whys": {
    "문제_상황": "온라인 쇼핑몰의 이번 달 반품률이 평소 5%에서 12%로 올랐다.",
    "관련_사실": "반품 사유 1위는 '사이즈가 안 맞음'(60%). 이번 달 새로 들어온 의류 브랜드 2곳의 상품 반품이 특히 많다. 상세 페이지의 사이즈표는 브랜드가 준 자료를 그대로 올렸다.",
  },
  "first-principles": {
    "주제_또는_문제": "사무실 임대료가 매출의 25%를 차지한다. 꼭 이만큼 써야 할까?",
  },
  "six-hats": {
    "안건": "직원 20명 회사가 사내 카페를 없애고 그 공간을 회의실 2개로 바꿀지",
  },
  "devils-advocate": {
    "주장": "우리 동네 상권에서는 무인 아이스크림 가게를 열면 1년 안에 투자금을 회수할 수 있다.",
    "근거": "근처에 초등학교와 아파트 단지가 있다. 인건비가 들지 않는다. 비슷한 가게가 옆 동네에서 잘된다고 들었다.",
  },
  "alternative-approaches": {
    "목표": "매주 하는 판매 실적 보고서 작성 시간을 3시간에서 30분으로 줄이기",
    "내가_생각한_방법": "엑셀 매크로를 만들어 자동으로 표와 그래프를 만든다.",
    "제약_조건": "예산 없음, 개발자 없음, 회사 보안 때문에 외부 클라우드 서비스는 못 씀",
  },

  /* ── 법률·계약 ── */
  "legal-irac": {
    "사실관계": "세입자 A는 2년 전세 계약이 끝나 이사를 나갔다. 집주인 B는 새 세입자가 구해지지 않았다며 두 달째 보증금 2억 원을 돌려주지 않고 있다. A는 이사 전 임차권등기는 하지 않았고, 계약 만료 3개월 전에 문자로 재계약하지 않겠다고 알렸다.",
  },
  "legal-syllogism": {
    "사실관계": "동네 헬스장이 회원 가입 때 받은 전화번호를 회원 동의 없이 제휴한 건강식품 업체에 넘겼고, 그 업체가 회원들에게 광고 문자를 보냈다.",
  },
  "legal-cite-check": {
    "검증할_답변": "근로기준법 제60조에 따라 1년 미만 근로자는 1개월 개근 시 1일의 유급휴가가 발생하며, 사용자는 근로자가 청구한 시기에 휴가를 주어야 합니다. 또한 대법원 2023다12345 판결에 따르면 미사용 연차는 퇴직 시 반드시 3배로 보상해야 합니다.",
  },
  "contract-risk-review": {
    "계약서_전문": `[웹사이트 제작 용역 계약서]
제1조 (목적) 갑은 을에게 회사 홈페이지 제작을 맡기고, 을은 이를 완성한다.
제2조 (대금) 총 500만 원. 계약금 없이 최종 검수 완료 후 30일 이내 일시 지급한다.
제3조 (수정) 갑의 수정 요청은 횟수 제한 없이 반영한다.
제4조 (저작권) 결과물과 제작 과정의 모든 자료, 을이 기존에 보유한 디자인 소스의 저작권은 갑에게 귀속된다.
제5조 (지체상금) 납기를 하루 넘길 때마다 대금의 1%를 공제한다.
제6조 (해지) 갑은 언제든지 통보로 계약을 해지할 수 있으며, 이 경우 대금을 지급하지 않는다.`,
    "계약_목적": "중소기업 홈페이지(5페이지) 제작, 납기 2개월",
  },
  "contract-plain-summary": {
    "계약서_또는_약관": `제7조(자동 갱신) 회원이 이용 기간 만료 7일 전까지 해지 의사를 표시하지 않으면 동일 조건으로 1년간 자동 연장된다.
제9조(환불) 이용 개시 후 7일이 지나면 잔여 기간에 대한 환불은 하지 않는다. 단, 회사 귀책 사유가 있는 경우 그러하지 아니하다.
제12조(위약금) 약정 기간 중 해지 시 남은 기간 이용료의 30%를 위약금으로 청구한다.`,
  },
  "contract-version-compare": {
    "이전_버전": `제3조 대금은 월 300만 원으로 하며, 매월 말일에 지급한다.
제5조 계약 기간은 2026년 1월 1일부터 12월 31일까지로 한다.
제8조 어느 한쪽이 계약을 해지하려면 30일 전에 서면으로 통보한다.`,
    "수정_버전": `제3조 대금은 월 300만 원으로 하며, 검수 완료 후 다음 달 말일에 지급한다.
제5조 계약 기간은 2026년 1월 1일부터 12월 31일까지로 하고, 별도 통보가 없으면 1년씩 자동 연장한다.
제8조 갑은 7일 전 통보로, 을은 60일 전 서면 통보로 계약을 해지할 수 있다.`,
    "내_입장": "용역을 제공하는 을 (프리랜서 개발자)",
  },
  "legal-fact-timeline": {
    "대화_메일_메모_등_자료": `[문자 3/2] 집주인: 다음 달 계약 끝나면 보증금은 새 세입자 들어오면 줄게요.
[메모 3/15] 부동산에 집 내놓았다고 들음.
[카톡 4/1] 나: 오늘 계약 만료일입니다. 보증금 언제 돌려주시나요?
[카톡 4/1] 집주인: 이번 달 안에는 줄게요.
[메모 4/30] 보증금 못 받음. 이사는 4/5에 이미 함.
[문자 5/10] 집주인: 세입자가 안 구해져서 조금만 더 기다려 달라.`,
  },
  "lawyer-consult-prep": {
    "상황_설명": "작년 3월에 보증금 1억 원으로 2년 전세 계약을 했는데, 집주인이 집을 팔고 새 주인은 보증금을 줄 수 없다고 합니다. 계약은 내년 3월에 끝나고, 확정일자와 전입신고는 해 두었습니다.",
  },
  "employment-contract-check": {
    "근로계약서_내용": `근로계약서
1. 근무 장소: ○○카페 역삼점
2. 업무: 음료 제조 및 매장 관리
3. 근무 시간: 주 3일(월·수·금) 14:00~20:00, 휴게 시간은 바쁠 때 알아서
4. 임금: 시급 10,030원, 매월 10일 지급
5. 기타: 수습 기간 3개월은 시급의 80% 지급`,
  },
  "lease-contract-check": {
    "계약서_내용": `[주택임대차계약서 요약]
- 소재지: 서울시 ○○구 ○○동 다세대주택 302호
- 임대인: 박○○ / 임차인: 나
- 보증금 2억 3천만 원, 계약금 2천3백만 원, 잔금은 입주일에 지급
- 계약 기간: 입주일부터 2년
- 특약: 현 시설 상태 그대로 임대한다. 관리비는 월 15만 원(내역 별도 없음).`,
    "등기부등본_갑구_을구_요약": "갑구: 소유자 박○○ (3년 전 매매로 취득), 가압류 없음. 을구: 근저당권 채권최고액 1억 2천만 원 (○○은행, 2년 전 설정).",
    "보증금": "2억 3천만 원",
  },
  "demand-letter-draft": {
    "발신인": "홍길동 (서울시 ○○구 ○○로 12, 101호)",
    "수신인": "김○○ (서울시 ○○구 ○○로 34)",
    "경위": "발신인은 수신인 소유 주택에 보증금 1억 원으로 2년간 거주했고, 2026년 4월 1일 계약이 끝나 4월 5일 집을 비워 드렸습니다. 그러나 수신인은 새 세입자가 없다는 이유로 지금까지 보증금을 돌려주지 않고 있습니다.",
  },
  "legal-opposing-view": {
    "내_주장과_근거": "계약 만료 3개월 전에 문자로 재계약하지 않겠다고 알렸으니 보증금을 바로 돌려받아야 한다. 근거: 집주인이 '알겠다'고 답한 문자가 있다.",
    "사실관계": "2년 전세 계약, 보증금 2억 원. 계약 만료 3개월 전 문자로 갱신 거절 통지, 집주인 답장 있음. 만료 후 이사했으나 임차권등기는 하지 않았다. 집주인은 새 세입자가 구해지면 주겠다고 한다.",
  },

  /* ── AI 개발사 공식 가이드 ── */
  "anthropic-chain-prompts": {
    "이전_단계_결과_없으면_비워_두기": "(1단계라 이전 결과 없음)",
    "자료": `[고객 설문 응답 요약 · 120명]
- 가장 좋은 점: 배송 속도(45명), 포장 상태(30명), 가격(20명)
- 아쉬운 점: 앱 결제 오류(38명), 상품 설명 부족(25명), 고객센터 연결 지연(22명)
- 재구매 의향: 있음 72%, 모름 18%, 없음 10%
- 자유 의견: "결제하다가 두 번이나 튕겼어요", "사이즈 정보가 더 있었으면"`,
  },
  "anthropic-explain-why": {
    "할_일": "우리 회사 AI 전화 상담원이 읽을 응답 문구를 만들어 주세요. 주제: 택배 배송 지연 안내.",
    "지시_2": "답변은 세 문장 이내로 하세요.",
    "이유_2": "전화 통화에서는 긴 설명을 끝까지 듣기 어렵고, 고객이 중간에 끊는 경우가 많습니다.",
  },
  "anthropic-no-test-gaming": {
    "작업_설명": "주민등록번호 형식의 문자열(예: 900101-1234567)을 받아 생년월일(YYYY-MM-DD)과 성별을 돌려주는 함수 parseResidentId를 작성하세요. 1900년대·2000년대생을 모두 처리하고, 형식이 틀리면 오류를 내야 합니다. tests/parse.test.js의 테스트를 통과해야 합니다.",
  },
  "anthropic-progress-notes": {
    "작업_설명": "사내 위키 문서 200개를 새 문서 도구로 옮기면서, 깨진 링크와 오래된(2년 이상 수정 안 된) 문서를 찾아 목록으로 정리하기",
  },
  "openai-agent-reminders": {
    "작업_설명": "이 저장소에서 로그인 후 새로고침하면 로그아웃되는 버그를 찾아 고치고, 같은 문제가 다시 생기지 않게 테스트를 추가하세요.",
  },
  "openai-rubric-first": {
    "만들_것": "동네 요가원의 한 페이지짜리 소개 웹사이트 (HTML·CSS 파일 하나)",
    "조건": "수업 시간표, 강사 소개, 가격, 위치 지도 자리, 카카오톡 문의 버튼 포함. 모바일에서 잘 보일 것. 차분한 색감.",
  },
  "openai-context-budget": {
    "작업_설명": "프로젝트에서 날짜를 'YYYY.MM.DD' 형식으로 보여 주는 곳을 'YYYY-MM-DD'로 바꾸세요.",
  },
  "openai-reasoning-simple": {
    "최종_목표": "다음 분기 팀 업무 우선순위 상위 3개 정하기",
    "조건_1": "팀원은 4명, 각자 주 40시간 중 30시간만 프로젝트에 쓸 수 있다.",
    "조건_2": "고객 이탈을 줄이는 일을 매출 확대보다 우선한다.",
    "무엇이_되면_끝인지": "3개 항목 각각에 예상 소요 시간과 고른 이유가 한 줄씩 붙은 목록",
    "자료_있으면": `후보 업무:
A. 결제 오류 수정 (고객 불만 1위, 약 120시간)
B. 신규 요금제 출시 (매출 +10% 기대, 약 300시간)
C. 고객센터 챗봇 도입 (응답 지연 해소, 약 200시간)
D. 앱 디자인 개편 (약 400시간)
E. 해지 사유 설문 자동화 (약 40시간)`,
  },
  "openai-developer-message": {
    "목적": "주문·배송·교환·환불 문의에 정책에 맞게 답하고, 해결이 안 되면 상담원 연결을 안내한다.",
    "규칙_1": "답변은 3문장 이내로 하고, 필요한 경우에만 단계별 목록을 쓰세요.",
    "규칙_2": "주문번호가 필요한 문의는 먼저 주문번호를 물어보세요.",
    "예시_질문": "어제 주문한 티셔츠 사이즈를 바꾸고 싶어요.",
    "예시_답변": "사이즈 교환은 상품을 받은 날부터 7일 안에 가능합니다. 주문번호를 알려 주시면 교환 접수를 도와드릴게요.",
    "상품_정보_정책_등_참고자료": `- 배송: 평일 오후 2시 전 주문은 당일 출고, 보통 1~2일 소요
- 교환·반품: 수령 후 7일 이내, 착용·세탁한 상품은 불가
- 반품 배송비: 단순 변심 6,000원(왕복), 불량은 무료
- 환불: 반품 상품 확인 후 3영업일 안에 결제 수단으로 환불`,
  },
  "gemini-context-then-constraints": {
    "문서_코드_대본_등_긴_자료": `[분기 실적 보고서 요약]
매출: 1분기 12억 → 2분기 14억 (+16.7%)
영업이익: 1분기 1.2억 → 2분기 0.9억 (−25%)
원인: 광고비 2배 증가(0.8억 → 1.6억), 신규 고객 30% 증가, 객단가 8% 하락
채널별 매출: 자사몰 40% / 오픈마켓 45% / 오프라인 15%
고객 재구매율: 1분기 28% → 2분기 24%`,
    "핵심_작업": "2분기에 매출은 늘었는데 이익이 줄어든 이유를 경영진에게 설명하고, 3분기에 바로 할 수 있는 조치 2가지를 제안하세요.",
  },
  "google-instructions-over-constraints": {
    "고칠_프롬프트": "블로그 글을 써 줘. 너무 길게 쓰지 마. 어려운 말 쓰지 마. 마크다운 쓰지 마. 광고처럼 보이지 않게 해. 결론 없이 끝내지 마. 개인정보는 절대 넣지 마.",
  },
  "google-prompt-log": {
    "시도한_프롬프트와_결과들을_붙여_넣기": `[시도 1] 모델: Gemini / 프롬프트: "신제품 소개 글 써 줘" / 결과: 너무 일반적이고 길었음 (800자)
[시도 2] 모델: Gemini / 프롬프트: "20대 직장인 대상, 300자, 핵심 기능 3개만" / 결과: 길이는 맞았지만 말투가 딱딱함
[시도 3] 모델: Claude / 프롬프트: 시도 2 + "친구에게 추천하듯 가볍게" / 결과: 말투 좋음, 가격 정보 빠짐
[시도 4] 모델: Claude / 프롬프트: 시도 3 + "마지막 줄에 가격과 구매 링크 자리" / 결과: 가장 만족`,
  },
  "gemini-cli-conventions": {
    "작업_설명": "회원 목록 화면에 이름으로 검색하는 입력칸을 추가하세요. 입력할 때마다 목록이 바로 걸러져야 합니다.",
  },

  /* ── 코딩·개발 ── */
  "explore-plan-code": {
    "과제": "회원가입 때 이메일 인증 메일을 보내고, 인증하지 않은 회원은 로그인할 수 없게 하기",
  },
  "tdd-agent": {
    "기능_설명": "장바구니 총액 계산 함수. 상품별 가격 × 수량을 더하고, 5만 원 이상이면 배송비 무료, 아니면 배송비 3,000원을 더한다. 쿠폰 코드 'WELCOME10'이 있으면 상품 합계에서 10% 할인한다.",
    "입출력_예시": `- [{가격 20000, 수량 2}] → 43000 (40000 + 배송비 3000)
- [{가격 30000, 수량 2}] → 60000 (배송비 무료)
- [{가격 30000, 수량 2}], 쿠폰 WELCOME10 → 54000 (할인 후 54000, 배송비 무료)
- [] → 0`,
  },
  "code-review": {
    "변경_목적": "주문 목록 API에 페이지 나누기 기능 추가",
    "코드": `app.get("/orders", async (req, res) => {
  const page = req.query.page;
  const size = 20;
  const orders = await db.query(
    "SELECT * FROM orders WHERE user_id = " + req.user.id +
    " LIMIT " + size + " OFFSET " + (page * size)
  );
  res.json(orders);
});`,
  },
  "scientific-debugging": {
    "증상": "장바구니에 같은 상품을 두 번 담으면 수량이 2가 아니라 상품이 두 줄로 따로 표시된다. 새로고침하면 정상(수량 2)으로 보인다.",
    "기대_동작": "같은 상품을 다시 담으면 기존 줄의 수량이 1 늘어나야 한다.",
    "로그": "addToCart called {productId: \"42\"}\naddToCart called {productId: 42}\ncart state: [{id: \"42\", qty: 1}, {id: 42, qty: 1}]",
    "코드": `function addToCart(cart, productId) {
  const item = cart.find((x) => x.id === productId);
  if (item) item.qty += 1;
  else cart.push({ id: productId, qty: 1 });
  return [...cart];
}`,
  },

  /* ── 이미지 생성 ── */
  "image-structure": {
    "피사체_무엇이_무엇을_하는지": "an elderly baker pulling a tray of fresh croissants out of a stone oven",
    "매체_예_수채화_35mm_사진_3D렌더": "35mm film photograph",
    "환경_장소": "a small rustic bakery kitchen at dawn",
    "조명_예_골든아워_역광": "warm window light from the side, soft steam glowing",
    "색감": "warm amber and cream tones",
    "분위기": "cozy and peaceful",
    "구도_예_클로즈업_로우앵글": "medium shot, eye level, shallow depth of field",
  },
  "image-natural": {
    "장면을_문장으로_자세히": "놀란 표정의 20대 직장인이 노트북 화면을 가리키고 있고, 화면에서는 그래프가 위로 치솟고 있다. 책상 위에는 커피잔과 메모지가 흩어져 있다.",
    "구도": "인물은 왼쪽 1/3, 노트북은 오른쪽, 정면 눈높이",
    "색감_조명": "밝은 파란색과 노란색 대비, 깨끗한 스튜디오 조명",
    "문구": "AI로 업무 3배 빨라지는 법",
    "글자_위치": "오른쪽 위",
    "비율": "16:9",
    "피할_요소": "흐릿한 글자, 실제 브랜드 로고, 손가락 왜곡",
  },
  "drive-brand-board": {
    "브랜드_이름": "MOONBEAN",
  },
  "drive-collage-ad-poster": {
    "브랜드_이름": "FIZZLAB sparkling water",
  },
  "drive-fmcg-campaign-poster": {
    "보조_문구": "Four crispy layers. One perfect snap.",
  },
  "drive-flat-balcony-illustration": {
    "이름": "JIWOO",
  },
  "drive-football-trading-card": {
    "이름": "MINJUN",
    "나이": "24",
  },
  "drive-football-blister-toy": {
    "포장_이름": "STRIKER SERIES 01",
  },
  "drive-palm-showroom": {
    "브랜드_이름": "SUNNY DONUT",
  },
  "drive-brain-board-meeting-comic": {
    "이름": "Jiwoo",
  },
  "drive-name-wall-vector": {
    "이름": "JIWOO KIM",
  },
  "drive-sketchup-to-photo": {
    "공간": "a modern kitchen and dining room interior",
    "빛": "Bright natural noon sunlight filtering through semi-transparent window blinds",
    "공간_세부": "Wooden dining table centered with cantilever chrome metal chairs with cognac brown leather. Light oak wood herringbone floor with realistic subtle reflections. Detailed PBR textures for blue and white patterned tile backsplash, warm wooden cabinetry, and a pleated white paper pendant light fixture hanging above",
  },
  "drive-render-camera-look": {
    "카메라와_렌즈": "a Contax T2 compact film camera, Zeiss Sonnar 38mm f/2.8 lens, Fuji Superia 400 film",
    "빛과_색감": "Warm color with slightly green-leaning tones, soft cream highlights that roll off gently instead of clipping, lifted blacks, moderate contrast, fine natural film grain across the whole image, subtle lens flare near bright light and gentle softness toward the corners of the frame",
    "분위기": "Candid, tactile and lived-in, the look of a real 90s compact film photograph",
    "피할_것": "No heavy vintage filter, no HDR look, no digital over-sharpening, no plastic or CGI finish, no excessive grain, no sepia",
  },
  "drive-video-camera-moves": {
    "카메라_움직임": "Slow cinematic dolly-in camera move with natural parallax, smooth motion.",
    "카메라_설정": "Cinematic shot on ARRI ALEXA 35, with 14mm lens at 1/22. Natural color and realistic depth of field.",
  },
  "cert-study-plan": {
    "출제_범위": "필기 5과목 객관식 4지선다, 과목당 20문항: 건축계획, 건축시공, 건축구조, 건축설비, 건축관계법규. 과목당 40점 이상, 전 과목 평균 60점 이상이면 합격.",
  },
  "cert-blueprint-priority": {
    "출제기준": "필기 5과목, 과목당 20문항: 소프트웨어 설계(요구사항 확인, 화면 설계, 애플리케이션 설계, 인터페이스 설계) / 소프트웨어 개발(데이터 입출력 구현, 통합 구현, 제품 소프트웨어 패키징, 애플리케이션 테스트 관리, 인터페이스 구현) / 데이터베이스 구축(SQL 응용, SQL 활용, 논리 데이터베이스 설계, 물리 데이터베이스 설계, 데이터 전환) / 프로그래밍 언어 활용(서버 프로그램 구현, 프로그래밍 언어 활용, 응용 SW 기초 기술 활용) / 정보시스템 구축관리(소프트웨어 개발 방법론 활용, IT 프로젝트 정보시스템 구축관리, 소프트웨어 개발 보안 구축, 시스템 보안 구축)",
    "내_점수": "최근 기출 3회 평균 — 소프트웨어 설계 70점, 소프트웨어 개발 55점, 데이터베이스 구축 65점, 프로그래밍 언어 활용 40점, 정보시스템 구축관리 45점",
  },
  "cert-error-note": {
    "문제": "데이터베이스 정규화에서 이행적 함수 종속을 제거하는 단계는? ① 제1정규형 ② 제2정규형 ③ 제3정규형 ④ BCNF",
    "내_답": "④ BCNF",
    "정답": "③ 제3정규형",
  },
  "cert-interleaved-drill": {
    "문제_유형": "단순보의 지점 반력, 단순보의 최대 휨모멘트, 직사각형 단면의 단면2차모멘트, 기둥의 오일러 좌굴하중, 단면계수와 휨응력",
  },
  "cert-written-answer-grading": {
    "문제": "콘크리트 공사에서 블리딩(Bleeding) 현상을 설명하고, 이로 인해 생기는 문제점 2가지를 쓰시오.",
    "내_답안": "콘크리트를 부은 뒤 물이 위로 올라오는 현상이다. 강도가 떨어진다.",
  },
  "cert-mock-exam": {
    "시험_형식": "1차 2과목(부동산학개론, 민법 및 민사특별법 중 부동산 중개 관련 규정), 객관식 5지선다, 과목당 40문항·100점 만점. 과목당 40점 이상, 평균 60점 이상이면 합격.",
  },
  "drive-editorial-model-test": {
    "모델": "20대 중반의 젊은 동아시아 여성 모델",
    "얼굴과_이목구비": "얼굴은 길고 슬림한 타원형으로 이마에서 턱까지 세로 비율이 길며, 턱선은 가늘고 부드럽게 좁아진다. 볼살은 적고 광대와 얼굴 골격이 과장되지 않게 은은하게 드러난다. 눈은 크지 않고 가로로 길게 이어지는 좁은 아몬드형, 쌍꺼풀 선은 매우 낮고 희미해 거의 무쌍에 가까우며, 짙은 다크브라운 눈동자와 힘을 뺀 차분한 시선을 표현한다. 눈썹은 짙은 브라운의 자연스러운 직선형으로 지나치게 정돈하지 않는다. 코는 길고 슬림하며 콧대가 곧게 내려오고, 코끝과 콧방울은 작고 섬세하다. 입술은 자연스러운 로지 핑크 컬러로 아랫입술이 조금 더 도톰하며, 입꼬리에 힘을 주지 않은 담담하고 중성적인 표정.",
    "피부톤": "피부는 밝고 깨끗한 뉴트럴 아이보리 베이지를 기본으로 하되 창백하거나 회색빛으로 표현하지 않는다. 볼 중앙과 광대, 코끝, 귀 주변에 은은한 피치 핑크 혈색이 자연스럽게 올라오며, 자연광을 받은 피부에는 미세한 따뜻한 반사광과 투명한 윤기가 느껴진다. 옐로우 캐스트와 과도한 붉은기는 억제하고 뉴트럴하면서도 생기 있는 피부색을 유지한다.",
    "헤어": "머리카락은 윤기 있는 내추럴 블랙에 가까운 다크 브라운. 가운데 가르마의 길고 곧은 스트레이트 헤어를 귀 뒤로 자연스럽게 넘긴다.",
  },
  "drive-render-sky-weather": {
    "하늘과_날씨": "Create a post-rain sky dominated by slate-gray storm clouds, layered in soft charcoal masses with silver-gray openings. A luminous white cloud bank breaks through near the horizon, its edges glowing. A vivid rainbow arcs diagonally across the cloudscape with softly blended red, orange, yellow, green, blue and violet bands fading into mist. Cool diffused skylight filters through the clouds in shafts, while late-afternoon sun adds muted peach-gold highlights. Balance cool cloud shadows with radiant breaks and haze. Keep illumination natural and cinematic, freshly washed after a storm, with a soft glow, subdued contrast and no harsh midday brightness. The mood is expansive, serene and dramatic.",
  },
  "drive-popup-menu-video": {
    "메뉴": "Margherita — $7 (a tiny pizza rising with bubbling mozzarella, fresh basil leaves settling gently on top)\nPepperoni — $8 (a miniature pizza rising as glossy pepperoni cups curl and release tiny pools of oil)\nTruffle Mushroom — $9 (a small pizza rising as shaved truffle drifts down over melted fontina and roasted mushrooms)\nProsciutto Arugula — $9 (a tiny pizza rising as delicate prosciutto folds settle on top, fresh arugula leaves scattering softly with a drizzle of olive oil)",
  },
  "drive-model-material-mood": {
    "재료와_마감": "warm ivory travertine with subtle natural variation, brushed aged-bronze fixtures and soft limewashed walls",
    "빛": "filtered late-morning sunlight through the courtyard tree, creating delicate leaf shadows across the tub and floor",
    "소품과_디테일": "Use clear pale-aqua bathwater, sheer linen curtains and layered ferns around the courtyard rock",
  },
  "drive-video-emotion-acting": {
    "감정_연기": "The nose wrinkles hard and pulls the upper lip upward, the eyes squint nearly shut, the chin draws in, and the head recoils and turns away. The revolted expression holds.",
  },
  "drive-penthouse-interior": {
    "재료와_가구": "Honed travertine feature wall, pale stone flooring, curved bouclé sofa",
  },
  "drive-render-genuine-camera": {
    "카메라": "Canon EOS R6 Mark II",
    "렌즈와_설정": "RF 15-35mm f/2.8 lens at 15mm, f/8",
    "사진_표현": "Keep all verticals straight with no wide-angle stretching at the edges, natural proportions, balanced window and interior light with open but detailed shadows, soft highlight roll-off, warm neutral color and realistic depth that makes the space feel real, not exaggerated. Clean, tactile and naturally exposed.",
  },
  "drive-reference-mix-site": {
    "레퍼런스_A_주소": "https://www.apple.com/airpods-pro/",
    "레퍼런스_B_주소": "https://www.awwwards.com/",
    "레퍼런스_C_주소": "https://www.aesop.com/",
  },
  "drive-aerial-model-to-photo": {
    "장소": "Seoul's Jamsil area (sports complex, Tancheon confluence, Han River, high-rise tower)",
    "배경_산": "Korean mountain ridges",
    "강": "the Han River and Tancheon stream",
  },
  "drive-render-to-street-photo": {
    "건물_설명": "A 10-story mixed-use residential building on a 2-story commercial podium. Upper floors: white panel facade with bold matte-black frame bands and dark gray tinted glass windows. 2nd floor: continuous glass curtain wall with a terrace and glass/metal railing on the east end. Ground floor: retail storefronts with gray stone-clad columns, clear glazing, warm interior lighting.",
    "지역": "Suwan district, Gwangju, South Korea",
    "주변_환경": "- Foreground: wide 8-10 lane Korean boulevard, white lane markings, planted median with grass and low shrubs.\n- Sidewalk: gray pavers, street trees, Korean street lamps, bollards, a bus stop.\n- Right side and behind the building: dense forested hill with mixed pine and deciduous trees (NOT a grass mound).\n- Far left: a 3-4 story glass-and-silver-panel electronics store, and beyond it an 8-9 story commercial building with Korean signboards (see Image 3).\n- A few Korean cars and small-scale pedestrians.",
  },
};
