import { I18N } from "./i18n.js";
import { GOJUON_DATA, SENTENCE_QUESTIONS, VOCAB_QUESTIONS } from "./data.js";
import { toKatakana, toHiragana, tokenizeKana } from "./romaji.js";
import { isSoundEnabled, toggleSound, playSound, speakJapanese } from "./audio.js";

// --- 1. 日夜模式初始化（優先讀取使用者設定，否則跟隨系統深淺色） ---
const savedTheme = localStorage.getItem("hayakuchi_theme");
const systemPrefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
let currentTheme = savedTheme || (systemPrefersDark ? "dark" : "light");

function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("hayakuchi_theme", theme);
  document.getElementById("theme-toggle-btn").textContent = theme === "dark" ? "☀️" : "🌙";
}

document.getElementById("theme-toggle-btn").addEventListener("click", () => {
  applyTheme(currentTheme === "dark" ? "light" : "dark");
});

// --- 2. 持久化狀態與遊戲變數 ---
let currentLang = localStorage.getItem("hayakuchi_lang") || "zh";
let kanaStats = JSON.parse(localStorage.getItem("hayakuchi_kana_stats") || "{}");
let customQuestions = JSON.parse(localStorage.getItem("hayakuchi_custom_q") || "[]");
let selectedKanaSet = new Set(["あ", "い", "う", "え", "お"]);

let currentFilter = "ALL";
let currentGojuonTab = "seion";
let currentScript = "hiragana";

const GAME_DURATION = 60;
let isPlaying = false;
let timeLeft = GAME_DURATION;
let score = 0, combo = 0, maxCombo = 0, correctKeys = 0, missKeys = 0;
let missMap = {};
let timerId = null;
let activePool = [];
let currentIdx = 0, tokens = [], tokenIdx = 0;
let lastDrawnKana = "";
let currentQuestionObj = null;

// --- DOM 參照 ---
const elKanji = document.getElementById("kanji-display");
const elKana = document.getElementById("kana-display");
const elRomajiDone = document.getElementById("romaji-done");
const elRomajiTodo = document.getElementById("romaji-todo");
const elRomajiBox = document.getElementById("romaji-box");
const elMobileCatcher = document.getElementById("mobile-catcher");
const elMeaning = document.getElementById("meaning-display");
const elSourceNote = document.getElementById("source-note");
const elBadge = document.getElementById("level-badge");
const elTimer = document.getElementById("timer");
const elCombo = document.getElementById("combo");
const elScore = document.getElementById("score");
const elResultPanel = document.getElementById("result-panel");

// --- 1. 狀態初始化區塊加入詞彙勾選集合（預設全選） ---
const savedVocabSel = JSON.parse(localStorage.getItem("hayakuchi_vocab_sel") || "null");
let selectedVocabSet = new Set(
  Array.isArray(savedVocabSel) ? savedVocabSel : VOCAB_QUESTIONS.map((_, idx) => idx)
);

function saveVocabSelection() {
  localStorage.setItem("hayakuchi_vocab_sel", JSON.stringify(Array.from(selectedVocabSet)));
}

// --- 2. 詞彙列表渲染與互動 ---
function renderVocabList() {
  const dict = t();
  const grid = document.getElementById("vocab-list-grid");
  const counter = document.getElementById("vocab-selected-count");
  counter.textContent = dict.vocabSelectedFmt(selectedVocabSet.size, VOCAB_QUESTIONS.length);

  grid.innerHTML = VOCAB_QUESTIONS.map((item, idx) => {
    const isChecked = selectedVocabSet.has(idx);
    const meaningText = typeof item.meaning === "object" ? item.meaning[currentLang] : item.meaning;
    return `
      <div class="vocab-item ${isChecked ? "checked" : ""}" data-vocab-idx="${idx}">
        <div class="vocab-item-left">
          <input type="checkbox" ${isChecked ? "checked" : ""} aria-label="${item.kanji}" />
          <div style="min-width:0;">
            <div>
              <span class="vocab-word-main" lang="ja">${item.kanji}</span>
              ${item.kanji !== item.kana ? `<span class="vocab-word-kana" lang="ja">(${item.kana})</span>` : ""}
            </div>
            <div class="vocab-word-desc">${meaningText}</div>
          </div>
        </div>
        <button class="vocab-speak-mini" data-vocab-speak="${item.kanji}" title="朗讀">🔊</button>
      </div>`;
  }).join("");
}

