const KOOTAS = [
  { name: "Varna", max: 1, desc: "Spiritual and ego compatibility", topic: "values" },
  { name: "Vashya", max: 2, desc: "Mutual attraction and influence", topic: "attraction" },
  { name: "Tara", max: 3, desc: "Birth star harmony", topic: "timing" },
  { name: "Yoni", max: 4, desc: "Intimate and biological bond", topic: "intimacy" },
  { name: "Graha Maitri", max: 5, desc: "Mental and intellectual sync", topic: "communication" },
  { name: "Gana", max: 6, desc: "Temperament and nature match", topic: "personality" },
  { name: "Bhakoot", max: 7, desc: "Emotional and financial flow", topic: "finance" },
  { name: "Nadi", max: 8, desc: "Health and long-term harmony", topic: "family" }
];

let lastResult = null;
let radarChart = null;
let chatHistory = [];

function getElement(id) {
  return document.getElementById(id);
}

function updateStatusBanner(message) {
  const statusEl = getElement("apiStatus");
  if (statusEl) {
    statusEl.textContent = message;
    statusEl.className = "status-banner";
  }
}

function normalizeText(value) {
  return value
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function hashCode(str) {
  let hash = 5381;

  for (let i = 0; i < str.length; i += 1) {
    hash = ((hash << 5) + hash) + str.charCodeAt(i);
    hash &= hash;
  }

  return Math.abs(hash);
}

function deriveScores(d1, t1, p1, d2, t2, p2) {
  return KOOTAS.map((koota, index) => {
    const seed =
      `${d1}|${t1}|${p1.trim().toLowerCase()}|${d2}|${t2}|${p2.trim().toLowerCase()}|${index}`;
    return hashCode(seed) % (koota.max + 1);
  });
}

function barColor(ratio) {
  if (ratio >= 0.75) {
    return "#22c55e";
  }
  if (ratio >= 0.5) {
    return "#38bdf8";
  }
  if (ratio >= 0.3) {
    return "#fbbf24";
  }
  return "#f87171";
}

function ratingInfo(total) {
  if (total >= 30) {
    return { label: "Excellent Match", cls: "excellent" };
  }
  if (total >= 24) {
    return { label: "Good Compatibility", cls: "good" };
  }
  if (total >= 18) {
    return { label: "Average Compatibility", cls: "average" };
  }
  return { label: "Low Compatibility", cls: "low" };
}

function calculateCompatibility() {
  const d1 = getElement("dob1")?.value || "";
  const t1 = getElement("time1")?.value || "";
  const p1 = getElement("place1")?.value.trim() || "";
  const d2 = getElement("dob2")?.value || "";
  const t2 = getElement("time2")?.value || "";
  const p2 = getElement("place2")?.value.trim() || "";

  if (!d1 || !t1 || !p1 || !d2 || !t2 || !p2) {
    alert("Please fill in all birth details for both people.");
    return;
  }

  const scores = deriveScores(d1, t1, p1, d2, t2, p2);
  const total = scores.reduce((sum, score) => sum + score, 0);
  const pct = Math.round((total / 36) * 100);
  const rating = ratingInfo(total);

  lastResult = { scores, total, pct, rating, d1, t1, p1, d2, t2, p2 };
  chatHistory = [];

  const scoreTextEl = getElement("scoreText");
  if (scoreTextEl) {
    scoreTextEl.textContent = `Compatibility Score: ${total} / 36`;
  }

  const resultTextEl = getElement("resultText");
  if (resultTextEl) {
    resultTextEl.textContent = `${pct}% overall compatibility based on the generated Ashta-Koota score.`;
  }

  const progressBarEl = getElement("progressBar");
  if (progressBarEl) {
    progressBarEl.style.width = `${pct}%`;
  }

  const categoryEl = getElement("category");
  if (categoryEl) {
    categoryEl.innerHTML = `<span class="score-tag tag-${rating.cls}">${rating.label}</span>`;
  }

  renderKootaCards(scores);
  drawRadarChart(scores);

  const adviceEl = getElement("adviceText");
  if (adviceEl) {
    adviceEl.textContent = buildAdviceText(lastResult);
  }

  const chatboxEl = getElement("chatbox");
  if (chatboxEl) {
    chatboxEl.innerHTML = "";
    appendMessage(
      "bot",
      `Analysis complete. Type help to see commands, or ask about strongest, weakest, advice, communication, finance, or any koota by name.`
    );
  }

  updateStatusBanner("Offline chatbot loaded. Result-aware commands are ready.");
}

function renderKootaCards(scores) {
  const grid = getElement("kootaGrid");

  if (!grid) {
    return;
  }

  grid.innerHTML = "";

  KOOTAS.forEach((koota, index) => {
    const score = scores[index];
    const ratio = score / koota.max;
    const color = barColor(ratio);
    const card = document.createElement("div");

    card.className = "koota-card";
    card.innerHTML = `
      <div class="koota-name">${koota.name}</div>
      <div class="koota-desc">${koota.desc}</div>
      <div class="koota-bar-bg">
        <div class="koota-bar-fill" style="width: ${Math.round(ratio * 100)}%; background: ${color}; height: 100%;"></div>
      </div>
      <div class="koota-score" style="margin-top: 8px; color: ${color}; font-weight: 700;">
        ${score} / ${koota.max}
      </div>
    `;

    grid.appendChild(card);
  });
}

function drawRadarChart(scores) {
  const canvas = getElement("compatibilityChart");

  if (!canvas || typeof Chart === "undefined") {
    return;
  }

  if (radarChart) {
    radarChart.destroy();
  }

  const percentages = scores.map((score, index) => Math.round((score / KOOTAS[index].max) * 100));

  radarChart = new Chart(canvas, {
    type: "radar",
    data: {
      labels: KOOTAS.map((koota) => koota.name),
      datasets: [{
        label: "Score %",
        data: percentages,
        backgroundColor: "rgba(245, 158, 11, 0.14)",
        borderColor: "#f59e0b",
        borderWidth: 2,
        pointBackgroundColor: "#facc15",
        pointBorderColor: "#fff",
        pointRadius: 4,
        pointHoverRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          callbacks: {
            label(context) {
              return ` ${context.raw}%`;
            }
          }
        }
      },
      scales: {
        r: {
          min: 0,
          max: 100,
          ticks: {
            stepSize: 25,
            color: "#94a3b8",
            backdropColor: "transparent",
            font: {
              size: 10
            }
          },
          grid: {
            color: "rgba(255,255,255,0.08)"
          },
          angleLines: {
            color: "rgba(255,255,255,0.08)"
          },
          pointLabels: {
            color: "#cbd5e1",
            font: {
              size: 11
            }
          }
        }
      }
    }
  });
}

function getRankedKootas(result) {
  return KOOTAS.map((koota, index) => {
    const score = result.scores[index];
    const ratio = score / koota.max;
    return { ...koota, score, ratio };
  }).sort((left, right) => right.ratio - left.ratio || right.score - left.score);
}

function formatCommandHelp() {
  return CHATBOT_DATA.commandGroups
    .map((group) => `${group.title}: ${group.commands.join(", ")}`)
    .join("\n");
}

function renderWordBank(filter = "") {
  const container = getElement("wordbankGroups");
  if (!container) {
    return;
  }

  const normalizedFilter = normalizeText(filter);
  container.innerHTML = "";

  CHATBOT_DATA.commandGroups.forEach((group) => {
    const visibleCommands = group.commands.filter((command) => {
      if (!normalizedFilter) {
        return true;
      }
      return normalizeText(command).includes(normalizedFilter);
    });

    if (visibleCommands.length === 0) {
      return;
    }

    const groupEl = document.createElement("section");
    groupEl.className = "wordbank-group";

    const titleEl = document.createElement("h4");
    titleEl.textContent = group.title;
    groupEl.appendChild(titleEl);

    const descEl = document.createElement("p");
    descEl.textContent = group.description;
    groupEl.appendChild(descEl);

    const chipList = document.createElement("div");
    chipList.className = "chip-list";

    visibleCommands.forEach((command) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "word-chip";
      chip.textContent = command;
      chip.addEventListener("click", () => {
        const inputEl = getElement("userInput");
        if (!inputEl) {
          return;
        }
        inputEl.value = command;
        inputEl.focus();
      });
      chipList.appendChild(chip);
    });

    groupEl.appendChild(chipList);
    container.appendChild(groupEl);
  });

  if (!container.children.length) {
    const emptyEl = document.createElement("p");
    emptyEl.className = "wordbank-copy";
    emptyEl.textContent = "No matching words found. Try a broader search like score, advice, family, or nadi.";
    container.appendChild(emptyEl);
  }
}

