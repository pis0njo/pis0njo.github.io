/**
 * TCT Visual Editor – Campaign Trail Showcase
 * Drag-and-drop question ordering + intro / questions / endings
 */

const state = {
  scenario: {
    name: "My Custom Scenario",
    year: "2024",
    credits: "Your Name",
    intro: "Welcome to the campaign. Make the right choices and win the election.",
    questionCount: 25
  },
  questions: [],
  endings: [
    { id: "win", title: "Victory", text: "You have won the election!" },
    { id: "lose", title: "Defeat", text: "You have lost the election." }
  ],
  selectedQuestionId: null,
  view: "questions" // intro | questions | endings | export
};

let nextPk = 1000;
let nextAnswerPk = 5000;

function uid() {
  return "q_" + (nextPk++);
}

function answerUid() {
  return "a_" + (nextAnswerPk++);
}

// ---------- Sample data ----------
function seedSample() {
  state.questions = [
    {
      id: uid(),
      pk: 1001,
      priority: 0,
      description: "What is your overall strategy for this campaign?",
      answers: [
        { id: answerUid(), pk: 5001, description: "Focus on the base and turnout." },
        { id: answerUid(), pk: 5002, description: "Pivot to the center and moderate voters." },
        { id: answerUid(), pk: 5003, description: "Run a positive, issues-focused campaign." },
        { id: answerUid(), pk: 5004, description: "Go negative early and define your opponent." }
      ]
    },
    {
      id: uid(),
      pk: 1002,
      priority: 1,
      description: "How will you respond to attacks on your record?",
      answers: [
        { id: answerUid(), pk: 5005, description: "Ignore them and stay on message." },
        { id: answerUid(), pk: 5006, description: "Hit back hard with facts." },
        { id: answerUid(), pk: 5007, description: "Release a detailed rebuttal." },
        { id: answerUid(), pk: 5008, description: "Change the subject to your opponent's weaknesses." }
      ]
    },
    {
      id: uid(),
      pk: 1003,
      priority: 2,
      description: "Where will you make your final campaign stops?",
      answers: [
        { id: answerUid(), pk: 5009, description: "The decisive swing states." },
        { id: answerUid(), pk: 5010, description: "Your strongest base areas to boost turnout." },
        { id: answerUid(), pk: 5011, description: "Unexpected states to expand the map." },
        { id: answerUid(), pk: 5012, description: "Focus on media markets and national messaging." }
      ]
    }
  ];
  state.selectedQuestionId = state.questions[0]?.id || null;
}

// ---------- Rendering ----------
function render() {
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.view === state.view);
  });

  document.getElementById("view-intro").classList.toggle("hidden", state.view !== "intro");
  document.getElementById("view-questions").classList.toggle("hidden", state.view !== "questions");
  document.getElementById("view-endings").classList.toggle("hidden", state.view !== "endings");
  document.getElementById("view-export").classList.toggle("hidden", state.view !== "export");

  if (state.view === "intro") renderIntro();
  if (state.view === "questions") renderQuestions();
  if (state.view === "endings") renderEndings();
  if (state.view === "export") renderExport();
  renderInspector();
}

function renderIntro() {
  const s = state.scenario;
  document.getElementById("sc-name").value = s.name;
  document.getElementById("sc-year").value = s.year;
  document.getElementById("sc-credits").value = s.credits;
  document.getElementById("sc-intro").value = s.intro;
  document.getElementById("sc-qcount").value = s.questionCount;
}

function renderQuestions() {
  const list = document.getElementById("question-list");
  list.innerHTML = "";

  state.questions.forEach((q, index) => {
    const card = document.createElement("div");
    card.className = "q-card";
    card.draggable = true;
    card.dataset.id = q.id;

    card.innerHTML = `
      <div class="q-handle">⋮⋮</div>
      <div class="q-body">
        <div class="q-title">Q${index + 1}: ${escapeHtml(q.description.slice(0, 80))}${q.description.length > 80 ? "…" : ""}</div>
        <div class="q-meta">${q.answers.length} answers · pk ${q.pk}</div>
      </div>
      <div class="q-actions">
        <button class="btn btn-sm" data-action="edit">Edit</button>
        <button class="btn btn-sm btn-danger" data-action="delete">✕</button>
      </div>
    `;

    // Drag events
    card.addEventListener("dragstart", onDragStart);
    card.addEventListener("dragover", onDragOver);
    card.addEventListener("drop", onDrop);
    card.addEventListener("dragend", onDragEnd);

    card.querySelector('[data-action="edit"]').onclick = (e) => {
      e.stopPropagation();
      state.selectedQuestionId = q.id;
      renderInspector();
    };
    card.querySelector('[data-action="delete"]').onclick = (e) => {
      e.stopPropagation();
      if (confirm("Delete this question?")) {
        state.questions = state.questions.filter(x => x.id !== q.id);
        if (state.selectedQuestionId === q.id) state.selectedQuestionId = null;
        render();
        toast("Question deleted");
      }
    };

    card.onclick = () => {
      state.selectedQuestionId = q.id;
      renderInspector();
    };

    list.appendChild(card);
  });
}