document.getElementById("vocab-list-grid").addEventListener("click", (e) => {
  const speakBtn = e.target.closest("[data-vocab-speak]");
  if (speakBtn) {
    e.stopPropagation();
    speakJapanese(speakBtn.dataset.vocabSpeak);
    return;
  }
  const card = e.target.closest("[data-vocab-idx]");
  if (!card) return;
  const idx = Number(card.dataset.vocabIdx);
  selectedVocabSet.has(idx) ? selectedVocabSet.delete(idx) : selectedVocabSet.add(idx);
  saveVocabSelection();
  renderVocabList();
});

document.getElementById("select-all-vocab-btn").addEventListener("click", () => {
  VOCAB_QUESTIONS.forEach((_, idx) => selectedVocabSet.add(idx));
  saveVocabSelection();
  renderVocabList();
});

document.getElementById("clear-all-vocab-btn").addEventListener("click", () => {
  selectedVocabSet.clear();
  saveVocabSelection();
  renderVocabList();
});

// --- 3. 在 applyLanguage() 中同步更新詞彙列表語系 ---
// 在 applyLanguage() 結尾補上一行：
if (currentFilter === "詞彙特訓") renderVocabList();

// --- 4. 在分類切換監聽器中控制 vocab-panel 顯示與隱藏 ---
document.getElementById("level-filters").addEventListener("click", (e) => {
  if (!e.target.classList.contains("filter-btn")) return;
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  e.target.classList.add("active");
  currentFilter = e.target.dataset.level;

  const gojuonPanel = document.getElementById("gojuon-panel");
  const vocabPanel = document.getElementById("vocab-panel");

  gojuonPanel.style.display = currentFilter === "五十音特訓" ? "block" : "none";
  vocabPanel.style.display = currentFilter === "詞彙特訓" ? "block" : "none";

  if (currentFilter === "五十音特訓") renderGojuonContent();
  if (currentFilter === "詞彙特訓") renderVocabList();

  if (!isPlaying) applyLanguage();
  else startGame();
});

// --- 5. 在 startGame() 中只抽取「已勾選」的詞彙進入打字練習 ---
  } else if (currentFilter === "詞彙特訓") {
    const pickedPool = VOCAB_QUESTIONS.filter((_, idx) => selectedVocabSet.has(idx));
    if (pickedPool.length === 0) { alert(t().alertNoVocab); return; }
    activePool = [...pickedPool].sort(() => Math.random() - 0.5);
  }
function t() { return I18N[currentLang]; }

function getLevelDisplayName(rawLevel) {
  const map = {
    "五十音特訓": t().catGojuon.replace(/^[^\s]+\s/, ""),
    "詞彙特訓": t().catVocab.replace(/^[^\s]+\s/, ""),
    "經典入門": t().catEasy,
    "進階節奏": t().catMid,
    "魔王挑戰": t().catHard,
    "自訂題庫": t().catCustom
  };
  return map[rawLevel] || rawLevel;
}

