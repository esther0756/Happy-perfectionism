export const profiles = [
  {
    slug: "avoidant",
    name: "회피형",
    subtitle: "시작 앞에서 망설이는 마음",
    color: "teal",
    symbol: "seed",
    quote: "잠깐만, 아직 시작하기 어려워.",
    description:
      "일을 잘 해내고 싶은 마음이 크지만, 기대한 만큼 해내지 못할 가능성 때문에 시작을 망설이는 경향이 있습니다. 준비를 오래 할수록 실제 행동이 늦어질 수 있습니다.",
    strength:
      "일을 시작하기 전에 예상되는 문제를 살피고 대비하며, 결과를 신중하게 검토하는 데 강점을 보일 수 있습니다.",
    difficulty:
      "완벽한 준비를 기다리다가 시작을 미루거나, 계획이 어긋났을 때 남은 일까지 포기하고 싶어질 수 있습니다.",
    question: "최근 시작을 미룬 일에서, 가장 걱정했던 것은 무엇이었나요?",
    action: "완성 대신 5분만 시작하기",
    actionDetail:
      "과제 파일을 열고 제목 한 줄만 써보세요. 5분이 지나면 멈춰도 괜찮아요.",
    reframe: "완벽한 준비가 없어도, 작은 시작은 할 수 있어요.",
  },
  {
    slug: "controlling",
    name: "감독형",
    subtitle: "높은 기준을 함께 나누고 싶은 마음",
    color: "peach",
    symbol: "sun",
    quote: "다들 나만큼만 하면 소원이 없겠네!",
    description:
      "자신에게 높은 기준을 적용하고 다른 사람에게도 비슷한 수준의 노력과 결과를 기대하는 경향이 있습니다. 자신의 기준과 타인의 기준이 다를 때 어려움을 겪을 수 있습니다.",
    strength:
      "높은 목표를 세우고 책임감 있게 실행하며, 문제를 발견하고 개선하는 데 강점을 보일 수 있습니다.",
    difficulty:
      "서로 다른 기준을 조율하기 어렵거나, 모든 과정을 관리하려다 책임을 혼자 떠안을 수 있습니다.",
    question:
      "최근 다른 사람에게 바랐던 기준은 서로 이야기하고 정한 것이었나요?",
    action: "한 가지 일을 함께 나누기",
    actionDetail:
      "혼자 하고 있는 일 하나를 골라보세요. 필요한 결과와 기한을 이야기하고, 방법은 상대에게 맡겨보세요.",
    reframe: "서로 다른 방식으로도 같은 목표에 다가갈 수 있어요.",
  },
  {
    slug: "self-critical",
    name: "자책형",
    subtitle: "인정받고 싶은 마음",
    color: "lavender",
    symbol: "moon",
    quote: "잘하고 싶지만, 나를 믿을 수 없어.",
    description:
      "다른 사람의 평가와 기대를 중요하게 여기며, 기대한 결과를 얻지 못했을 때 스스로를 탓하는 경향이 있습니다. 성취보다 부족한 부분에 먼저 주목할 수 있습니다.",
    strength:
      "다른 사람의 반응을 세심하게 살피고 자신의 행동을 돌아보며, 맡은 일에 책임감을 보일 수 있습니다.",
    difficulty:
      "타인과 비교하거나 한 번의 실수를 자신의 능력 전체에 대한 평가로 연결할 수 있습니다.",
    question: "친한 친구가 같은 실수를 했다면, 어떤 말을 해주고 싶나요?",
    action: "나에게도 다정한 한 문장",
    actionDetail:
      "오늘 아쉬웠던 일과 그때 내가 기울인 노력을 각각 적어보세요. 친구에게 해줄 말을 나에게 건네보세요.",
    reframe: "한 번의 결과가 나의 모든 것을 설명하지는 않아요.",
  },
  {
    slug: "balanced",
    name: "안정형",
    subtitle: "과정에서 기쁨을 발견하는 마음",
    color: "butter",
    symbol: "bloom",
    quote: "즐기고 있어.",
    description:
      "높은 기준을 유지하면서도 과정에서 배우고 성장하는 경험을 중요하게 생각합니다. 실수를 인정하고 상황에 맞게 목표를 조정하는 경향이 있습니다.",
    strength:
      "목표를 향해 꾸준히 도전하면서도 실패에서 개선할 점을 찾고, 자신의 상태와 우선순위를 유연하게 조절할 수 있습니다.",
    difficulty:
      "익숙하지 않은 상황이나 여러 책임이 겹칠 때는 균형이 흔들릴 수 있습니다. 현재의 상태를 점검하고 필요할 때 기준을 조정하는 과정이 중요합니다.",
    question: "결과와 관계없이, 최근 과정에서 즐거웠던 순간은 언제였나요?",
    action: "오늘의 작은 성장 발견하기",
    actionDetail:
      "어제보다 조금 편해진 일, 새로 배운 점, 도움을 주고받은 순간 중 하나를 적어보세요.",
    reframe: "성장에는 도전하는 날도, 쉬어가는 날도 필요해요.",
  },
  {
    slug: "sufficient",
    name: "충분형",
    color: "sage",
    symbol: "leaf",
    subtitle: "", quote: "", description: "", strength: "", difficulty: "",
    question: "", action: "", actionDetail: "", reframe: "",
  },
] as const;

export type ProfileSlug = (typeof profiles)[number]["slug"];
export const values = [
  "성장",
  "건강",
  "관계",
  "자율성",
  "안정",
  "도전",
  "배움",
  "창의성",
  "즐거움",
  "기여",
  "균형",
  "성실함",
];
