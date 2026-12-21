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
    team: "5명",
    role: "프런트엔드·백엔드 개발, 1·2차 모델을 서비스에 연결",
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

export const skills = [
  ["AI 모델·추론", "PyTorch, OpenCV, XGBoost, MalConv2, A2C / PPO, Whisper, Silero VAD, ECAPA"],
  ["에이전트·LLM", "LangGraph, Claude API, Gemini"],
  ["서버·데이터", "Python, FastAPI, Node.js, Express, PostgreSQL, SQLite, MongoDB"],
  ["화면", "React, Vite, HTML, CSS"],
]
