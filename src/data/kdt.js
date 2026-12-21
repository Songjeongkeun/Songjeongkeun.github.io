// KDT 수업 탭의 과목 8개. 수업 글 목록은 kdt-posts.json에 있습니다.
const enc = (p) => p.split("/").map(encodeURIComponent).join("/")
const kdt = (p) => `https://github.com/Songjeongkeun/KDT/tree/main/${enc(p)}`
const hw = (p) => `https://github.com/Songjeongkeun/KDT-HW/tree/main/${enc(p)}`

export const course = {
  academy: "코리아 AI 아카데미",
  name: "랭체인 AI 영상객체탐지분석 시즌2",
  round: "5회차",
  period: "2026.05 – 2026.12",
  repo: "https://github.com/Songjeongkeun/KDT",
  homework: "https://github.com/Songjeongkeun/KDT-HW",
  series: `https://velog.io/@j_keun/series/${encodeURIComponent("랭체인-AI-영상객체탐지분석-플랫폼-구축")}`,
}

// work: [이름, 한 일과 결과, 링크 글자, 주소]
export const subjects = [
  {
    id: "python", name: "Python·자료구조",
    summary: "Python 문법과 객체지향을 배우고, 자료구조와 정렬 알고리즘을 직접 구현했습니다.",
    code: [["Python 실습", kdt("1_PYTHON")]],
    work: [
      ["연결 리스트", "단일 연결 리스트와 양방향 연결 리스트의 삽입, 삭제, 탐색을 구현했습니다.", "코드", hw("LinkedList")],
      ["힙과 해시 테이블", "최대 힙과 최소 힙을 구현하고, 해시 충돌을 푸는 방법 네 가지를 정리했습니다.", "코드와 문서", hw("Heap")],
      ["정렬", "기본 정렬과 병합 정렬, 퀵 정렬을 구현했습니다.", "코드와 문서", hw("Sort")],
    ],
  },
  {
    id: "data", name: "데이터 분석·MySQL",
    summary: "NumPy와 Pandas로 데이터를 다루고, 웹 크롤링으로 모은 데이터와 공공 API 데이터를 분석했습니다.",
    code: [["데이터 분석 실습", kdt("2_DataAnalysis")], ["MySQL 실습", kdt("3_Database")]],
    work: [["크롤링 과제", "바나프레소 매장 정보와 멜론 TOP 100을 모아 파일로 저장했습니다.", "코드", hw("Crawling")]],
  },
  {
    id: "web", name: "웹 개발",
    summary: "HTML과 CSS부터 JavaScript, Node.js, React, FastAPI까지 화면과 서버를 만들었습니다.",
    code: [["HTML·CSS", kdt("4_HTML_CSS")], ["JavaScript", kdt("6_JavaScript")], ["Node.js", kdt("7_NODEJS")], ["React", kdt("8_React")], ["Next.js", kdt("9_NextJs.Js")]],
    work: [
      ["당산 한입지도", "HTML과 CSS로 만든 반응형 맛집 소개 사이트입니다.", "저장소", "https://github.com/Songjeongkeun/retaurant-recommendation"],
      ["WebRTC 스터디 룸", "WebRTC를 공부하며 만든 스터디 룸입니다.", "저장소", "https://github.com/Songjeongkeun/WebRTC-"],
    ],
  },
  {
    id: "ml", name: "머신러닝·딥러닝",
    summary: "scikit-learn으로 예측 모델을 만들고, PyTorch로 퍼셉트론부터 CNN, 전이 학습까지 구현했습니다.",
    code: [["머신러닝·딥러닝 노트북", kdt("10_MLDL")]],
    work: [["AlexNet 논문 리뷰", "논문을 읽고 모델 구조와 학습 방법을 정리했습니다.", "정리 문서", hw("AlexNet 논문 리뷰")]],
  },
  {
    id: "cv", name: "컴퓨터 비전",
    summary: "OpenCV로 영상을 처리하고, YOLO로 객체 탐지와 세그멘테이션을 학습했습니다.",
    code: [["컴퓨터 비전 노트북", kdt("11_CV")], ["OpenCV 예제", kdt("11_CV/2_OpenCV")]],
    work: [["이안류 CCTV 객체 탐지", "CCTV 이미지 62,035장으로 YOLO11n을 학습했습니다. 검증 이미지 31,012장에서 mAP50 0.546이 나왔습니다.", "코드와 결과", hw("이안류 CCTV 데이터")]],
  },
  {
    id: "nlp", name: "자연어 처리",
    summary: "토큰화와 RNN부터 트랜스포머, 사전학습 모델까지 배우고 한국어 데이터로 실험했습니다.",
    code: [["자연어 처리 노트북", kdt("12_NLP")]],
    work: [
      ["한국어 문서 질의응답", "KLUE-RoBERTa를 KorQuAD로 학습했습니다. 공개 검증 문제 5,774개 중 86.9%에서 정답과 똑같은 답을 찾았습니다. 공식 채점이 아니라 직접 계산한 값입니다.", "코드와 보고서", hw("Transformer/프로젝트")],
      ["다음 수면 단계 예측", "LSTM으로 30초 뒤의 수면 단계를 예측했습니다. 단계가 바뀌는 순간을 더 자주 학습시키자 그 순간의 정확도가 14.5%에서 31.2%로 올랐고, 전체 정확도는 90.9%에서 87.7%로 내려갔습니다.", "코드와 보고서", hw("LSTM/Sleep_pattern")],
      ["악성 댓글 분류", "TF-IDF와 KLUE-BERT를 비교했습니다. 공개 dev 데이터에서 Macro F1이 0.429에서 0.648로 올랐습니다.", "정리 글", "https://velog.io/@j_keun/" + encodeURIComponent("한국어-악성-댓글-분류-TF-IDF와-KLUE-BERT")],
    ],
  },
  {
    id: "rl", name: "멀티모달·강화학습",
    summary: "CLIP과 Grounding DINO 같은 멀티모달 모델을 써 보고, Q-Learning부터 PPO까지 강화학습을 구현했습니다.",
    code: [["멀티모달·강화학습 실습", kdt("13_멀티모달")]],
    work: [["Pingu Ball", "강화학습으로 게임 스테이지를 깨는 에이전트를 학습시킨 프로젝트입니다.", "프로젝트 보기", "/projects/pingu/"]],
  },
  {
    id: "agent", name: "AI 에이전트",
    summary: "LangGraph로 검색, 문서 질의응답, 회의록 에이전트를 만들고, 지식 그래프와 온톨로지를 배웠습니다.",
    code: [["AI 에이전트 실습", kdt("14_AGENT")]],
    work: [
      ["AI 회의록 시스템", "실시간 회의록 과제로 만든 프로젝트입니다.", "프로젝트 보기", "/projects/meeting/"],
    ],
  },
]
