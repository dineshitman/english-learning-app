const STORAGE_KEY = "englishLearningProgress";

let currentLevel = null;
let currentExercise = 0;
let matchState = { selected: null, matched: new Set() };

function getProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveProgress(levelId) {
  const p = getProgress();
  p[levelId] = true;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
  updateProgressBadge();
}

function updateProgressBadge() {
  const p = getProgress();
  const done = LEVELS.filter((l) => p[l.id]).length;
  const pct = Math.round((done / LEVELS.length) * 100);
  document.getElementById("progressBadge").textContent = `${pct}% complete (${done}/${LEVELS.length})`;
}

function renderHome() {
  const p = getProgress();
  const renderCard = (level) => {
    const done = p[level.id];
    const poorviTag = level.poorvi
      ? `<span class="poorvi-tag">${level.poorvi.currentSchool ? "⭐ School Ch.1" : `Poorvi U${level.poorvi.unit} Ch${level.poorvi.chapter}`}</span>`
      : "";
    const schoolClass = level.poorvi?.currentSchool ? " current-school" : "";
    return `
      <div class="level-card${done ? " done" : ""}${schoolClass}" data-level="${level.id}">
        <div class="level-num">${done ? "✓" : level.id}</div>
        <div class="level-info">
          <h3>${level.title} ${poorviTag}</h3>
          <p>${level.goal}</p>
          <p class="tel">${level.titleTel} — ${level.goalTel}</p>
        </div>
      </div>`;
  };

  document.getElementById("levelsGrid1").innerHTML = LEVELS.filter((l) => l.id <= 5).map(renderCard).join("");
  document.getElementById("levelsGrid2").innerHTML = LEVELS.filter((l) => l.id >= 6 && l.id <= 10).map(renderCard).join("");
  document.getElementById("levelsGrid3").innerHTML = LEVELS.filter((l) => l.id >= 11).map(renderCard).join("");

  document.querySelectorAll(".level-card").forEach((card) => {
    card.addEventListener("click", () => openLevel(Number(card.dataset.level)));
  });
}

function speak(text) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-IN";
  u.rate = 0.82;
  window.speechSynthesis.speak(u);
}

const WORD_ICONS = {
  "wake up": "🌅", brush: "🪥", breakfast: "🍳", school: "🏫", study: "📖",
  teacher: "👩‍🏫", friend: "👫", book: "📕", write: "✏️", read: "📚",
  eat: "🍽️", drink: "💧", play: "⚽", homework: "📝", sleep: "😴",
  happy: "😊", tired: "😫", morning: "🌄", evening: "🌆", today: "📅",
  question: "❓", answer: "✅", understand: "💡", explain: "🗣️",
  difficult: "😓", easy: "👍", practice: "🔁", sentence: "💬", paragraph: "📄",
  king: "👑", queen: "👸", poem: "📜", court: "🏛️", palace: "🏰",
  quarrel: "😠", yawn: "🥱", clever: "🧠", seed: "🌱", harvest: "🌾",
  laugh: "😂", apologise: "🙏", wisdom: "🦉", wit: "😄", disrespect: "🚫",
  resolve: "🤝", tradition: "🎭", bond: "❤️", meaning: "🔤", lesson: "📗",
  exam: "📋", help: "🆘", learn: "🎓", remember: "🧠", forget: "❌",
  correct: "✔️", wrong: "✖️", again: "🔂", slowly: "🐢"
};

function showView(name) {
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  document.getElementById(name === "home" ? "homeView" : "lessonView").classList.add("active");
}

function openLevel(id) {
  currentLevel = LEVELS.find((l) => l.id === id);
  currentExercise = 0;
  matchState = { selected: null, matched: new Set() };
  document.getElementById("levelTag").textContent = `Level ${id} of ${LEVELS.length}`;
  document.getElementById("lessonTitle").textContent = currentLevel.title;
  document.getElementById("lessonGoal").textContent = `${currentLevel.goal} | ${currentLevel.goalTel}`;
  showView("lesson");
  renderExercise();
}