function applyLanguage() {
  const dict = t();
  document.documentElement.lang = dict.htmlLang;
  document.getElementById("app-title").innerHTML = `⚡ <span lang="ja">早口言葉</span>${dict.titleSuffix}`;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (typeof dict[key] === "string") el.textContent = dict[key];
  });

  document.getElementById("sound-toggle-btn").textContent = isSoundEnabled() ? dict.soundOn : dict.soundOff;
  document.getElementById("start-btn").textContent = isPlaying ? dict.restartBtn : dict.startBtn;
  document.getElementById("in-kanji").placeholder = dict.phKanji;
  document.getElementById("in-kana").placeholder = dict.phKana;
  document.getElementById("in-meaning").placeholder = dict.phMeaning;

  document.querySelectorAll(".lang-btn").forEach(b => b.classList.toggle("active", b.dataset.lang === currentLang));

  if (!isPlaying && elResultPanel.style.display !== "block") {
    elBadge.textContent = getLevelDisplayName(currentFilter === "ALL" ? "經典入門" : currentFilter);
    elKanji.className = "kanji sys-msg";
    elKanji.removeAttribute("lang");
    elKanji.textContent = dict.idleTitle;
    elMeaning.textContent = dict.idleMeaning;
  } else if (isPlaying && currentQuestionObj) {
    renderCurrentQuestionMeta();
  }

  if (currentFilter === "五十音特訓") renderGojuonContent();
  renderCustomList();
}

// --- 五十音統計與渲染 ---
function saveKanaStats() {
  localStorage.setItem("hayakuchi_kana_stats", JSON.stringify(kanaStats));
  document.getElementById("mistake-count").textContent = getMistakeKanaList().length;
}

function getMistakeKanaList() {
  return Object.entries(kanaStats)
    .filter(([_, st]) => st.inMistakeList && st.miss > 0)
    .sort((a, b) => (a[1].correct / (a[1].correct + a[1].miss)) - (b[1].correct / (b[1].correct + b[1].miss)))
    .map(([k]) => k);
}

function getAccuracyDisplay(hira) {
  const st = kanaStats[hira];
  if (!st || (st.correct + st.miss) === 0) return { text: t().unpracticed, cls: "acc-none" };
  const acc = Math.round((st.correct / (st.correct + st.miss)) * 100);
  const cls = acc >= 90 ? "acc-high" : (acc >= 70 ? "acc-mid" : "acc-low");
  return { text: `${acc}%`, cls };
}

function renderGojuonContent() {
  const dict = t();
  const container = document.getElementById("gojuon-content");
  const actionsBar = document.getElementById("gojuon-actions");

  if (currentGojuonTab === "mistake") {
    actionsBar.style.display = "none";
    const mistakes = getMistakeKanaList();
    if (mistakes.length === 0) {
      container.innerHTML = `<div style="padding:20px; text-align:center; color:var(--muted);">${dict.noMistakes}</div>`;
      return;
    }
    container.innerHTML = `
      <div class="mistake-list">
        ${mistakes.map(hira => {
          const st = kanaStats[hira];
          const total = st.correct + st.miss;
          const acc = Math.round((st.correct / total) * 100);
          const label = currentScript === "katakana" ? toKatakana(hira) : (currentScript === "both" ? `${hira}/${toKatakana(hira)}` : hira);
          return `
            <div class="mistake-card">
              <div class="m-info"><b lang="ja">${label}</b><div class="m-meta">${dict.mistakeAccFmt(acc, st.miss, total)}</div></div>
              <button class="remove-mistake-btn" data-remove-kana="${hira}">${dict.removeBtn}</button>
            </div>`;
        }).join("")}
      </div>`;
    return;
  }

  actionsBar.style.display = "flex";
  const tableData = GOJUON_DATA[currentGojuonTab];
  let html = `<div class="kana-table-wrap"><table class="kana-grid-table"><thead><tr><th class="corner">${dict.cornerHeader}</th>`;
  tableData.cols.forEach((colChar, cIdx) => {
    html += `<th data-col="${cIdx}"><span lang="ja">${colChar}</span>${dict.colSuffix}</th>`;
  });
  html += `</tr></thead><tbody>`;

  tableData.rows.forEach((rowObj, rIdx) => {
    html += `<tr><th data-row="${rIdx}"><span lang="ja">${rowObj.key}</span>${dict.rowSuffix}</th>`;
    rowObj.items.forEach(hira => {
      if (!hira) {
        html += `<td class="kana-cell empty"></td>`;
      } else {
        const isSel = selectedKanaSet.has(hira) ? "selected" : "";
        const disp = currentScript === "katakana" ? toKatakana(hira) : (currentScript === "both" ? `${hira}/${toKatakana(hira)}` : hira);
        const accInfo = getAccuracyDisplay(hira);
        html += `<td class="kana-cell ${isSel}" data-kana="${hira}"><span class="k-char" lang="ja">${disp}</span><span class="k-acc ${accInfo.cls}">${accInfo.text}</span></td>`;
      }
    });
    html += `</tr>`;
  });
  container.innerHTML = html + `</tbody></table></div>`;
}

