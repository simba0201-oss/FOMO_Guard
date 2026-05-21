import test from "node:test";
import assert from "node:assert/strict";

import {
  analyzeBuyCheck,
  analyzeFomoScenario,
  analyzeSellCheck,
  calculateSplitBuy,
  FOMO_SCENARIOS,
  SELL_REASON_OPTIONS,
  summarizePatterns,
} from "../src/decisionLogic.js";

test("sell check warns against full exit when fear conflicts with an intact medium-term thesis", () => {
  const result = analyzeSellCheck({
    stockName: "현대무벡스",
    originalReason: "로봇/물류자동화 성장",
    returnRate: "-6",
    sellReason: "단기 하락이 무서워서",
    thesisBroken: "no",
    stopLossReached: "no",
    investmentPeriod: "중기",
  });

  assert.equal(result.judgment, "전량 매도 주의");
  assert.match(result.reason, /중기 관점/);
  assert.match(result.reason, /단기 하락/);
  assert.deepEqual(result.alternatives, [
    "전량 매도 대신 30~50% 비중 축소를 검토",
    "기존 손절 기준까지 대기",
    "매수 근거가 깨졌는지 다시 확인",
  ]);
});

test("fomo tab exposes the four scenario cards", () => {
  assert.deepEqual(
    FOMO_SCENARIOS.map((scenario) => scenario.title),
    ["신규 매수 포모", "재진입 포모", "익절 포모", "손절 포모"],
  );
  assert.deepEqual(
    FOMO_SCENARIOS.map((scenario) => scenario.group),
    ["매수 포모", "매수 포모", "매도 포모", "매도 포모"],
  );
  assert.equal(FOMO_SCENARIOS[0].description, "안 사면 놓칠 것 같을 때");
  assert.equal(FOMO_SCENARIOS[1].description, "팔고 나서 오른 종목을 다시 사고 싶을 때");
  assert.equal(FOMO_SCENARIOS[2].description, "팔면 더 오를까 봐 수익 확정을 못 할 때");
  assert.equal(FOMO_SCENARIOS[3].description, "팔면 반등할까 봐 손실 확정을 못 할 때");
});

test("new buy fomo reports high risk at six or more checks", () => {
  const scenario = FOMO_SCENARIOS.find((item) => item.id === "new-buy");
  const result = analyzeFomoScenario({
    scenarioId: "new-buy",
    checkedItems: scenario.checklist.slice(0, 6),
  });

  assert.equal(result.judgment, "매수 포모 위험 높음");
  assert.match(result.reason, /기회상실 공포/);
  assert.ok(result.alternatives.includes("신규 매수는 보류하고, 최소 30분 뒤 다시 판단"));
});

test("take profit fomo reports caution before high risk threshold", () => {
  const scenario = FOMO_SCENARIOS.find((item) => item.id === "take-profit");
  const result = analyzeFomoScenario({
    scenarioId: "take-profit",
    checkedItems: scenario.checklist.slice(0, 4),
  });

  assert.equal(result.judgment, "익절 포모 주의");
  assert.match(result.reason, /익절은 실패가 아닙니다/);
});

test("buy check ignores removed emotion input and uses checklist reasons", () => {
  const result = analyzeBuyCheck({
    stockName: "테스트",
    investmentPeriod: "1~6개월 중기",
    buyReasons: ["산업 성장"],
    emotion: "포모",
    plannedAmount: "1000000",
    stopLossStandard: "-8%",
    takeProfitStandard: "20%",
  });

  assert.equal(result.judgment, "분할 진입 검토");
  assert.deepEqual(result.riskSignals, []);
  assert.equal(result.noSignalText, "체크된 포모 매수 신호는 없습니다.");
});

test("buy check warns when selected buy reasons include FOMO reasons", () => {
  const result = analyzeBuyCheck({
    stockName: "테스트",
    investmentPeriod: "1~6개월 중기",
    buyReasons: ["산업 성장", "뉴스 보고 급하게", "놓칠까 봐"],
    plannedAmount: "1000000",
    stopLossStandard: "-8%",
    takeProfitStandard: "20%",
  });

  assert.equal(result.judgment, "포모 매수 주의");
  assert.deepEqual(result.riskSignals, [
    "포모 요소 포함: 뉴스 보고 급하게",
    "포모 요소 포함: 놓칠까 봐",
  ]);
  assert.match(result.reason, /포모 요소가 포함/);
  assert.ok(result.alternatives.includes("전량 매수 대신 정찰 매수 또는 관망"));
});

test("sell check treats categorized panic emotion as a sell-breaking signal", () => {
  const result = analyzeSellCheck({
    stockName: "테스트",
    originalReason: "중기 성장",
    returnRate: "7",
    sellReason: "기준은 그대로인데 흔들림",
    sellEmotion: "패닉",
    thesisBroken: "no",
    stopLossReached: "no",
    investmentPeriod: "중기",
  });

  assert.equal(result.judgment, "전량 매도 주의");
  assert.ok(result.riskSignals.includes("매도 버튼을 망가뜨리는 감정: 패닉"));
});

test("sell reason options include fear, thesis damage, and planned criteria choices", () => {
  assert.ok(SELL_REASON_OPTIONS.includes("단기 하락이 무서워서"));
  assert.ok(SELL_REASON_OPTIONS.includes("매수 근거가 훼손돼서"));
  assert.ok(SELL_REASON_OPTIONS.includes("손절 기준에 도달해서"));
});

test("pattern summary counts selected emotions from saved records", () => {
  const patterns = summarizePatterns([
    { result: { riskSignals: ["매수 버튼을 망가뜨리는 감정: 포모"] }, emotion: "포모" },
    { result: { riskSignals: ["매수 버튼을 망가뜨리는 감정: 포모"] }, emotion: "포모" },
    { result: { riskSignals: ["매도 버튼을 망가뜨리는 감정: 패닉"] }, emotion: "패닉" },
  ]);

  assert.deepEqual(patterns[0], {
    signal: "매수 버튼을 망가뜨리는 감정: 포모",
    count: 2,
  });
});

test("split buy calculator keeps more reserve cash for theme stock mode", () => {
  const normal = calculateSplitBuy({ totalAmount: 1000000, mode: "normal" });
  const theme = calculateSplitBuy({ totalAmount: 1000000, mode: "theme" });

  assert.deepEqual(normal.steps, {
    first: 400000,
    second: 300000,
    third: 200000,
    reserve: 100000,
  });
  assert.deepEqual(theme.steps, {
    first: 300000,
    second: 250000,
    third: 200000,
    reserve: 250000,
  });
});