function renderExercise() {
  const ex = currentLevel.exercises[currentExercise];
  const container = document.getElementById("lessonContent");
  document.getElementById("exerciseCounter").textContent =
    `Exercise ${currentExercise + 1} of ${currentLevel.exercises.length}`;
  document.getElementById("prevExercise").disabled = currentExercise === 0;

  const nextBtn = document.getElementById("nextExercise");
  if (currentExercise === currentLevel.exercises.length - 1) {
    nextBtn.textContent = "Finish Level ✓";
  } else {
    nextBtn.textContent = "Next →";
  }

  let html = `<div class="exercise-card"><h3>Exercise ${currentExercise + 1}</h3>`;
  html += `<div class="instruction">${ex.instruction}<span class="tel">${ex.instructionTel}</span></div>`;

  switch (ex.type) {
    case "words":
      html += `<div class="sentence-important-banner">
        <strong>⭐ Sentences are VERY important!</strong>
        Read the yellow box on each card — word + sentence together.
        <span class="tel-banner">వాక్యం చాలా ముఖ్యం! ప్రతి card లో yellow box చదవండి.</span>
      </div>`;
      html += `<div class="word-grid">${renderWords(ex.words)}</div>`;
      break;
    case "match":
      html += renderMatch(ex.pairs);
      break;
    case "info":
      html += ex.content;
      break;
    case "build":
      html += renderBuild(ex);
      break;
    case "frames":
      html += renderFrames(ex.frames);
      break;
    case "fill":
      html += renderFill(ex.items);
      break;
    case "passage":
      html += renderPassage(ex);
      break;
    case "write":
      html += renderWrite(ex);
      break;
    case "readlines":
      html += renderReadlines(ex.lines);
      break;
    case "copywrite":
      html += renderCopywrite(ex.items);
      break;
  }

  html += `<div class="feedback" id="feedback"></div></div>`;
  container.innerHTML = html;
  bindExerciseEvents(ex);
}

function renderWords(words) {
  return words.map((w) => {
    const icon = w.icon || WORD_ICONS[w.en] || "📌";
    const exTel = w.exTel ? `<div class="word-example-tel">${w.exTel}</div>` : "";
    return `
    <div class="word-card">
      <div class="word-card-top">
        <div class="word-icon" aria-hidden="true">${icon}</div>
        <div class="word-main">
          <div class="word-label">English word</div>
          <div class="word-row">
            <div class="word-en">${w.en}</div>
            <button type="button" class="speak-btn" data-speak="${w.en.replace(/"/g, "&quot;")}" title="Hear word">🔊</button>
          </div>
          <div class="word-label" style="margin-top:0.65rem">Telugu అర్థం</div>
          <div class="word-tel">${w.tel}</div>
        </div>
      </div>
      <div class="word-sentence-box">
        <div class="word-sentence-label">📝 Example sentence — read this aloud!</div>
        <div class="word-example">${w.ex}</div>
        ${exTel}
        <div class="word-sentence-actions">
          <button type="button" class="speak-btn speak-btn-lg" data-speak="${w.ex.replace(/"/g, "&quot;")}">🔊 Hear sentence</button>
        </div>
      </div>
    </div>`;
  }).join("");
}

function renderMatch(pairs) {
  const shuffledEn = [...pairs].sort(() => Math.random() - 0.5);
  const shuffledTel = [...pairs].sort(() => Math.random() - 0.5);
  return `
    <p style="margin-bottom:0.75rem;font-size:0.9rem;color:var(--muted)">English → Telugu matching</p>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem">
      <div id="matchEn">${shuffledEn.map((p, i) =>
        `<div class="match-item" data-side="en" data-idx="${i}" data-pair="${p.en}">${p.en}</div>`).join("")}</div>
      <div id="matchTel">${shuffledTel.map((p, i) =>
        `<div class="match-item" data-side="tel" data-idx="${i}" data-pair="${p.en}">${p.tel}</div>`).join("")}</div>
    </div>
    <button class="btn btn-check" id="checkMatch" style="display:none">Check matches</button>`;
}

