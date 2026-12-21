(() => {
  const $ = id => document.getElementById(id);
  const screens = ["home","candidate-screen","briefing-screen","game-screen","results-screen"];
  let candidate = null, week = 0, score = 0, chosen = false, stateResults = [];

  const clamp = (n,min,max) => Math.max(min,Math.min(max,n));
  const show = id => {
    screens.forEach(name => $(name).classList.toggle("active",name===id));
    window.scrollTo({top:0,behavior:"smooth"});
  };
  const poll = () => clamp((candidate ? candidate.base : 50) + score * 0.68, 4, 96);
  const signed = n => (n > 0 ? "+" : "") + n.toFixed(1);

  $("begin").addEventListener("click", () => { drawCandidates(); show("candidate-screen"); });
  document.querySelectorAll("[data-go]").forEach(button => button.addEventListener("click", () => show(button.dataset.go)));

  function drawCandidates() {
    $("candidate-list").innerHTML = "";
    SCENARIO.candidates.forEach(person => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "candidate-option" + (candidate && candidate.id === person.id ? " selected" : "");
      card.innerHTML = `<div class="candidate-image">IMAGE<br>PLACEHOLDER</div><div class="candidate-copy"><small>${person.role}</small><h3>${person.name}</h3><small>${person.party}</small><p>${person.bio}</p></div><b class="candidate-check">✓</b>`;
      card.addEventListener("click", () => {
        candidate = person;
        document.querySelectorAll(".candidate-option").forEach(node => node.classList.remove("selected"));
        card.classList.add("selected");
        $("launch").disabled = false;
      });
      $("candidate-list").append(card);
    });
    $("launch").disabled = !candidate;
  }

  $("launch").addEventListener("click", () => {
    if (!candidate) return;
    $("briefing-date").textContent = SCENARIO.briefing.date;
    $("briefing-title").textContent = SCENARIO.briefing.title;
    $("briefing-copy").textContent = SCENARIO.briefing.lead;
    $("briefing-name").textContent = candidate.name;
    $("briefing-party").textContent = candidate.party;
    show("briefing-screen");
  });

  $("start-week").addEventListener("click", () => {
    week = 0; score = 0; chosen = false;
    stateResults = SCENARIO.states.map(s => ({...s, lean: candidate.id === "south" ? -s.lean : s.lean}));
    $("rail-name").textContent = candidate.name;
    $("rail-party").textContent = candidate.party;
    $("mini-portrait").textContent = "IMAGE";
    renderWeek();
    updateDashboard();
    show("game-screen");
  });

  function renderWeek() {
    const item = SCENARIO.weeks[week];
    const count = SCENARIO.weeks.length;
    $("game-chapter").textContent = `CHAPTER III — ${SCENARIO.title.toUpperCase()}`;
    $("week-label").textContent = `WEEK ${String(week+1).padStart(2,"0")} OF ${String(count).padStart(2,"0")}`;
    $("week-number").textContent = String(week+1).padStart(2,"0");
    $("week-title").textContent = item.title;
    $("week-progress").style.width = `${week/count*100}%`;
    $("event-category").textContent = item.category;
    $("question-number").textContent = `DECISION ${String(week+1).padStart(2,"0")} / ${String(count).padStart(2,"0")}`;
    $("event-title").textContent = item.title + "?";
    $("event-description").textContent = item.description;
    $("ticker-copy").textContent = item.dispatch;
    $("choice-list").innerHTML = "";
    $("outcome").textContent = "";
    $("next-decision").disabled = true;
    $("decision-hint").textContent = "SELECT ONE OPTION TO PROCEED";
    chosen = false;

    item.choices.forEach((choice,index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "choice";
      button.innerHTML = `<span class="letter">${String.fromCharCode(65+index)}</span><span class="choice-text">${choice.text}</span><span class="arrow">→</span>`;
      button.addEventListener("click", () => choose(index));
      $("choice-list").append(button);
    });
    renderStateWatch();
  }

  function choose(index) {
    if (chosen) return;
    chosen = true;
    const answer = SCENARIO.weeks[week].choices[index];
    score += answer.effect;
    [...$("choice-list").children].forEach((button,i) => {
      button.disabled = true;
      if (i === index) button.classList.add("chosen");
    });
    $("outcome").textContent = answer.feedback;
    $("decision-hint").textContent = "DECISION RECORDED";
    $("next-decision").disabled = false;
    updateDashboard();
  }

  function updateDashboard() {
    const current = poll();
    $("national-poll").innerHTML = `${current.toFixed(1)}<em>%</em>`;
    $("poll-fill").style.width = `${current}%`;
    $("poll-status").textContent = current > 52 ? "CAMPAIGN IN THE LEAD" : current < 48 ? "CAMPAIGN TRAILING" : "THE RACE IS EVEN";
    $("momentum").textContent = score > 3 ? "RISING" : score < -2 ? "UNDER PRESSURE" : "STEADY";
    stateResults.forEach((state,index) => {
      state.current = clamp(state.lean + score * (index % 2 ? .15 : .11),-9,9);
    });
    renderStateWatch();
  }

  function renderStateWatch() {
    $("state-watch").innerHTML = "";
    stateResults.slice(0,6).forEach(state => {
      const row = document.createElement("div");
      row.className = "state-chip";
      row.innerHTML = `<span>${state.name}</span><b>${signed(state.current ?? state.lean)}</b>`;
      $("state-watch").append(row);
    });
  }

  $("next-decision").addEventListener("click", () => {
    if (!chosen) return;
    week++;
    if (week >= SCENARIO.weeks.length) finishCampaign();
    else renderWeek();
  });

  function finishCampaign() {
    $("week-progress").style.width = "100%";
    const current = poll();
    let electoralVotes = 0;
    stateResults.forEach(state => {
      state.current = clamp(state.lean + score * (stateResults.indexOf(state)%2 ? .15 : .11),-9,9);
      state.won = state.current >= 0;
      if (state.won) electoralVotes += state.ev;
    });
    const won = electoralVotes >= 270;
    $("result-headline").textContent = won ? "Lorem ipsum victory." : "Dolor sit amet.";
    $("result-summary").textContent = won
      ? "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante."
      : "Sed posuere consectetur est at lobortis. Maecenas faucibus mollis interdum.";
    $("result-vote").textContent = `${current.toFixed(1)}%`;
    $("result-ev").textContent = `${electoralVotes}`;
    $("result-grade").textContent = score >= 5 ? "A" : score >= 1 ? "B" : score >= -2 ? "C" : "D";
    $("record-copy").textContent = `Lorem ipsum dolor sit amet. ${SCENARIO.weeks.length} decisions recorded. Campaign score: ${signed(score)}.`;
    $("final-states").innerHTML = "";
    stateResults.forEach(state => {
      const item = document.createElement("div");
      item.className = "final-state";
      item.innerHTML = `<span>${state.name}</span><b>${state.won ? "YOUR TICKET" : "OPPOSITION"}</b><small>${signed(state.current)} • ${state.ev} EV</small>`;
      $("final-states").append(item);
    });
    show("results-screen");
  }

  $("play-again").addEventListener("click", () => {
    candidate = null; week = 0; score = 0;
    $("launch").disabled = true;
    show("home");
  });
})();