function detectIntent(message) {
  const normalized = normalizeText(message);

  return CHATBOT_DATA.intents.find((intent) =>
    intent.triggers.some((trigger) => normalized.includes(normalizeText(trigger)))
  )?.name || null;
}

function getKootaNameFromMessage(message) {
  const lowered = normalizeText(message);
  return KOOTAS.find((koota) => lowered.includes(koota.name.toLowerCase()))?.name || null;
}

function buildSummaryText(result) {
  const strongest = getRankedKootas(result)[0];
  const weakest = getRankedKootas(result).slice(-1)[0];
  return `Score: ${result.total}/36 (${result.pct}%). Rating: ${result.rating.label}. Strongest area: ${strongest.name} at ${strongest.score}/${strongest.max}. Weakest area: ${weakest.name} at ${weakest.score}/${weakest.max}.`;
}

function buildAdviceText(result) {
  const ranked = getRankedKootas(result);
  const strongest = ranked[0];
  const weakest = ranked[ranked.length - 1];
  const secondWeakest = ranked[ranked.length - 2];

  return `This match lands at ${result.total}/36, which reads as ${result.rating.label.toLowerCase()}. Your best support shows up in ${strongest.name}, so lean on that strength when planning, bonding, and making decisions. The main growth area is ${weakest.name}, with ${secondWeakest.name} close behind, so steady communication, realistic expectations, and patience will matter most here.`;
}