document.getElementById("gojuon-content").addEventListener("click", (e) => {
  const removeBtn = e.target.closest("[data-remove-kana]");
  if (removeBtn) {
    const hira = removeBtn.dataset.removeKana;
    if (kanaStats[hira]) { kanaStats[hira].inMistakeList = false; saveKanaStats(); renderGojuonContent(); }
    return;
  }
  const cell = e.target.closest("[data-kana]");
  if (cell) {
    const hira = cell.dataset.kana;
    selectedKanaSet.has(hira) ? selectedKanaSet.delete(hira) : selectedKanaSet.add(hira);
    renderGojuonContent();
    return;
  }
  const rowTh = e.target.closest("[data-row]");
  if (rowTh) {
    const items = GOJUON_DATA[currentGojuonTab].rows[rowTh.dataset.row].items.filter(Boolean);
    const allSel = items.every(k => selectedKanaSet.has(k));
    items.forEach(k => allSel ? selectedKanaSet.delete(k) : selectedKanaSet.add(k));
    renderGojuonContent();
    return;
  }
  const colTh = e.target.closest("[data-col]");
  if (colTh) {
    const items = GOJUON_DATA[currentGojuonTab].rows.map(r => r.items[colTh.dataset.col]).filter(Boolean);
    const allSel = items.every(k => selectedKanaSet.has(k));
    items.forEach(k => allSel ? selectedKanaSet.delete(k) : selectedKanaSet.add(k));
    renderGojuonContent();
  }
});

// --- 出題與遊戲流程 ---
function buildGojuonQuestion() {
  const candidates = currentGojuonTab === "mistake" ? getMistakeKanaList() : Array.from(selectedKanaSet);
  let chosen = candidates[Math.floor(Math.random() * candidates.length)];
  if (candidates.length > 1 && chosen === lastDrawnKana) {
    const others = candidates.filter(k => k !== lastDrawnKana);
    chosen = others[Math.floor(Math.random() * others.length)];
  }
  lastDrawnKana = chosen;
  const displayChar = currentScript === "hiragana" ? chosen : (currentScript === "katakana" ? toKatakana(chosen) : (Math.random() < 0.5 ? chosen : toKatakana(chosen)));
  return {
    isGojuon: true,
    level: currentGojuonTab === "mistake" ? t().tabMistake : "五十音特訓",
    kanji: displayChar,
    kana: chosen
  };
}

function renderCurrentQuestionMeta() {
  const q = currentQuestionObj;
  elBadge.textContent = q.isGojuon ? (currentGojuonTab === "mistake" ? t().tabMistake : getLevelDisplayName("五十音特訓")) : getLevelDisplayName(q.level);
  if (q.level === "詞彙特訓") elBadge.className = "badge vocab";
  else if (q.isGojuon) elBadge.className = "badge kana-mode";
  else elBadge.className = "badge";

  if (q.isGojuon) {
    elMeaning.textContent = t().gojuonPracticeDesc(getAccuracyDisplay(q.kana).text);
    elSourceNote.textContent = currentScript === "both" ? t().gojuonBothSource(q.kana, toKatakana(q.kana)) : "";
  } else {
    elMeaning.textContent = typeof q.meaning === "object" ? q.meaning[currentLang] : (q.meaning || t().customDefaultMeaning);
    elSourceNote.textContent = q.source ? (typeof q.source === "object" ? q.source[currentLang] : q.source) : "";
  }
}