function renderEndings() {
  const list = document.getElementById("ending-list");
  list.innerHTML = "";
  state.endings.forEach((end, i) => {
    const div = document.createElement("div");
    div.className = "a-card";
    div.innerHTML = `
      <header>
        <span>${escapeHtml(end.title)}</span>
        <button class="btn btn-sm btn-danger" data-i="${i}">Delete</button>
      </header>
      <label>Title</label>
      <input type="text" value="${escapeAttr(end.title)}" data-field="title" data-i="${i}">
      <label>Text</label>
      <textarea data-field="text" data-i="${i}">${escapeHtml(end.text)}</textarea>
    `;
    div.querySelector("button").onclick = () => {
      state.endings.splice(i, 1);
      renderEndings();
      toast("Ending removed");
    };
    div.querySelectorAll("input, textarea").forEach(el => {
      el.onchange = () => {
        state.endings[i][el.dataset.field] = el.value;
      };
    });
    list.appendChild(div);
  });
}

function renderInspector() {
  const box = document.getElementById("inspector-body");
  const q = state.questions.find(x => x.id === state.selectedQuestionId);

  if (!q) {
    box.innerHTML = `<div class="empty">Select a question to edit its text and answers.</div>`;
    return;
  }

  const idx = state.questions.indexOf(q);
  box.innerHTML = `
    <h3>Question ${idx + 1}</h3>
    <label>Question text</label>
    <textarea id="insp-desc">${escapeHtml(q.description)}</textarea>

    <label>Priority</label>
    <input type="number" id="insp-priority" value="${q.priority}">

    <div style="display:flex;justify-content:space-between;align-items:center;margin:0.8rem 0 0.4rem">
      <strong style="font-size:0.9rem">Answers</strong>
      <button class="btn btn-sm btn-primary" id="add-answer">+ Answer</button>
    </div>
    <div class="answer-list" id="insp-answers"></div>
  `;

  document.getElementById("insp-desc").onchange = (e) => {
    q.description = e.target.value;
    renderQuestions();
  };
  document.getElementById("insp-priority").onchange = (e) => {
    q.priority = Number(e.target.value) || 0;
  };

  const ansList = document.getElementById("insp-answers");
  q.answers.forEach((a, i) => {
    const card = document.createElement("div");
    card.className = "a-card";
    card.innerHTML = `
      <header>
        <span>Answer ${i + 1}</span>
        <button class="btn btn-sm btn-danger" data-i="${i}">✕</button>
      </header>
      <textarea data-i="${i}">${escapeHtml(a.description)}</textarea>
    `;
    card.querySelector("button").onclick = () => {
      q.answers.splice(i, 1);
      renderInspector();
      renderQuestions();
    };
    card.querySelector("textarea").onchange = (e) => {
      a.description = e.target.value;
    };
    ansList.appendChild(card);
  });

  document.getElementById("add-answer").onclick = () => {
    if (q.answers.length >= 4) {
      toast("Max 4 answers per question");
      return;
    }
    q.answers.push({
      id: answerUid(),
      pk: nextAnswerPk++,
      description: "New answer"
    });
    renderInspector();
    renderQuestions();
  };
}

function renderExport() {
  document.getElementById("export-code1").textContent = generateCode1();
  document.getElementById("export-code2").textContent = generateCode2();
}

// ---------- Drag & Drop ----------
let dragId = null;

function onDragStart(e) {
  dragId = e.currentTarget.dataset.id;
  e.currentTarget.classList.add("dragging");
  e.dataTransfer.effectAllowed = "move";
}

function onDragOver(e) {
  e.preventDefault();
  e.currentTarget.classList.add("drag-over");
}

function onDrop(e) {
  e.preventDefault();
  const targetId = e.currentTarget.dataset.id;
  e.currentTarget.classList.remove("drag-over");

  if (!dragId || dragId === targetId) return;

  const from = state.questions.findIndex(q => q.id === dragId);
  const to = state.questions.findIndex(q => q.id === targetId);
  if (from < 0 || to < 0) return;

  const [item] = state.questions.splice(from, 1);
  state.questions.splice(to, 0, item);
  renderQuestions();
  toast("Question order updated");
}

