import {
  analyzeBuyCheck,
  analyzeFomoScenario,
  analyzeSellCheck,
  BUY_REASON_OPTIONS,
  calculateSplitBuy,
  EMOTION_GROUPS,
  FOMO_SCENARIOS,
  INVESTMENT_PERIOD_OPTIONS,
  SELL_REASON_OPTIONS,
  summarizePatterns,
} from "./decisionLogic.js";

const STORAGE_KEY = "fomo-guard-records";
const app = document.querySelector("#app");
let latestSavedId = "";

const routes = {
  home: renderHome,
  buy: renderBuyCheck,
  sell: renderSellCheck,
  fomo: renderFomoCheck,
  split: renderSplitCalculator,
  records: renderRecords,
};

const features = [
  {
    route: "buy",
    title: "매수 전 체크",
    description: "매수 이유, 감정, 금액, 손절/익절 기준을 정리합니다.",
  },
  {
    route: "sell",
    title: "매도 전 체크",
    description: "처음 세운 기준과 지금 팔고 싶은 이유가 맞는지 확인합니다.",
  },
  {
    route: "fomo",
    title: "포모 진단",
    description: "놓친 종목, 손실 복구 심리, 급한 감정을 분리합니다.",
  },
  {
    route: "split",
    title: "분할매수 계산기",
    description: "일반형과 테마주형에 맞춰 1차, 2차, 3차, 예비현금을 나눕니다.",
  },
];

