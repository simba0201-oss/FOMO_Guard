const YES_VALUES = new Set(["yes", "true", true]);

export const EMOTION_GROUPS = {
  buyBefore: {
    label: "매수 전 감정",
    emotions: ["기대", "설렘", "조급함", "포모", "소외감", "복수심", "확신", "불안", "망설임"],
  },
  holding: {
    label: "보유 중 감정",
    emotions: ["희열", "욕심", "불안", "공포", "답답함", "의심", "집착", "안도"],
  },
  sellBefore: {
    label: "매도 전 감정",
    emotions: ["공포", "후회 회피", "수익 반납 공포", "해방 욕구", "패닉", "체념", "기준 확신", "비중 부담"],
  },
  sellAfter: {
    label: "매도 후 감정",
    emotions: ["안도", "후회", "허탈", "억울함", "분노", "재진입 충동", "복수심"],
  },
  repeatPattern: {
    label: "반복 패턴 감정",
    emotions: ["자책", "무력감", "자기혐오", "운명론", "냉소", "회복 욕구"],
  },
};

const EMOTION_BREAKERS = {
  buy: {
    label: "매수 버튼을 망가뜨리는 감정",
    emotions: ["포모", "조급함", "복수심", "소외감", "탐욕", "욕심", "확신 착각", "확신"],
  },
  sell: {
    label: "매도 버튼을 망가뜨리는 감정",
    emotions: ["공포", "자책", "패닉", "수익 반납 공포", "해방 욕구", "AI 의존"],
  },
  holding: {
    label: "보유를 망가뜨리는 감정",
    emotions: ["답답함", "의심", "비교", "지루함", "집착", "불신"],
  },
};

export const BUY_REASON_OPTIONS = [
  "실적 개선",
  "수주/계약",
  "산업 성장",
  "테마 확산",
  "차트 돌파",
  "눌림목",
  "수급 개선",
  "뉴스 보고 급하게",
  "남들이 사서",
  "놓칠까 봐",
];

const FOMO_BUY_REASONS = new Set(["뉴스 보고 급하게", "남들이 사서", "놓칠까 봐"]);

export const INVESTMENT_PERIOD_OPTIONS = [
  "당일 단타",
  "1~5일 단기",
  "1~4주 스윙",
  "1~6개월 중기",
  "장기",
];

export const SELL_REASON_OPTIONS = [
  "단기 하락이 무서워서",
  "수익 반납이 걱정돼서",
  "매수 근거가 훼손돼서",
  "손절 기준에 도달해서",
  "비중이 부담돼서",
  "현금 확보가 필요해서",
  "다른 종목으로 갈아타고 싶어서",
  "처음 세운 계획과 달라져서",
];

