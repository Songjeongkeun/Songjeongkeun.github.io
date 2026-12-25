// 화면에 나오는 글은 여기서 고칩니다.
export const contact = {
  email: "msks1103@gmail.com",
  github: "https://github.com/Songjeongkeun",
  velog: "https://velog.io/@j_keun",
}

const gh = (repo) => `https://github.com/Songjeongkeun/${repo}`

export const projects = [
  {
    id: "orbit",
    name: "Project Workflow Agent",
    summary: "기획부터 배포까지 에이전트 6개가 이어서 일하고, 사람은 승인 지점 4곳에서 결정하는 서비스입니다.",
    period: "2026.11 – 2026.12",
    team: "5명 (팀장)",
    role: "전체 흐름 제어, 백엔드·프런트엔드, 배포 에이전트, 에이전트 통합",
    tech: "FastAPI, LangGraph, React, SQLite",
    repo: gh("project-workflow-agent"),
    page: "/projects/orbit/",
  },
  {
    id: "pingu",
    name: "Pingu Ball",
    summary: "공을 이글루까지 보내는 게임을 만들고, 같은 게임을 강화학습 에이전트가 풀게 한 프로젝트입니다.",
    period: "2026.10 – 2026.11",
    team: "5명",
    role: "게임 엔진·스테이지 구현, 튜토리얼 1~5 강화학습 비교 실험",
    tech: "Python, Pygame, A2C / PPO",
    repo: gh("Pygame-Pingu-Ball-"),
    page: "/projects/pingu/",
  },
  {
    id: "malware",
    name: "너의 악성코드가 보여",
    summary: "Windows 실행 파일을 실행하지 않고 분석해, 악성 의심 여부와 유형을 알려주는 웹 서비스입니다.",
    period: "2026.09",
    team: "6명",
    role: "프로젝트 총괄, 데이터셋 구축, 백엔드 개발, 1·2차 모델을 서비스에 연결",
    tech: "React, FastAPI, XGBoost, MalConv2",
    repo: gh("midterm-project"),
    page: "/projects/malware/",
  },
  {
    id: "routa",
    name: "ROUTA",
    summary: "가고 싶은 장소와 식사 시간을 고르면, 실제로 갈 수 있는 서울 하루 코스를 세 가지로 추천하는 서비스입니다.",
    period: "2026.08",
    team: "5명",
    role: "음식점 선택·추천 결과·일정 편집·저장 화면, 추천 경로 계산",
    tech: "React, Node.js, Express, PostgreSQL",
    repo: gh("routa"),
    page: "/projects/routa/",
  },
  {
    id: "meeting",
    name: "AI 회의록 시스템",
    summary: "누가 말했는지 구분해 실시간 자막으로 보여주고, 회의가 끝나면 요약, 결정 사항, 할 일을 정리합니다.",
    period: "2026.12",
    team: "개인 프로젝트",
    role: "전체 구현",
    tech: "Python, Silero VAD, ECAPA, Whisper",
    repo: gh("realtime-meeting"),
    page: "/projects/meeting/",
  },
]

export const others = [
  ["FaceID", "얼굴 등록·전이학습·실시간 추론을 연결한 컴퓨터 비전 프로젝트", "OpenCV, PyTorch", gh("faceID")],
  ["WebRTC", "두 사용자가 영상과 음성을 주고받는 화상 통화", "Node.js, Socket.IO", gh("WebRTC-")],
  ["Server", "회원가입·로그인과 게시글 CRUD를 구현한 API 서버", "Express, MongoDB, JWT", gh("Server")],
  ["ShellApp", "기기를 등록하고 명령을 시리얼 데이터로 바꿔 보내는 Android 앱", "Kotlin, Android", gh("ShellApp")],
  ["X Project", "로그인·회원가입·게시글 화면과 API를 나눠 만든 웹 실습", "React, Express", gh("X_project-main")],
  ["당산 한입지도", "당산동 맛집과 카페를 목적별로 보여주는 반응형 사이트", "HTML, CSS", gh("retaurant-recommendation")],
  ["Algorithm-Solved", "백준과 프로그래머스 풀이를 모은 저장소", "Python, C++, SQL", gh("Algorithm-Solved")],
]