function navigate(route) {
  const renderer = routes[route] || routes.home;
  renderer();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function readRecords() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function writeRecords(records) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

function saveRecord(record) {
  const records = readRecords();
  const savedRecord = {
    ...record,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  latestSavedId = savedRecord.id;
  records.unshift(savedRecord);
  writeRecords(records);
  navigate("records");
}

function formatCurrency(value) {
  return `${Number(value || 0).toLocaleString("ko-KR")}원`;
}

function formValue(form, name) {
  return new FormData(form).get(name);
}

function checkedValue(form, name) {
  return formValue(form, name) === "yes";
}

function checkedValues(form, name) {
  return new FormData(form).getAll(name);
}

function renderHome() {
  app.innerHTML = `
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow">SELF CHECK BEFORE TRADE</p>
        <h1>좋은 종목보다 중요한 것.</h1>
        <p class="hero-statement">
          <span>나쁜 상태에서 버튼을</span>
          <span>누르지 않는 것.</span>
        </p>
        <p class="lead">
          <span>FOMO Guard는 종목을 추천하지 않습니다.</span>
          <span>지금 내 판단이 전략인지, 감정인지 확인하고</span>
          <span>기록하는 자기 점검 앱입니다.</span>
        </p>
      </div>
      <div class="bento-grid">
        ${features
          .map(
            (feature, index) => `
              <button class="glass-card feature-card" type="button" data-route="${feature.route}">
                <span class="card-index">0${index + 1}</span>
                <strong>${feature.title}</strong>
                <span>${feature.description}</span>
              </button>
            `,
          )
          .join("")}
      </div>
    </section>
  `;
}

function screenHeader(title, description) {
  return `
    <div class="screen-header">
      <div>
        <h2>${title}</h2>
        <p>${description}</p>
      </div>
    </div>
  `;
}

function radioGroup(name, options, selected = options[0].value) {
  return `
    <div class="choice-row">
      ${options
        .map(
          (option) => `
            <label class="choice-pill">
              <input type="radio" name="${name}" value="${option.value}" ${option.value === selected ? "checked" : ""} />
              <span class="choice-dot" aria-hidden="true"></span>
              <span>${option.label}</span>
            </label>
          `,
        )
        .join("")}
    </div>
  `;
}

function emotionChoiceGroup(name, emotions, selected = emotions[0]) {
  return `
    <div class="emotion-grid">
      ${emotions
        .map(
          (emotion) => `
            <label class="emotion-pill">
              <input type="radio" name="${name}" value="${emotion}" ${emotion === selected ? "checked" : ""} />
              <span>${emotion}</span>
            </label>
          `,
        )
        .join("")}
    </div>
  `;
}

function checkGroup(name, options, warningOptions = []) {
  const warningSet = new Set(warningOptions);

  return `
    <div class="check-grid">
      ${options
        .map(
          (option) => `
            <label class="check-pill ${warningSet.has(option) ? "warning-option" : ""}">
              <input type="checkbox" name="${name}" value="${option}" />
              <span>${option}</span>
            </label>
          `,
        )
        .join("")}
    </div>
  `;
}

function checkDropdownGroup(name, options, warningOptions = [], summary = "항목 선택") {
  return `
    <details class="check-dropdown">
      <summary>${summary}</summary>
      ${checkGroup(name, options, warningOptions)}
    </details>
  `;
}

function selectOptions(options, selected = options[0]) {
  return options
    .map((option) => `<option value="${option}" ${option === selected ? "selected" : ""}>${option}</option>`)
    .join("");
}

function renderResult(container, type, title, inputSummary, result, extra = "") {
  container.innerHTML = `
    <article class="glass-card result-card">
      <span class="result-badge ${result.tone || "calm"}">${result.judgment}</span>
      <div class="result-section">
        <h3>이유</h3>
        <p>${result.reason}</p>
      </div>
      ${
        result.riskSignals?.length
          ? `<div class="result-section"><h3>감지된 신호</h3><ul>${result.riskSignals.map((signal) => `<li>${signal}</li>`).join("")}</ul></div>`
          : `<div class="result-section"><h3>감지된 신호</h3><p>${result.noSignalText || "위험 신호는 보이지 않습니다."}</p></div>`
      }
      <div class="result-section">
        <h3>대안</h3>
        <ol>${result.alternatives.map((item) => `<li>${item}</li>`).join("")}</ol>
      </div>
      ${
        result.criteria?.length
          ? `<details class="criteria-box"><summary>진단 기준</summary><ul>${result.criteria.map((item) => `<li>${item}</li>`).join("")}</ul></details>`
          : ""
      }
      ${extra}
      <div class="form-actions">
        <button class="ghost-button" type="button" data-route="${type}">다시 입력</button>
        <button class="primary-button" type="button" data-save-record>기록 저장</button>
      </div>
    </article>
  `;

  container.querySelector("[data-save-record]").addEventListener("click", () => {
    saveRecord({
      type,
      title,
      inputSummary,
      result,
    });
  });
}

function renderBuyCheck() {
  app.innerHTML = `
    <section class="screen">
      ${screenHeader("매수 전 체크", "좋은 종목인지보다 지금 매수 버튼을 눌러도 되는 상태인지 확인합니다.")}
      <form class="glass-card form-grid" data-form="buy">
        <div class="field"><label for="buy-stock">종목명</label><input id="buy-stock" name="stockName" placeholder="예: 현대무벡스" required /></div>
        <div class="field"><label for="buy-amount">투자 예정 금액</label><input id="buy-amount" name="plannedAmount" type="number" min="0" step="10000" placeholder="1000000" /></div>
        <div class="field full"><span class="field-title">이 종목을 왜 사나요?</span>${checkDropdownGroup("buyReasons", BUY_REASON_OPTIONS, ["뉴스 보고 급하게", "남들이 사서", "놓칠까 봐"], "매수 이유 선택")}</div>
        <div class="field full"><span class="field-title">투자 기간 선택</span>${emotionChoiceGroup("investmentPeriod", INVESTMENT_PERIOD_OPTIONS, "1~6개월 중기")}</div>
        <div class="field"><label for="buy-stop">손절 기준</label><input id="buy-stop" name="stopLossStandard" placeholder="예: -8% 또는 근거 훼손" /></div>
        <div class="field"><label for="buy-take">익절 기준</label><input id="buy-take" name="takeProfitStandard" placeholder="예: 20% 또는 목표가 도달" /></div>
        <div class="form-actions"><button class="primary-button" type="submit">결과 보기</button></div>
      </form>
      <div data-result></div>
    </section>
  `;

  app.querySelector("[data-form='buy']").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const input = Object.fromEntries(new FormData(form).entries());
    input.buyReasons = checkedValues(form, "buyReasons");
    const result = analyzeBuyCheck(input);
    renderResult(app.querySelector("[data-result]"), "buy", "매수 전 체크", input.stockName || "매수 점검", result);
  });
}