export const FOMO_SCENARIOS = [
  {
    id: "new-buy",
    group: "매수 포모",
    title: "신규 매수 포모",
    description: "안 사면 놓칠 것 같을 때",
    checklist: [
      "지금 안 사면 다시는 기회가 없을 것 같다.",
      "이미 많이 오른 종목인데도 더 갈 것 같아 사고 싶다.",
      "남들이 수익 낸 걸 보고 마음이 급해졌다.",
      "오늘 손실을 만회하고 싶어서 매수하고 싶다.",
      "원래 관심 없던 종목인데 갑자기 사고 싶어졌다.",
      "매수 근거보다 놓치면 후회할 것 같다는 생각이 더 크다.",
      "지금 가격이 부담스럽지만 그래도 안 사면 불안하다.",
      "내가 먼저 봤던 종목이라 지금이라도 들어가야 할 것 같다.",
      "AI, 커뮤니티, 뉴스에서 계속 확인받고 있다.",
      "매수 계획 없이 차트 움직임만 보고 들어가고 싶다.",
    ],
  },
  {
    id: "re-entry",
    group: "매수 포모",
    title: "재진입 포모",
    description: "팔고 나서 오른 종목을 다시 사고 싶을 때",
    checklist: [
      "내가 판 종목이 오른 것을 보고 다시 사고 싶어졌다.",
      "팔았던 가격보다 비싸졌는데도 다시 들어가고 싶다.",
      "내가 틀렸다는 걸 인정하기 싫어서 다시 사고 싶다.",
      "이 종목을 놓치면 오늘 하루가 완전히 실패처럼 느껴진다.",
      "재진입 기준은 없지만 더 갈 것 같아서 사고 싶다.",
      "팔지 않았으면 벌었을 금액을 계속 계산하고 있다.",
      "이전 매도 결정을 되돌리고 싶은 마음이 크다.",
      "지금 들어가면 늦은 것 같지만 그래도 안 사면 더 괴롭다.",
      "비슷한 대체 종목이라도 급하게 사고 싶다.",
      "매수 이유가 새로 생긴 게 아니라, 판 뒤 오른 게 이유다.",
    ],
  },
  {
    id: "take-profit",
    group: "매도 포모",
    title: "익절 포모",
    description: "팔면 더 오를까 봐 수익 확정을 못 할 때",
    checklist: [
      "목표 수익률에 도달했는데도 더 갈까 봐 못 팔고 있다.",
      "일부라도 팔면 나중에 후회할 것 같다.",
      "지금 팔면 상한가/급등을 놓칠 것 같다.",
      "수익이 났는데도 만족이 안 된다.",
      "수익을 확정하기보다 더 큰 수익을 상상하고 있다.",
      "이미 과열처럼 보이지만 팔기 싫다.",
      "뉴스와 커뮤니티의 긍정적인 말만 보고 있다.",
      "원래 익절 기준을 올리고 싶어졌다.",
      "이번엔 크게 먹어야 한다는 생각이 강하다.",
      "일부 익절도 손해처럼 느껴진다.",
    ],
  },
  {
    id: "stop-loss",
    group: "매도 포모",
    title: "손절 포모",
    description: "팔면 반등할까 봐 손실 확정을 못 할 때",
    checklist: [
      "손절 기준에 가까워졌거나 도달했는데 팔기 어렵다.",
      "지금 팔면 바닥일 것 같다.",
      "팔자마자 반등할까 봐 두렵다.",
      "손실을 확정하면 내가 틀렸다는 걸 인정하는 것 같아 싫다.",
      "원래 손절 기준을 더 아래로 미루고 싶다.",
      "매수 근거가 약해졌는데도 반등만 기다리고 있다.",
      "물타기를 해서 평단을 낮추고 싶다.",
      "조금만 오면 팔겠다고 계속 생각하고 있다.",
      "손실 금액이 아까워서 팔지 못하고 있다.",
      "이 종목을 팔면 오늘/이번 달이 실패처럼 느껴진다.",
    ],
  },
];