function loadQuestion(idx) {
  currentQuestionObj = currentFilter === "五十音特訓" ? buildGojuonQuestion() : activePool[idx % activePool.length];
  elKanji.className = "kanji";
  elKanji.setAttribute("lang", "ja");
  elKanji.textContent = currentQuestionObj.kanji;
  renderCurrentQuestionMeta();
  tokens = tokenizeKana(currentQuestionObj.kana);
  tokenIdx = 0;
  renderProgress();
}

function renderProgress() {
  elKana.innerHTML = tokens.map((t, idx) => idx < tokenIdx ? `<span class="done">${t.kana}</span>` : t.kana).join("");
  let doneStr = "", todoStr = "";
  tokens.forEach((t, idx) => {
    if (idx < tokenIdx) doneStr += t.typed;
    else if (idx === tokenIdx) {
      doneStr += t.typed;
      const activeOpt = t.options.find(o => o.startsWith(t.typed)) || t.options[0];
      todoStr += activeOpt.slice(t.typed.length);
    } else todoStr += t.options[0];
  });
  elRomajiDone.textContent = doneStr;
  elRomajiTodo.textContent = todoStr;
}

function startGame() {

// startGame() 內的 pool 取得邏輯：
  
  if (currentFilter === "五十音特訓") {
    const candidates = currentGojuonTab === "mistake" ? getMistakeKanaList() : Array.from(selectedKanaSet);
    if (candidates.length === 0) { alert(t().alertNoKana); return; }
  } else {
    const pool = currentFilter === "詞彙特訓" ? VOCAB_QUESTIONS
      : (currentFilter === "自訂題庫" ? customQuestions
      : (currentFilter === "ALL" ? [...SENTENCE_QUESTIONS, ...customQuestions] : SENTENCE_QUESTIONS.filter(q => q.level === currentFilter)));
    if (pool.length === 0) { alert(t().alertNoPool); return; }
    activePool = [...pool].sort(() => Math.random() - 0.5);
  }

  isPlaying = true;
  timeLeft = GAME_DURATION;
  score = combo = maxCombo = correctKeys = missKeys = currentIdx = 0;
  missMap = {};
  lastDrawnKana = "";

  elResultPanel.style.display = "none";
  document.getElementById("start-btn").textContent = t().restartBtn;
  updateStats();
  loadQuestion(currentIdx);

  // 自動聚焦以喚起手機軟鍵盤
  elMobileCatcher.focus();

  clearInterval(timerId);
  timerId = setInterval(() => {
    timeLeft--;
    elTimer.textContent = timeLeft;
    if (timeLeft <= 0) endGame();
  }, 1000);
}

function endGame() {
  isPlaying = false;
  clearInterval(timerId);
  elMobileCatcher.blur();
  playSound("clear");
  saveKanaStats();
  if (currentFilter === "五十音特訓") renderGojuonContent();

  const dict = t();
  const elapsed = Math.max(1, GAME_DURATION - timeLeft);
  const kpm = Math.round((correctKeys / elapsed) * 60);
  const totalKeys = correctKeys + missKeys;
  const accuracy = totalKeys === 0 ? 100 : Math.round((correctKeys / totalKeys) * 100);

  document.getElementById("res-score").textContent = score;
  document.getElementById("res-kpm").textContent = kpm;
  document.getElementById("res-acc").textContent = `${accuracy}%`;
  document.getElementById("res-max-combo").textContent = maxCombo;

  const sortedMiss = Object.entries(missMap).sort((a, b) => b[1] - a[1]).slice(0, 5);
  document.getElementById("res-weak-kana").innerHTML = sortedMiss.length === 0
    ? dict.resPerfect
    : `${dict.resWeakPrefix}${sortedMiss.map(([k, c]) => `<span class="weak-tag" lang="ja">${k} (${c}${dict.timesUnit})</span>`).join("")}`;

  elBadge.textContent = dict.resBadge;
  elBadge.className = "badge";
  elKanji.className = "kanji";
  elKanji.setAttribute("lang", "ja");
  elKanji.textContent = "お疲れ様でした！";
  elKana.textContent = dict.resSub;
  elSourceNote.textContent = elRomajiDone.textContent = "";
  elRomajiTodo.textContent = "PRESS SPACE TO PLAY AGAIN";
  elResultPanel.style.display = "block";
}