function renderBuild(ex) {
  const shuffled = [...ex.words].sort(() => Math.random() - 0.5);
  return `
    <div class="sentence-area" id="sentenceArea"><span style="color:var(--muted)">Click words below...</span></div>
    <div class="sentence-builder" id="wordBank">
      ${shuffled.map((w, i) => `<span class="word-chip" data-word="${w}" data-idx="${i}">${w}</span>`).join("")}
    </div>
    <button class="btn btn-check" id="checkBuild">Check sentence</button>
    <button class="btn btn-secondary" id="resetBuild" style="margin-left:0.5rem">Reset</button>`;
}

function renderFrames(frames) {
  return `<div class="sentence-starters"><ol>${frames.map((f) =>
    `<li><strong>${f.en}</strong><br><span style="color:var(--telugu);font-size:0.88rem">${f.tel}</span></li>`).join("")}</ol></div>`;
}

function renderFill(items) {
  return items.map((item, i) => {
    const parts = item.text.split("_____");
    return `<p style="margin-bottom:0.75rem;line-height:2">${parts[0]}<input class="blank-input" data-answer="${item.answer.toLowerCase()}" data-idx="${i}" placeholder="..."> ${parts[1] || ""}
      <span style="font-size:0.82rem;color:var(--telugu);display:block">Hint: ${item.hint}</span></p>`;
  }).join("") + `<button class="btn btn-check" id="checkFill">Check answers</button>`;
}

function renderPassage(ex) {
  let html = `<h4 style="margin-bottom:0.5rem">${ex.title}</h4><div class="passage">${ex.text}</div>`;
  ex.questions.forEach((q, i) => {
    html += `<div class="question-block" data-qidx="${i}">
      <div class="q-text">${i + 1}. ${q.q}</div>
      <div class="q-tel">${q.qTel}</div>`;
    if (q.type === "mcq") {
      html += `<div class="options">${q.options.map((o) =>
        `<label class="option-label"><input type="radio" name="q${i}" value="${o}"> ${o}</label>`).join("")}</div>`;
    } else {
      html += `<input class="blank-input" style="width:100%;max-width:400px" data-short-answer="${q.answer.toLowerCase()}" placeholder="Type your answer...">`;
    }
    html += `</div>`;
  });
  html += `<button class="btn btn-check" id="checkPassage">Check answers</button>`;
  return html;
}

function renderWrite(ex) {
  return `
    <div class="sentence-starters"><strong>Sentence starters (use these!):</strong><ul>
      ${ex.starters.map((s) => `<li>${s}</li>`).join("")}
    </ul></div>
    <textarea class="write-area" id="writeArea" placeholder="Start writing here... / ఇక్కడ రాయండి..."></textarea>
    <p style="font-size:0.85rem;color:var(--muted);margin-top:0.5rem">Minimum ${ex.minWords} words. Don't copy the sample — write YOUR own!</p>
    <button class="btn btn-check" id="checkWrite">Check my writing</button>
    <details style="margin-top:1rem"><summary style="cursor:pointer;color:var(--primary)">Show sample answer (only after you try!)</summary>
      <p style="margin-top:0.5rem;font-style:italic;color:var(--muted)">${ex.sample}</p></details>`;
}

function renderReadlines(lines) {
  return `<div class="readlines-list">${lines.map((line, i) => `
    <div class="readline-card" data-idx="${i}">
      <div class="readline-num">${i + 1}</div>
      <div class="readline-body">
        <div class="readline-en">
          ${line.en}
          <button type="button" class="speak-btn" data-speak="${line.en.replace(/"/g, "&quot;")}">🔊 Hear</button>
        </div>
        <div class="readline-tel">${line.tel}</div>
      </div>
    </div>`).join("")}</div>
    <p class="solo-tip">✅ After all lines: close the page and tell someone 3 sentences from memory.</p>`;
}