const FOMO_RESULT_COPY = {
  "new-buy": {
    low: {
      judgment: "매수 포모 위험 낮음",
      reason: "현재 매수 포모 위험은 낮습니다. 다만 매수 이유, 투자 기간, 손절 기준을 적은 뒤 진입하세요.",
      alternatives: ["매수 이유 작성", "투자 기간 선택", "손절 기준 확인"],
    },
    caution: {
      judgment: "매수 포모 주의",
      reason:
        "매수 포모가 감지됩니다. 지금의 매수는 전략보다 조급함이 섞였을 수 있습니다. 전량 매수보다 정찰 매수 또는 대기가 더 적절할 수 있습니다.",
      alternatives: ["전량 매수 대신 정찰 매수", "10분 이상 대기", "매수 근거 재확인"],
    },
    high: {
      judgment: "매수 포모 위험 높음",
      reason:
        "매수 포모 위험이 높습니다. 지금은 분석보다 기회상실 공포가 판단을 밀어붙이고 있을 가능성이 큽니다. 신규 매수는 보류하고, 최소 30분 뒤 다시 판단하세요.",
      alternatives: ["신규 매수는 보류하고, 최소 30분 뒤 다시 판단", "관심 종목에만 기록", "매수 계획을 새로 작성"],
    },
  },
  "re-entry": {
    low: {
      judgment: "재진입 포모 낮음",
      reason: "현재 재진입 포모 신호는 낮습니다. 그래도 재진입 기준이 새로 생겼는지 확인하세요.",
      alternatives: ["재진입 기준 작성", "눌림 또는 지지 확인", "거래량 재확인"],
    },
    caution: {
      judgment: "재진입 포모 주의",
      reason: "재진입 욕구에 후회가 섞였을 수 있습니다. 판 뒤 올랐다는 사실과 새 매수 근거를 분리하세요.",
      alternatives: ["새 기준이 없으면 대기", "대체 종목 급매수 금지", "이전 매도 이유 복기"],
    },
    high: {
      judgment: "재진입 포모 높음",
      reason:
        "현재 재진입 욕구는 새로운 전략보다 후회와 억울함에서 나온 가능성이 큽니다. 판 종목이 올랐다는 이유만으로 다시 사는 것은 복수 매매가 될 수 있습니다. 재진입은 눌림, 지지, 거래량 재확인 등 새 기준이 생겼을 때만 검토하세요.",
      alternatives: ["새 기준 없으면 재진입 보류", "눌림, 지지, 거래량 재확인", "이전 매도 결정을 기록으로 복기"],
    },
  },
  "take-profit": {
    low: {
      judgment: "익절 포모 낮음",
      reason: "현재 익절 포모 신호는 낮습니다. 기존 익절 기준과 현재 아이디어를 비교하세요.",
      alternatives: ["익절 기준 재확인", "일부 익절 여부 검토", "남은 비중 기준 정리"],
    },
    caution: {
      judgment: "익절 포모 주의",
      reason:
        "현재는 수익을 지키는 판단보다 더 큰 상승을 놓칠까 봐 망설이는 상태일 수 있습니다. 익절은 실패가 아닙니다. 아이디어가 살아 있다면 전량 매도 대신 일부 익절로 수익과 기회를 동시에 남길 수 있습니다.",
      alternatives: ["일부 익절 검토", "남은 비중의 기준 정리", "목표 수익률 재확인"],
    },
    high: {
      judgment: "익절 포모 높음",
      reason:
        "익절 포모가 높습니다. 이미 세운 목표를 계속 올리고 있다면 탐욕과 후회 회피가 기준을 바꾸고 있을 가능성이 큽니다. 최소 일부 수익 확정을 검토하세요.",
      alternatives: ["최소 일부 수익 확정 검토", "목표를 계속 올리는지 확인", "남은 비중만 추세 대응"],
    },
  },
  "stop-loss": {
    low: {
      judgment: "손절 포모 낮음",
      reason: "현재 손절 포모 신호는 낮습니다. 매수 근거와 손절 기준을 차분히 비교하세요.",
      alternatives: ["매수 근거 확인", "손절 기준 확인", "비중 축소 여부 점검"],
    },
    caution: {
      judgment: "손절 포모 주의",
      reason:
        "현재 매도 판단에 반등을 놓칠까 봐 두려운 마음이 섞여 있습니다. 손절은 미래 상승을 포기하는 일이 아니라, 틀린 기준을 정리하는 일일 수 있습니다. 매수 근거가 살아 있는지 먼저 확인하세요.",
      alternatives: ["매수 근거 훼손 여부 확인", "일부 축소 검토", "손절 기준을 다시 숫자로 확인"],
    },
    high: {
      judgment: "손절 포모 높음",
      reason:
        "손절 포모가 높습니다. 손절 기준을 계속 미루고 있다면 기준이 아니라 희망으로 버티고 있을 가능성이 큽니다. 전량 매도가 부담스럽다면 일부 축소로 판단권을 회복하는 것도 방법입니다.",
      alternatives: ["일부 축소로 판단권 회복", "손절 기준 미루기 금지", "매수 근거가 살아 있는지 재확인"],
    },
  },
};

function getBreakerSignal(emotion, breakerKey) {
  const breaker = EMOTION_BREAKERS[breakerKey];
  if (!breaker?.emotions.includes(emotion)) {
    return "";
  }

  return `${breaker.label}: ${emotion}`;
}

function isYes(value) {
  return YES_VALUES.has(value);
}

function includesAny(text, keywords) {
  const normalized = String(text || "").toLowerCase();
  return keywords.some((keyword) => normalized.includes(keyword));
}