function buildTopicAdvice(result, topic) {
  const byTopic = {
    communication: "Use calmer check-ins, repeat key points back, and make space for different thinking styles.",
    conflict: "Slow arguments down, avoid scorekeeping, and agree on one issue at a time before solving it.",
    emotions: "Focus on reassurance, emotional timing, and not treating every mood as a conflict.",
    intimacy: "Move with honesty and consent, and talk openly about comfort, affection, and pace.",
    finance: "Set shared expectations around spending, saving, and long-term plans early.",
    family: "Support routines, patience, and consistency instead of expecting instant harmony.",
    trust: "Be consistent, say what you mean, and let reliability build trust over time.",
    friendship: "Protect the friendship layer with appreciation, humor, and small acts of support."
  };

  const ranked = getRankedKootas(result);
  const related =
    ranked.find((item) => item.topic === topic) ||
    ranked[ranked.length - 1];

  return `${byTopic[topic]} In your current result, ${related.name} is the closest matching area at ${related.score}/${related.max}, so that is where extra attention will help most.`;
}

function buildKootaResponse(result, kootaName) {
  const index = KOOTAS.findIndex((koota) => koota.name === kootaName);
  const koota = KOOTAS[index];
  const score = result.scores[index];
  const ratio = score / koota.max;
  const details = CHATBOT_DATA.kootaHelp[koota.name.toLowerCase()];
  const status =
    ratio >= 0.75 ? "strong" :
    ratio >= 0.5 ? "fairly balanced" :
    ratio >= 0.3 ? "mixed" : "sensitive";
  const tip = ratio >= 0.5 ? details.strengthTip : details.weakTip;

  return `${koota.name} is about ${details.focus}. Your score here is ${score}/${koota.max}, so this area looks ${status}. ${tip}`;
}

function buildFallbackResponse(result) {
  const options = CHATBOT_DATA.fallbackPrompts;
  const index = chatHistory.length % options.length;
  return `${buildSummaryText(result)} ${options[index]}`;
}