// 메인 화면. 희망 직무, 핵심 역량, 대표 프로젝트(크게 1개 + 2개), 기술 순서로 보여 준다.
// 대표 프로젝트의 그림은 src/pages/index.astro의 shots에서 고른다.
export const home = {
  job: "LLM·AI 에이전트 개발자",
  say: "LangGraph로 에이전트의 실행 흐름을 설계하고, FastAPI·React로 실제 서비스까지 연결합니다.",
  strengths: [
    ["LLM 에이전트 설계", "여러 에이전트가 이어서 일하고, 사람 승인에서 멈췄다 이어지는 흐름", ["LangGraph", "Python"]],
    ["AI 기능을 서비스로 연결", "모델과 LLM 결과를 API와 화면까지 연결해 실제로 쓰게 만들기", ["FastAPI", "React", "Gemini", "Claude API"]],
    ["음성·모델 실험과 검증", "방식을 바꿔 가며 같은 음성으로 재고, 결과를 숫자로 확인하기", ["Whisper", "Silero VAD", "XGBoost"]],
  ],
  main: {
    id: "orbit", alt: "Orbit 배포 승인 화면. 완료 조건 6개가 모두 통과했고 오른쪽에 배포 승인 버튼이 있다.",
    cap: "배포 승인 화면. 사람이 검사 결과와 커밋을 보고 배포할지 정합니다.",
    did: ["팀장으로 LangGraph 실행 흐름과 승인 지점 4곳 설계", "백엔드 API, React 화면, 배포 에이전트 구현", "팀원이 만든 에이전트 통합과 입출력 형식 정의"],
    issue: {
      title: "사람의 승인을 기다리는 동안 실행을 붙잡아 두지 않기",
      problem: "승인은 몇 분 뒤에도, 다음 날에도 올 수 있습니다. 실행을 켜 둔 채 기다리면 서버가 재시작될 때 진행 상황이 사라집니다.",
      fix: "단계마다 LangGraph 노드로 만들고, 승인 지점에 오면 상태를 DB에 저장한 뒤 그래프를 끝냅니다. 승인하면 저장한 단계부터 다시 실행합니다.",
      result: "서버를 껐다 켜도 멈춘 단계부터 이어집니다.",
    },
    nums: [["4개", "실제 서비스를 기획부터 배포까지 진행"], ["6개 · 4곳", "이어서 일하는 에이전트와 사람 승인 지점"]],
  },
  subs: [
    {
      id: "malware", alt: "단일 파일 분석 결과 화면. 유효한 PE 파일, 1차 분석 악성 확률 99.50%, 2차 분류 ransomware가 나란히 보인다.",
      did: ["논문 저자에게 받은 파일로 학습용 데이터셋 구축", "FastAPI 분석 API와 1·2차 모델 연결"],
      issue: {
        title: "모델을 불러오는 동안 서버가 멈추지 않게 하기",
        fix: "2차 모델은 처음 필요할 때 별도 스레드에서 한 번만 불러오고, XGBoost와 PyTorch가 CPU 스레드를 두고 서로 기다리지 않게 스레드 수를 고정했습니다.",
        result: "분석 중에도 서버가 응답하고, 2차 모델 파일이 없어도 서버는 켜집니다.",
      },
      nums: [["4가지", "정상, 악성 의심, 판정 충돌, 분류 불확실"], ["2,000개", "폴더 하나에서 한 번에 분석하는 파일 수"]],
    },
    {
      id: "meeting", alt: "실시간 회의 화면. 왼쪽에 회의 제목과 음성 파일이 있고, 오른쪽에 김민지와 박준호의 말이 시각과 함께 자막으로 나뉘어 보인다.",
      did: ["녹음부터 자막까지 끊기지 않는 실시간 처리", "목소리로 말한 사람 구분", "Claude API로 요약·결정 사항·할 일 정리"],
      issue: {
        title: "문장이 중간에 끊기지 않게 하기",
        fix: "5초마다 자르면 경계 12개 중 8개가 말하는 도중이었습니다. 0.5초 이상 쉬는 지점에서만 나누고, 15초가 넘는 말은 목소리일 확률이 가장 낮은 지점에서 자릅니다.",
        result: "61.7초 합성 음성으로 쟀을 때, 글자 오류율이 12.0%에서 0.0%로 줄었습니다.",
      },
      nums: [["0.6초", "말이 끝난 뒤 자막이 나올 때까지 평균"], ["62% → 0%", "잡음을 목소리로 잘못 판단한 비율"]],
    },
  ],
  rest: ["pingu", "routa"],
  core: ["Python", "LangGraph", "FastAPI", "React", "Claude API", "Gemini"],
  used: [
    ["AI 모델", "PyTorch, OpenCV, XGBoost, MalConv2, A2C / PPO, Whisper, Silero VAD"],
    ["서버·데이터", "Node.js, Express, PostgreSQL, SQLite, MongoDB, Docker"],
    ["화면", "Vite, HTML, CSS"],
  ],
}