export function analyzeSellCheck(input) {
  const thesisBroken = isYes(input.thesisBroken);
  const stopLossReached = isYes(input.stopLossReached);
  const sellEmotionSignal = getBreakerSignal(input.sellEmotion, "sell");
  const fearDriven = includesAny(input.sellReason, [
    "무서",
    "공포",
    "불안",
    "하락",
    "떨어",
  ]) || Boolean(sellEmotionSignal);
  const mediumTerm = includesAny(input.investmentPeriod, ["중기", "장기"]);

  if (!thesisBroken && !stopLossReached && fearDriven && mediumTerm) {
    return {
      judgment: "전량 매도 주의",
      tone: "warning",
      reason:
        "당신은 이 종목을 중기 관점으로 매수했습니다. 하지만 현재 매도 이유는 단기 하락에 대한 공포에 가깝습니다. 매수 근거가 아직 훼손되지 않았고 손절 기준에도 도달하지 않았다면, 전량 매도는 처음 세운 전략과 맞지 않을 수 있습니다.",
      riskSignals: [
        "전략과 감정의 충돌",
        sellEmotionSignal || "단기 하락 공포",
        "기준 미도달 상태의 전량 매도",
      ],
      criteria: [
        "투자 기간이 중기 또는 장기인지 확인",
        "매도 이유에 공포, 불안, 단기 하락 반응이 있는지 확인",
        "매수 근거 훼손과 손절 기준 도달이 모두 아니면 전량 매도 주의로 표시",
      ],
      alternatives: [
        "전량 매도 대신 30~50% 비중 축소를 검토",
        "기존 손절 기준까지 대기",
        "매수 근거가 깨졌는지 다시 확인",
      ],
    };
  }

  if (thesisBroken || stopLossReached) {
    return {
      judgment: "매도 기준 점검 필요",
      tone: "caution",
      reason:
        "입력한 내용에 따르면 기존 매수 근거가 훼손되었거나 손절 기준에 가까워진 신호가 있습니다. 감정이 아니라 사전에 정한 기준에 따라 비중 조절 여부를 점검하는 단계입니다.",
      riskSignals: ["기준 변화 감지"],
      criteria: [
        "매수 근거 훼손 여부 확인",
        "손절 기준 도달 여부 확인",
        "기준 변화가 있으면 감정보다 원래 기준을 우선해 점검",
      ],
      alternatives: ["기존 기준과 현재 상황을 비교", "전량보다 단계적 비중 조절 검토", "기록 후 같은 실수 반복 여부 확인"],
    };
  }

  return {
    judgment: "대기 또는 부분 조정 검토",
    tone: "calm",
    reason:
      "강한 기준 훼손 신호는 적습니다. 지금 팔고 싶은 이유가 전략 변화인지 감정 변화인지 한 번 더 분리해서 확인하는 것이 좋습니다.",
    riskSignals: fearDriven ? ["감정성 매도 신호"] : [],
    criteria: [
      "매수 근거 훼손 여부 확인",
      "손절 기준 도달 여부 확인",
      "매도 전 감정이 공포, 패닉, 수익 반납 공포, 해방 욕구인지 확인",
    ],
    alternatives: ["매도 이유를 한 문장으로 다시 확인", "손절 기준과 익절 기준 재확인", "기록 저장 후 일정 시간 뒤 재검토"],
  };
}

export function analyzeBuyCheck(input) {
  const buyReasons = Array.isArray(input.buyReasons)
    ? input.buyReasons
    : [input.buyReason, input.buyReasons].flat().filter(Boolean);
  const fomoReasons = buyReasons.filter((reason) => FOMO_BUY_REASONS.has(reason));
  const hasRiskPlan = Boolean(input.stopLossStandard && input.takeProfitStandard);

  if (fomoReasons.length > 0) {
    return {
      judgment: "포모 매수 주의",
      tone: "warning",
      reason:
        "지금 매수 이유에 포모 요소가 포함되어 있습니다. 이 상태에서는 전량 매수보다 정찰 매수 또는 관망이 더 적절할 수 있습니다.",
      riskSignals: fomoReasons.map((reason) => `포모 요소 포함: ${reason}`),
      criteria: [
        "매수 이유 중 뉴스 보고 급하게, 남들이 사서, 놓칠까 봐가 포함됐는지 확인",
        "마지막 3개 이유가 하나라도 선택되면 포모 매수 주의로 표시",
        "투자 기간은 이후 매도 판단의 기준으로 사용",
      ],
      alternatives: [
        "전량 매수 대신 정찰 매수 또는 관망",
        "급한 뉴스, 남의 매수, 놓칠 것 같은 마음을 빼도 매수 근거가 남는지 확인",
        "투자 기간에 맞는 매도 기준을 먼저 정리",
      ],
    };
  }

  if (!hasRiskPlan) {
    return {
      judgment: "기준 입력 필요",
      tone: "warning",
      reason:
        "손절 기준과 익절 기준이 아직 충분히 입력되지 않았습니다. 매수 이유, 투자 기간, 손절/익절 기준이 함께 정리되어야 판단 흔들림을 줄일 수 있습니다.",
      riskSignals: ["손절/익절 기준 부족"],
      criteria: [
        "매수 이유에 포모 항목이 없는지 확인",
        "손절 기준과 익절 기준이 모두 입력됐는지 확인",
        "기준이 부족하면 기준 입력 필요로 표시",
      ],
      alternatives: [
        "손절 기준을 숫자나 조건으로 작성",
        "익절 또는 복기 기준을 먼저 정리",
        "기준이 정리될 때까지 전량 매수 보류",
      ],
    };
  }

  return {
    judgment: "분할 진입 검토",
    tone: "calm",
    reason:
      `${input.investmentPeriod || "선택한 투자 기간"} 관점으로 매수한다면, 이후 매도 판단도 같은 기간 기준에서 점검해야 합니다. 중기 관점으로 매수했다면 하루 이틀의 하락만으로 전량 매도하는 것은 전략 불일치일 수 있습니다.`,
    riskSignals: [],
    noSignalText: "체크된 포모 매수 신호는 없습니다.",
    criteria: [
      "매수 이유에 포모 항목이 없는지 확인",
      "투자 기간이 선택됐는지 확인",
      "손절 기준과 익절 기준이 모두 입력됐는지 확인",
      "포모 신호가 없으면 분할 진입 검토로 표시",
    ],
    alternatives: [
      "1차 진입 금액만 사용",
      "매도 기준은 가격 변동보다 매수 근거 훼손 여부를 우선 확인",
      "결과를 기록해 이후 반복 패턴 확인",
    ],
  };
}

