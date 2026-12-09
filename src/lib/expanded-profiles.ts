import { controllingDetail } from "./detail-controlling";
import { selfCriticalDetail } from "./detail-self-critical";
import { balancedDetail } from "./detail-balanced";

export const expandedProfiles = {
  controlling: controllingDetail,
  "self-critical": selfCriticalDetail,
  balanced: balancedDetail,
} as const;

export type ExpandedProfileSlug = keyof typeof expandedProfiles;

export const journalExercises = {
  avoidant: [
    {
      title: "작은 행동으로 시작하기",
      action: "오늘 시작에 성공했다고 볼 수 있는 최소한의 행동을 적어보세요.",
    },
    {
      title: "걱정과 실제 결과 비교",
      action: "걱정되는 결과 한 가지를 적고, 행동 후 실제 결과와 비교해 보세요.",
    },
    {
      title: "미룬 일 다시 시작하기",
      action: "오늘 다시 이어서 할 수 있는 가장 작은 행동을 적어보세요.",
    },
  ],
  controlling: controllingDetail.exercises,
  "self-critical": selfCriticalDetail.exercises,
  balanced: balancedDetail.exercises,
  sufficient: [
    {
      "title": "충분한 기준 정하기",
      "action": "오늘 해야 할 일 하나를 선택하고, '이 정도면 충분하다'고 판단할 수 있는 구체적인 완료 기준을 적어보세요."
    },
    {
      "title": "완료 기준 함께 정하기",
      "action": "다른 사람과 함께하는 일 하나를 선택해, 서로 합의한 완료 기준이 있는지 확인해 보세요."
    },
    {
      "title": "마무리와 새 도전 구분",
      "action": "오늘 충분히 마무리한 일 한 가지와, 앞으로 더 도전해 보고 싶은 일 한 가지를 각각 적어보세요."
    }
  ],
} as const;