function onDragEnd(e) {
  e.currentTarget.classList.remove("dragging");
  document.querySelectorAll(".drag-over").forEach(el => el.classList.remove("drag-over"));
  dragId = null;
}

// ---------- Code generation (simplified CTS-style) ----------
function generateCode1() {
  const s = state.scenario;
  return `// Code 1 – Scenario / Intro (simplified)
campaignTrail_temp.election_json = [{
  "model": "campaign_trail.election",
  "pk": 1,
  "fields": {
    "year": ${Number(s.year) || 2024},
    "summary": ${JSON.stringify(s.intro)},
    "name": ${JSON.stringify(s.name)}
  }
}];

campaignTrail_temp.credits = ${JSON.stringify(s.credits)};

// Global parameters
campaignTrail_temp.global_parameter_json = [{
  "model": "campaign_trail.global_parameter",
  "pk": 1,
  "fields": {
    "question_count": ${Number(s.questionCount) || state.questions.length}
  }
}];
`;
}

function generateCode2() {
  const questions = state.questions.map((q, i) => ({
    model: "campaign_trail.question",
    pk: q.pk || (1000 + i),
    fields: {
      priority: q.priority ?? i,
      description: q.description,
      likelihood: 1.0
    }
  }));

  const answers = [];
  state.questions.forEach((q, qi) => {
    q.answers.forEach((a, ai) => {
      answers.push({
        model: "campaign_trail.answer",
        pk: a.pk || (5000 + qi * 10 + ai),
        fields: {
          question: q.pk || (1000 + qi),
          description: a.description
        }
      });
    });
  });

  let out = `// Code 2 – Questions & Answers (simplified export)\n`;
  out += `campaignTrail_temp.questions_json = ${JSON.stringify(questions, null, 2)};\n\n`;
  out += `campaignTrail_temp.answers_json = ${JSON.stringify(answers, null, 2)};\n\n`;

  // Simple endings stub
  out += `// Endings (you will still need to wire these into your custom ending logic)\n`;
  state.endings.forEach(e => {
    out += `// ${e.title}: ${e.text.replace(/\n/g, " ")}\n`;
  });

  return out;
}

// ---------- Helpers ----------
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
function escapeAttr(str) {
  return escapeHtml(str).replace(/'/g, "&#39;");
}

function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2200);
}

function saveScenarioFromForm() {
  state.scenario.name = document.getElementById("sc-name").value;
  state.scenario.year = document.getElementById("sc-year").value;
  state.scenario.credits = document.getElementById("sc-credits").value;
  state.scenario.intro = document.getElementById("sc-intro").value;
  state.scenario.questionCount = Number(document.getElementById("sc-qcount").value) || state.questions.length;
  toast("Scenario settings saved");
}

// ---------- Init ----------
document.addEventListener("DOMContentLoaded", () => {
  seedSample();

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.onclick = () => {
      state.view = btn.dataset.view;
      render();
    };
  });

  document.getElementById("btn-add-question").onclick = () => {
    const q = {
      id: uid(),
      pk: nextPk++,
      priority: state.questions.length,
      description: "New question – edit me",
      answers: [
        { id: answerUid(), pk: nextAnswerPk++, description: "Answer A" },
        { id: answerUid(), pk: nextAnswerPk++, description: "Answer B" },
        { id: answerUid(), pk: nextAnswerPk++, description: "Answer C" },
        { id: answerUid(), pk: nextAnswerPk++, description: "Answer D" }
      ]
    };
    state.questions.push(q);
    state.selectedQuestionId = q.id;
    render();
    toast("Question added");
  };

  document.getElementById("btn-add-ending").onclick = () => {
    state.endings.push({
      id: "end_" + Date.now(),
      title: "New Ending",
      text: "Describe what happens in this ending."
    });
    renderEndings();
    toast("Ending added");
  };

  document.getElementById("btn-save-intro").onclick = saveScenarioFromForm;

  document.getElementById("btn-copy-code1").onclick = () => {
    navigator.clipboard.writeText(generateCode1()).then(() => toast("Code 1 copied"));
  };
  document.getElementById("btn-copy-code2").onclick = () => {
    navigator.clipboard.writeText(generateCode2()).then(() => toast("Code 2 copied"));
  };

  document.getElementById("btn-download").onclick = () => {
    const blob = new Blob([
      "/* ===== CODE 1 ===== */\n" + generateCode1() +
      "\n\n/* ===== CODE 2 ===== */\n" + generateCode2()
    ], { type: "text/javascript" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = (state.scenario.name || "mod").replace(/\s+/g, "_") + "_export.js";
    a.click();
    toast("Download started");
  };

  render();
});