export function analyzeFomoScenario({ scenarioId, checkedItems }) {
  const scenario = FOMO_SCENARIOS.find((item) => item.id === scenarioId);
  const count = Array.isArray(checkedItems) ? checkedItems.length : 0;

  if (!scenario) {
    return {
      judgment: "포모 유형 확인 필요",
      tone: "caution",
      reason: "선택한 포모 유형을 찾을 수 없습니다.",
      riskSignals: [],
      alternatives: ["포모 유형을 다시 선택"],
    };
  }

  const level = count <= 2 ? "low" : count <= 5 ? "caution" : "high";
  const copy = FOMO_RESULT_COPY[scenarioId][level];

  return {
    ...copy,
    tone: level === "high" ? "danger" : level === "caution" ? "caution" : "calm",
    riskSignals: checkedItems || [],
    noSignalText: "체크된 포모 신호가 적습니다.",
    criteria: [
      `${scenario.title} 체크 항목 개수를 계산`,
      "0~2개는 낮음",
      "3~5개는 주의",
      "6개 이상은 높음",
    ],
  };
}

export function calculateSplitBuy({ totalAmount, mode }) {
  const amount = Math.max(0, Number(totalAmount) || 0);
  const ratios =
    mode === "theme"
      ? { first: 0.3, second: 0.25, third: 0.2, reserve: 0.25 }
      : { first: 0.4, second: 0.3, third: 0.2, reserve: 0.1 };

  return {
    judgment: mode === "theme" ? "예비현금 강화형" : "일반 분할형",
    tone: "calm",
    reason:
      mode === "theme"
        ? "테마주형은 변동성이 커질 수 있으므로 예비현금 비중을 더 높게 둡니다."
        : "일반형은 1차 진입 비중을 높이고, 이후 2차와 3차로 판단 여지를 남깁니다.",
    criteria: [
      mode === "theme" ? "테마주형 비율 30% / 25% / 20% / 25% 적용" : "일반형 비율 40% / 30% / 20% / 10% 적용",
      "총 투자 예정 금액에 각 비율을 곱해 계산",
      "계산 결과는 추천 금액이 아니라 계획을 나눠보는 참고값",
    ],
    steps: {
      first: Math.round(amount * ratios.first),
      second: Math.round(amount * ratios.second),
      third: Math.round(amount * ratios.third),
      reserve: Math.round(amount * ratios.reserve),
    },
    riskSignals: [],
    alternatives: ["1차 금액만 먼저 사용", "기준 미충족 시 2차 진입 보류", "예비현금은 감정 매수에 사용하지 않기"],
  };
}

export function summarizePatterns(records) {
  const signals = records.flatMap((record) => record.result?.riskSignals || []);
  const counts = signals.reduce((acc, signal) => {
    acc[signal] = (acc[signal] || 0) + 1;
    return acc;
  }, {});

  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([signal, count]) => ({ signal, count }));
}