function updateStats() {
  elTimer.textContent = timeLeft;
  elCombo.textContent = combo;
  elScore.textContent = score;
}

function recordKanaResult(tokenKana, isCorrect) {
  const baseKana = tokenKana.startsWith("っ") && tokenKana.length > 1 ? tokenKana.slice(1) : tokenKana;
  if (!kanaStats[baseKana]) kanaStats[baseKana] = { correct: 0, miss: 0, inMistakeList: false };
  isCorrect ? kanaStats[baseKana].correct++ : (kanaStats[baseKana].miss++, kanaStats[baseKana].inMistakeList = true);
}

// --- 核心字元輸入處理（桌機實體鍵盤 & 手機軟鍵盤共用） ---
function processTypedChar(rawChar) {
  if (!isPlaying || !/[a-zA-Z\-,.\/\[\]]/.test(rawChar)) return;
  const char = rawChar.toLowerCase();
  const currentToken = tokens[tokenIdx];
  const prevToken = tokenIdx > 0 ? tokens[tokenIdx - 1] : null;

  if (char === "n" && prevToken && prevToken.kana === "ん" && prevToken.typed === "n") {
    prevToken.typed = "nn";
    playSound("type");
    correctKeys++; combo++; if (combo > maxCombo) maxCombo = combo; score += 5;
    renderProgress(); updateStats();
    return;
  }

  const candidate = currentToken.typed + char;
  const matched = currentToken.options.filter(opt => opt.startsWith(candidate));

  if (matched.length > 0) {
    playSound("type");
    currentToken.typed = candidate;
    correctKeys++; combo++; if (combo > maxCombo) maxCombo = combo;
    score += 10 + Math.floor(combo / 10) * 5;

    if (matched.includes(candidate)) {
      recordKanaResult(currentToken.kana, true);
      tokenIdx++;
      if (tokenIdx >= tokens.length) {
        playSound("clear");
        score += (currentFilter === "詞彙特訓" || currentFilter === "五十音特訓") ? 40 : 100;
        currentIdx++; loadQuestion(currentIdx); updateStats();
        return;
      }
    }
    renderProgress();
  } else {
    playSound("error");
    missKeys++; combo = 0;
    missMap[currentToken.kana] = (missMap[currentToken.kana] || 0) + 1;
    recordKanaResult(currentToken.kana, false);
    saveKanaStats();
    elRomajiBox.classList.remove("shake");
    void elRomajiBox.offsetWidth;
    elRomajiBox.classList.add("shake");
  }
  updateStats();
}

// 桌機實體鍵盤監聽（排除 mobile-catcher 避免重複觸發）
window.addEventListener("keydown", (e) => {
  if (document.activeElement.tagName === "INPUT" && document.activeElement.id !== "mobile-catcher") return;
  if (e.code === "Escape" && isPlaying) { endGame(); return; }
  if (e.code === "Space" && !isPlaying) { e.preventDefault(); startGame(); return; }
  if (document.activeElement.id === "mobile-catcher") return;
  if (e.key.length === 1) processTypedChar(e.key);
});

// 手機軟鍵盤 input 事件監聽
elMobileCatcher.addEventListener("input", (e) => {
  const val = e.target.value;
  if (val) {
    for (const ch of val) processTypedChar(ch);
    e.target.value = "";
  }
});

elRomajiBox.addEventListener("click", () => elMobileCatcher.focus());

// --- UI 控制項綁定 ---
document.getElementById("lang-switch").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-lang]");
  if (!btn) return;
  currentLang = btn.dataset.lang;
  localStorage.setItem("hayakuchi_lang", currentLang);
  applyLanguage();
});