function renderCopywrite(items) {
  return items.map((item, i) => `
    <div class="copywrite-block" data-idx="${i}">
      <p><strong>Copy:</strong> ${item.base}</p>
      <p class="copy-hint">${item.hint}</p>
      <textarea class="write-area copy-area" rows="2" placeholder="Type your new sentence here..."></textarea>
    </div>`).join("") +
    `<button class="btn btn-check" id="checkCopywrite">Check my sentences</button>`;
}

function bindExerciseEvents(ex) {
  document.querySelectorAll(".speak-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      speak(btn.dataset.speak);
    });
  });
  if (ex.type === "match") bindMatch();
  if (ex.type === "build") bindBuild(ex);
  if (ex.type === "fill") bindFill();
  if (ex.type === "passage") bindPassage(ex);
  if (ex.type === "write") bindWrite(ex);
  if (ex.type === "copywrite") bindCopywrite(ex);
}

function bindMatch() {
  matchState = { selected: null, matched: new Set(), pairs: {} };
  document.querySelectorAll(".match-item").forEach((el) => {
    el.addEventListener("click", () => {
      if (el.classList.contains("correct")) return;
      const side = el.dataset.side;
      if (!matchState.selected) {
        matchState.selected = { el, side, pair: el.dataset.pair };
        el.classList.add("selected");
      } else if (matchState.selected.side === side) {
        matchState.selected.el.classList.remove("selected");
        matchState.selected = { el, side, pair: el.dataset.pair };
        el.classList.add("selected");
      } else {
        const first = matchState.selected;
        first.el.classList.remove("selected");
        if (first.pair === el.dataset.pair) {
          first.el.classList.add("correct");
          el.classList.add("correct");
          matchState.matched.add(first.pair);
          showFeedback("success", `Correct! ${first.pair} ✓`);
          if (matchState.matched.size === document.querySelectorAll("#matchEn .match-item").length) {
            showFeedback("success", "All matched! Great job! అద్భుతం!");
          }
        } else {
          first.el.classList.add("wrong");
          el.classList.add("wrong");
          setTimeout(() => {
            first.el.classList.remove("wrong", "selected");
            el.classList.remove("wrong", "selected");
          }, 800);
          showFeedback("error", "Not a match. Try again! మళ్ళీ try చేయండి!");
        }
        matchState.selected = null;
      }
    });
  });
}

function bindBuild(ex) {
  const area = document.getElementById("sentenceArea");
  const built = [];

  document.querySelectorAll("#wordBank .word-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      if (chip.classList.contains("used")) return;
      chip.classList.add("used");
      built.push(chip.dataset.word);
      if (area.querySelector("span[style]")) area.innerHTML = "";
      const span = document.createElement("span");
      span.className = "word-chip";
      span.textContent = chip.dataset.word;
      span.style.cursor = "pointer";
      span.title = "Click to remove";
      span.addEventListener("click", () => {
        const idx = built.indexOf(chip.dataset.word);
        if (idx > -1) built.splice(idx, 1);
        span.remove();
        chip.classList.remove("used");
        if (built.length === 0) area.innerHTML = '<span style="color:var(--muted)">Click words below...</span>';
      });
      area.appendChild(span);
    });
  });

  document.getElementById("checkBuild").addEventListener("click", () => {
    const attempt = built.join(" ");
    const ok = attempt.toLowerCase() === ex.answer.toLowerCase();
    showFeedback(ok ? "success" : "error",
      ok ? "Perfect sentence! ✓" : `Not quite. Correct: "${ex.answer}". Try again!`);
  });

  document.getElementById("resetBuild").addEventListener("click", () => {
    built.length = 0;
    area.innerHTML = '<span style="color:var(--muted)">Click words below...</span>';
    document.querySelectorAll("#wordBank .word-chip").forEach((c) => c.classList.remove("used"));
  });
}