function generateLocalChatResponse(message) {
  const cleaned = normalizeText(message);

  if (!cleaned) {
    return "Type a command like help, score, strongest, weakest, advice, or a koota name.";
  }

  const intent = detectIntent(cleaned);

  if (intent === "clear_chat") {
    const box = getElement("chatbox");
    if (box) {
      box.innerHTML = "";
    }
    appendMessage("bot", "Chat cleared. Type help to see the supported commands again.");
    return null;
  }

  if (!lastResult) {
    if (intent === "help" || intent === "usage") {
      return `${CHATBOT_DATA.noResultMessage}\n\n${formatCommandHelp()}`;
    }
    return CHATBOT_DATA.noResultMessage;
  }

  const directKoota = getKootaNameFromMessage(cleaned);
  if (directKoota) {
    return buildKootaResponse(lastResult, directKoota);
  }

  if (intent === "help") {
    return `Supported commands:\n${formatCommandHelp()}`;
  }

  if (intent === "usage") {
    return "Fill both birth detail cards, click Calculate Compatibility, then ask for score, strongest, weakest, advice, or any koota by name.";
  }

  if (intent === "summary") {
    return buildSummaryText(lastResult);
  }

  if (intent === "score") {
    return `The current score is ${lastResult.total}/36, which is ${lastResult.pct}% and falls under ${lastResult.rating.label}.`;
  }

  if (intent === "strongest") {
    const strongest = getRankedKootas(lastResult).slice(0, 3);
    return `Top strengths: ${strongest.map((item) => `${item.name} ${item.score}/${item.max}`).join(", ")}.`;
  }

  if (intent === "weakest") {
    const weakest = getRankedKootas(lastResult).slice(-3).reverse();
    return `Main growth areas: ${weakest.map((item) => `${item.name} ${item.score}/${item.max}`).join(", ")}.`;
  }

  if (intent === "advice") {
    return buildAdviceText(lastResult);
  }

  if (intent === "communication") {
    return buildTopicAdvice(lastResult, "communication");
  }

  if (intent === "conflict") {
    return buildTopicAdvice(lastResult, "conflict");
  }

  if (intent === "emotions") {
    return buildTopicAdvice(lastResult, "emotions");
  }

  if (intent === "intimacy") {
    return buildTopicAdvice(lastResult, "intimacy");
  }

  if (intent === "finance") {
    return buildTopicAdvice(lastResult, "finance");
  }

  if (intent === "family") {
    return buildTopicAdvice(lastResult, "family");
  }

  if (intent === "trust") {
    return buildTopicAdvice(lastResult, "trust");
  }

  if (intent === "friendship") {
    return buildTopicAdvice(lastResult, "friendship");
  }

  if (cleaned.includes("match") || cleaned.includes("compatible")) {
    return buildSummaryText(lastResult);
  }

  return buildFallbackResponse(lastResult);
}

function generateAdvice() {
  if (!lastResult) {
    alert("Please calculate compatibility first.");
    return;
  }

  const adviceEl = getElement("adviceText");
  if (adviceEl) {
    adviceEl.textContent = buildAdviceText(lastResult);
  }
}

function sendMessage() {
  const inputEl = getElement("userInput");

  if (!inputEl) {
    return;
  }

  const userText = inputEl.value.trim();
  if (!userText) {
    return;
  }

  inputEl.value = "";
  appendMessage("user", userText);

  const reply = generateLocalChatResponse(userText);
  chatHistory.push({ role: "user", content: userText });

  if (reply !== null) {
    chatHistory.push({ role: "assistant", content: reply });
    appendMessage("bot", reply);
  }
}

function appendMessage(sender, text, id = null) {
  const box = getElement("chatbox");
  if (!box) {
    return;
  }

  const message = document.createElement("div");
  message.className = `message ${sender === "user" ? "user" : "bot"}`;
  if (id) {
    message.id = id;
  }

  message.innerHTML = text.replace(/\n/g, "<br>");
  box.appendChild(message);
  box.scrollTop = box.scrollHeight;
}

function bindUi() {
  getElement("calculateBtn")?.addEventListener("click", calculateCompatibility);
  getElement("sendBtn")?.addEventListener("click", sendMessage);

  getElement("userInput")?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      sendMessage();
    }
  });

  getElement("wordbankSearch")?.addEventListener("input", (event) => {
    renderWordBank(event.target.value);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  bindUi();
  renderWordBank();
  updateStatusBanner("Offline chatbot loaded. No API key required.");

  const chatboxEl = getElement("chatbox");
  if (chatboxEl && chatboxEl.children.length === 0) {
    appendMessage(
      "bot",
      "Namaste! This chatbot is fully local now. Type help to see commands, then calculate compatibility and ask about score, strongest, weakest, advice, finance, family, or any koota."
    );
  }
});