document.getElementById("level-filters").addEventListener("click", (e) => {
  if (!e.target.classList.contains("filter-btn")) return;
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  e.target.classList.add("active");
  currentFilter = e.target.dataset.level;
  const panel = document.getElementById("gojuon-panel");
  panel.style.display = currentFilter === "五十音特訓" ? "block" : "none";
  if (currentFilter === "五十音特訓") renderGojuonContent();
  if (!isPlaying) applyLanguage();
  else startGame();
});

document.getElementById("gojuon-tabs").addEventListener("click", (e) => {
  const btn = e.target.closest(".gtab-btn");
  if (!btn) return;
  document.querySelectorAll(".gtab-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  currentGojuonTab = btn.dataset.gtab;
  renderGojuonContent();
});

document.getElementById("script-switch").addEventListener("click", (e) => {
  if (!e.target.classList.contains("script-btn")) return;
  document.querySelectorAll(".script-btn").forEach(b => b.classList.remove("active"));
  e.target.classList.add("active");
  currentScript = e.target.dataset.script;
  renderGojuonContent();
});

document.getElementById("select-all-kana-btn").addEventListener("click", () => {
  GOJUON_DATA[currentGojuonTab].rows.forEach(r => r.items.filter(Boolean).forEach(k => selectedKanaSet.add(k)));
  renderGojuonContent();
});

document.getElementById("clear-all-kana-btn").addEventListener("click", () => {
  GOJUON_DATA[currentGojuonTab].rows.forEach(r => r.items.filter(Boolean).forEach(k => selectedKanaSet.delete(k)));
  renderGojuonContent();
});

document.getElementById("reset-kana-stats-btn").addEventListener("click", () => {
  if (confirm(t().confirmReset)) { kanaStats = {}; saveKanaStats(); renderGojuonContent(); }
});

document.getElementById("sound-toggle-btn").addEventListener("click", (e) => {
  e.target.textContent = toggleSound() ? t().soundOn : t().soundOff;
});

document.getElementById("custom-toggle-btn").addEventListener("click", () => {
  const panel = document.getElementById("custom-panel");
  panel.style.display = panel.style.display === "block" ? "none" : "block";
  renderCustomList();
});

function renderCustomList() {
  const dict = t();
  const listEl = document.getElementById("custom-list");
  listEl.innerHTML = customQuestions.length === 0
    ? `<div style="color:var(--muted);font-size:0.85rem;padding:8px;">${dict.noCustomItems}</div>`
    : customQuestions.map((q, idx) => `<div class="custom-item"><div><b lang="ja">${q.kanji}</b> <span class="ja-kana" lang="ja" style="color:var(--muted)">(${q.kana})</span></div><button class="del-btn" data-del-q="${idx}">${dict.delBtn}</button></div>`).join("");
}

document.getElementById("custom-list").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-del-q]");
  if (!btn) return;
  customQuestions.splice(btn.dataset.delQ, 1);
  localStorage.setItem("hayakuchi_custom_q", JSON.stringify(customQuestions));
  renderCustomList();
});

document.getElementById("add-q-btn").addEventListener("click", () => {
  const kanjiInput = document.getElementById("in-kanji");
  const kanaInput = document.getElementById("in-kana");
  const meaningInput = document.getElementById("in-meaning");
  const rawKana = toHiragana(kanaInput.value.trim()).replace(/[\s！？]/g, "");
  if (!rawKana) { alert(t().alertEmptyInput); return; }

  customQuestions.push({ level: "自訂題庫", kanji: kanjiInput.value.trim() || rawKana, kana: rawKana, meaning: meaningInput.value.trim() });
  localStorage.setItem("hayakuchi_custom_q", JSON.stringify(customQuestions));
  kanjiInput.value = kanaInput.value = meaningInput.value = "";
  renderCustomList();
});

document.getElementById("start-btn").addEventListener("click", startGame);
document.getElementById("speak-btn").addEventListener("click", () => speakJapanese(elKanji.textContent));
document.getElementById("skip-btn").addEventListener("click", () => {
  if (!isPlaying) return;
  combo = 0; currentIdx++; loadQuestion(currentIdx); updateStats();
});

// 初始化
applyTheme(currentTheme);
saveKanaStats();
applyLanguage();