function bindFill() {
  document.getElementById("checkFill").addEventListener("click", () => {
    const inputs = document.querySelectorAll(".blank-input[data-answer]");
    let correct = 0;
    inputs.forEach((inp) => {
      const val = inp.value.trim().toLowerCase();
      const ans = inp.dataset.answer.toLowerCase();
      const ok = val === ans || ans.split(" / ").some((a) => val === a.trim());
      if (ok) { correct++; inp.style.borderColor = "var(--success)"; }
      else inp.style.borderColor = "#ef4444";
    });
    showFeedback(correct === inputs.length ? "success" : "info",
      `${correct}/${inputs.length} correct. ${correct < inputs.length ? "Check red ones and try again!" : "Excellent!"}`);
  });
}

function bindPassage(ex) {
  document.getElementById("checkPassage").addEventListener("click", () => {
    let correct = 0;
    ex.questions.forEach((q, i) => {
      if (q.type === "mcq") {
        const sel = document.querySelector(`input[name="q${i}"]:checked`);
        if (sel && sel.value === q.answer) correct++;
      } else {
        const inp = document.querySelector(`.question-block[data-qidx="${i}"] input[data-short-answer]`);
        if (inp) {
          const val = inp.value.trim().toLowerCase();
          const answers = q.answer.toLowerCase().split(" / ");
          if (answers.some((a) => val.includes(a.trim()) || a.trim().includes(val))) correct++;
        }
      }
    });
    showFeedback(correct === ex.questions.length ? "success" : "info",
      `${correct}/${ex.questions.length} correct. Read the passage again for wrong answers.`);
  });
}

function bindWrite(ex) {
  document.getElementById("checkWrite").addEventListener("click", () => {
    const text = document.getElementById("writeArea").value.trim();
    const words = text.split(/\s+/).filter(Boolean);
    if (words.length < ex.minWords) {
      showFeedback("error", `Write at least ${ex.minWords} words. You wrote ${words.length}. Keep going — you can do it!`);
      return;
    }
    const hasPeriod = text.includes(".");
    showFeedback("success",
      `Great job alone! ${words.length} words written. ${hasPeriod ? "Good full stops!" : "Tip: end sentences with a full stop (.)"} 
       Show your writing to Amma or Nanna when they have 5 minutes.`);
  });
}

function bindCopywrite(ex) {
  document.getElementById("checkCopywrite").addEventListener("click", () => {
    const areas = document.querySelectorAll(".copy-area");
    let filled = 0;
    areas.forEach((a) => { if (a.value.trim().length > 5) filled++; });
    if (filled < areas.length) {
      showFeedback("error", `Fill all ${areas.length} boxes. Copy first, then change one word. You filled ${filled}.`);
      return;
    }
    showFeedback("success", `Excellent! You wrote ${filled} sentences on your own. This is how writing starts!`);
  });
}

function showFeedback(type, msg) {
  const fb = document.getElementById("feedback");
  fb.className = `feedback show ${type}`;
  fb.textContent = msg;
}

document.getElementById("backBtn").addEventListener("click", () => {
  showView("home");
  renderHome();
});

document.getElementById("prevExercise").addEventListener("click", () => {
  if (currentExercise > 0) { currentExercise--; renderExercise(); }
});

document.getElementById("nextExercise").addEventListener("click", () => {
  if (currentExercise < currentLevel.exercises.length - 1) {
    currentExercise++;
    renderExercise();
  } else {
    saveProgress(currentLevel.id);
    showFeedback("success", `Level ${currentLevel.id} complete! 🎉 Go to next level tomorrow.`);
    setTimeout(() => {
      showView("home");
      renderHome();
    }, 1500);
  }
});

renderHome();
updateProgressBadge();