function renderSellCheck() {
  app.innerHTML = `
    <section class="screen">
      ${screenHeader("매도 전 체크", "처음 산 이유와 지금 팔고 싶은 이유가 같은 전략 안에 있는지 확인합니다.")}
      <form class="glass-card form-grid" data-form="sell">
        <div class="field"><label for="sell-stock">종목명</label><input id="sell-stock" name="stockName" value="현대무벡스" required /></div>
        <div class="field"><label for="sell-return">현재 수익률</label><input id="sell-return" name="returnRate" value="-6" placeholder="예: -6" /></div>
        <div class="field full"><span class="field-title">투자 기간 선택</span>${emotionChoiceGroup("investmentPeriod", INVESTMENT_PERIOD_OPTIONS, "1~6개월 중기")}</div>
        <div class="field full"><span class="field-title">최초 매수 이유</span>${checkDropdownGroup("originalBuyReasons", BUY_REASON_OPTIONS, ["뉴스 보고 급하게", "남들이 사서", "놓칠까 봐"], "최초 매수 이유 선택")}</div>
        <div class="field full"><label for="sell-reason">팔고 싶은 이유</label><select id="sell-reason" name="sellReason">${selectOptions(SELL_REASON_OPTIONS, "단기 하락이 무서워서")}</select></div>
        <div class="field full"><span class="field-title">매도 전 감정</span>${emotionChoiceGroup("sellEmotion", EMOTION_GROUPS.sellBefore.emotions, "공포")}</div>
        <div class="field"><span class="field-title">매수 근거 훼손 여부</span>${radioGroup("thesisBroken", [{ value: "no", label: "아니오" }, { value: "yes", label: "예" }], "no")}</div>
        <div class="field"><span class="field-title">손절 기준 도달 여부</span>${radioGroup("stopLossReached", [{ value: "no", label: "아니오" }, { value: "yes", label: "예" }], "no")}</div>
        <div class="form-actions"><button class="primary-button" type="submit">결과 보기</button></div>
      </form>
      <div data-result></div>
    </section>
  `;

  app.querySelector("[data-form='sell']").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const input = Object.fromEntries(new FormData(form).entries());
    input.originalBuyReasons = checkedValues(form, "originalBuyReasons");
    input.originalReason = input.originalBuyReasons.join(", ");
    const result = analyzeSellCheck(input);
    renderResult(app.querySelector("[data-result]"), "sell", "매도 전 체크", input.stockName || "매도 점검", result);
  });
}

function renderFomoCheck() {
  const renderScenarioSection = (group) => `
    <div class="fomo-scenario-grid">
      ${FOMO_SCENARIOS.filter((scenario) => scenario.group === group)
        .map(
          (scenario) => `
            <button class="glass-card fomo-scenario-card" type="button" data-fomo-scenario="${scenario.id}">
              <strong>${scenario.title}</strong>
            </button>
          `,
        )
        .join("")}
    </div>
  `;

  app.innerHTML = `
    <section class="screen">
      ${screenHeader("포모 진단", "지금 흔들리는 상황이 어떤 포모인지 먼저 구분합니다.")}
      <article class="glass-card fomo-definition">
        <p>포모는 단순히 매수 충동이 아닙니다.</p>
        <p>미래의 기회를 놓칠까 봐 현재의 기준을 버리는 감정입니다.</p>
      </article>
      ${renderScenarioSection("매수 포모")}
      ${renderScenarioSection("매도 포모")}
      <article class="glass-card empty-state" data-fomo-detail>해당되는 포모 유형을 선택하세요.</article>
    </section>
  `;

  app.querySelectorAll("[data-fomo-scenario]").forEach((button) => {
    button.addEventListener("click", () => {
      const scenario = FOMO_SCENARIOS.find((item) => item.id === button.dataset.fomoScenario);
      app.querySelectorAll("[data-fomo-scenario]").forEach((item) => item.classList.remove("selected"));
      button.classList.add("selected");
      app.querySelector("[data-fomo-detail]").innerHTML = `
        <form class="fomo-check-form" data-fomo-form="${scenario.id}">
          <div class="result-section">
            <h3>${scenario.title}</h3>
            <p>${scenario.description}</p>
          </div>
          ${checkDropdownGroup("fomoScenarioItems", scenario.checklist, [], `${scenario.title} 체크리스트`)}
          <div class="form-actions">
            <button class="primary-button" type="submit">결과 보기</button>
          </div>
        </form>
        <div data-fomo-result></div>
      `;
      app.querySelector(`[data-fomo-form="${scenario.id}"]`).addEventListener("submit", (event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const result = analyzeFomoScenario({
          scenarioId: scenario.id,
          checkedItems: checkedValues(form, "fomoScenarioItems"),
        });
        renderResult(
          app.querySelector("[data-fomo-result]"),
          "fomo",
          scenario.title,
          scenario.title,
          result,
        );
      });
    });
  });
}

function renderSplitCalculator() {
  app.innerHTML = `
    <section class="screen">
      ${screenHeader("분할매수 계산기", "한 번에 누르기보다 1차, 2차, 3차와 예비현금을 나눕니다.")}
      <form class="glass-card form-grid" data-form="split">
        <div class="field"><label for="split-total">총 투자 예정 금액</label><input id="split-total" name="totalAmount" type="number" min="0" step="10000" value="1000000" /></div>
        <div class="field"><span class="field-title">유형 선택</span>${radioGroup("mode", [{ value: "normal", label: "일반형" }, { value: "theme", label: "테마주형" }], "normal")}</div>
        <div class="form-actions"><button class="primary-button" type="submit">계산하기</button></div>
      </form>
      <div data-result></div>
    </section>
  `;

  app.querySelector("[data-form='split']").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const input = Object.fromEntries(new FormData(form).entries());
    const result = calculateSplitBuy(input);
    const extra = `
      <div class="split-amounts">
        <div class="amount-tile"><span>1차</span><strong>${formatCurrency(result.steps.first)}</strong></div>
        <div class="amount-tile"><span>2차</span><strong>${formatCurrency(result.steps.second)}</strong></div>
        <div class="amount-tile"><span>3차</span><strong>${formatCurrency(result.steps.third)}</strong></div>
        <div class="amount-tile"><span>예비현금</span><strong>${formatCurrency(result.steps.reserve)}</strong></div>
      </div>
    `;
    renderResult(app.querySelector("[data-result]"), "split", "분할매수 계산기", formatCurrency(input.totalAmount), result, extra);
  });
}

function renderRecords() {
  const records = readRecords();
  const patterns = summarizePatterns(records);
  app.innerHTML = `
    <section class="screen">
      ${screenHeader("기록 / 복기", "내가 왜 샀고, 왜 팔고 싶었고, 어떤 감정이 반복됐는지 봅니다.")}
      <article class="glass-card empty-state">이 화면은 전체 기록입니다. 방금 저장한 기록은 맨 위에 표시됩니다.</article>
      <article class="glass-card result-card">
        <div class="result-section">
          <h3>반복 신호</h3>
          ${
            patterns.length
              ? `<ul>${patterns.map((item) => `<li>${item.signal} · ${item.count}회</li>`).join("")}</ul>`
              : `<p>아직 반복 패턴을 분석할 기록이 없습니다.</p>`
          }
        </div>
      </article>
      <div class="record-list">
        ${
          records.length
            ? records
                .map(
                  (record) => `
                    <article class="glass-card record-item ${record.id === latestSavedId ? "latest-record" : ""}">
                      <p class="record-meta">
                        ${record.id === latestSavedId ? '<span class="saved-now">방금 저장됨</span>' : ""}
                        ${new Date(record.createdAt).toLocaleString("ko-KR")} · ${record.title}
                      </p>
                      <h3><span class="record-type">${record.title}</span>${record.inputSummary}</h3>
                      <p><strong>${record.result.judgment}</strong></p>
                      <p>${record.result.reason}</p>
                    </article>
                  `,
                )
                .join("")
            : `<article class="glass-card empty-state">저장된 기록이 없습니다. 체크 결과 화면에서 기록 저장을 누르면 여기에 쌓입니다.</article>`
        }
      </div>
    </section>
  `;
}

document.body.addEventListener("click", (event) => {
  const routeButton = event.target.closest("[data-route]");
  if (routeButton) {
    navigate(routeButton.dataset.route);
  }
});

renderHome();
