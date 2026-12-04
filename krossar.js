"use strict";

// Svör geyma upphaflegan vísi valkosts. A–D fylgja þeirri röð sem var dregin fyrir lotuna.
const Krossar = (() => {
  const modes = {
    "mc-study": { name: "Æfingahamur", count: 80, info: "Án tímamarka. Athugaðu svörin eitt í einu og lestu skýringarnar." },
    "mc-quick": { name: "Stuttur hamur", count: 10, info: "Stutt æfing án tímamarka, með skýringu við hverja spurningu." },
    "mc-exam": { name: "Prófhamur", count: 80, info: "Þriggja klukkustunda æfingapróf. Yfirferðin opnast þegar þú skilar." },
    "mc-past-study": { name: "Æfingahamur" },
    "mc-past-exam": { name: "Prófhamur" }
  };
  const groups = [window.KROSSAR_STJORNUN, window.KROSSAR_AAETLUN];
  const bank = new Map(groups.flat().map(q => [q.id, { ...q, type: "choice", points: 1 }]));
  // Frumprófin halda eigin auðkennum og svarröð, líka þar sem sami stofn kemur fyrir í bæði árin.
  const past = new Map(Object.entries(window.EXAMS).flatMap(([year, exam]) => exam.questions
    .map((q, i) => [q.id, { ...q, year, number: i + 1 }]).filter(([, q]) => q.type === "choice")));
  const filters = { all: "Allar", wrong: "Röng svör", blank: "Ósvarað", marked: "Merktar" };
  const duration = 3 * 60 * 60 * 1000;
  let clock = null;
  const isMode = mode => Object.hasOwn(modes, mode);
  const isPast = mode => mode === "mc-past-study" || mode === "mc-past-exam";
  const mapFor = mode => isPast(mode) ? past : bank;

  function valid(s) {
    return s.orders && s.revealed && s.ids.every(id => {
      const order = s.orders[id];
      return Array.isArray(order) && order.length === 4 && [0, 1, 2, 3].every(n => order.includes(n));
    });
  }

  function draw(mode, history) {
    // Dregið jafnt úr stjórnun og áætlanagerð. Innan hvors flokks ganga óséðar spurningar fyrir.
    const lastSeen = new Map();
    for (const s of history.filter(s => isMode(s.mode) && !isPast(s.mode))) {
      for (const id of s.ids) if (!lastSeen.has(id)) lastSeen.set(id, s.started);
    }
    const half = modes[mode].count / 2;
    const ids = groups.flatMap(group => shuffle(group.map(q => q.id))
      .sort((a, b) => (lastSeen.get(a) || 0) - (lastSeen.get(b) || 0)).slice(0, half));
    return shuffle(ids);
  }

  function startPage(history) {
    const active = history.filter(s => isMode(s.mode) && !isDone(s));
    return `<div class="page wrap mc-landing"><a class="back" href="#yfirlit">Allar æfingar</a>
      <div class="mc-hero"><section><span class="kicker">IÐN503G · Verkefnastjórnun</span><h1>Krossaæfingar</h1>
      <p class="intro">Veldu úr ${bank.size} nýjum æfingaspurningum eða ${past.size} krossaspurningum sem komu á prófunum 2024 og 2025. Þú getur líka tekið eina eldri spurningu fyrir í einu.</p></section>
      <form class="mc-start" id="mc-start"><h2>Hvernig viltu æfa?</h2>
      ${Profval.controls()}
      <fieldset id="mc-new-modes"><legend>Veldu ham</legend>${Object.entries(modes).filter(([key]) => !isPast(key)).map(([key, m]) => `<label><input type="radio" name="mc-mode" value="${key}" ${key === "mc-quick" ? "checked" : ""}><span><strong>${m.name} · ${m.count} spurningar</strong><small>${m.info}</small></span></label>`).join("")}</fieldset>
      <button class="btn" type="submit">Hefja æfingu</button><p>Eitt rétt svar við hverri spurningu. Hafðu reiknivél við höndina.</p></form></div>
      ${active.length ? '<section class="section"><h2>Í vinnslu</h2>' + listSessions(active) + '</section>' : ""}</div>`;
  }

  function timeIsUp(s) {
    return s.mode === "mc-exam" && !isDone(s) && Date.now() >= s.started + duration;
  }

  // Lokatíminn miðast við upphaf lotunnar, einnig þótt flipanum hafi verið lokað.
  function expire(s) {
    if (timeIsUp(s)) {
      s.finished = s.started + duration;
      s.autoSubmitted = true;
    }
  }

  function formatTime(ms) {
    const secs = Math.max(0, Math.floor(ms / 1000));
    return [Math.floor(secs / 3600), Math.floor(secs / 60) % 60, secs % 60]
      .map(n => String(n).padStart(2, "0")).join(":");
  }

  function stopClock() {
    clearInterval(clock);
    clock = null;
  }

  function startClock(s) {
    function tick() {
      if (timeIsUp(s)) {
        change(s.id, () => {});
        render();
        return;
      }
      const elapsed = Date.now() - s.started;
      $("mc-clock").textContent = formatTime(s.mode === "mc-exam" ? duration - elapsed : elapsed);
    }
    clock = setInterval(tick, 1000);
    tick();
  }

  function card(s, i, review = false) {
    const q = mapFor(s.mode).get(s.ids[i]);
    const answer = s.answers[q.id];
    const has = isAnswered(q, answer);
    const shown = review || Boolean(s.revealed[q.id]);
    const right = answer === q.correct;
    const marked = Boolean(s.marks[q.id]);
    const flag = `<button class="mc-flag" data-mcq="mark" aria-pressed="${marked}">${marked ? "★ Merkt" : "☆ Merkja"}</button>`;
    const options = s.orders[q.id].map((index, pos) => {
      const chosen = index === answer;
      const correct = shown && index === q.correct;
      const wrong = shown && chosen && !correct;
      const state = correct ? "Rétt" : wrong ? "Þitt svar" : "";
      return `<label class="mc-option${correct ? " correct" : wrong ? " wrong" : ""}"><input type="radio" name="mc-answer" value="${index}" ${chosen ? "checked" : ""} ${shown ? "disabled" : ""}>
        <span class="mc-letter" aria-hidden="true">${"ABCD"[pos]}</span><span>${esc(q.options[index])}</span>${state ? `<small>${state}</small>` : ""}</label>`;
    }).join("");
    const immediate = s.mode !== "mc-exam" && s.mode !== "mc-past-exam";
    const check = immediate ? `<button class="btn" data-mcq="check" ${has ? "" : "disabled"}>Athuga svar</button>` : '<span class="quiet">Þú getur breytt svarinu fram að skilum.</span>';
    const controls = !shown ? `<div class="mc-controls">${check}<button class="btn secondary" data-mcq="clear" ${has ? "" : "disabled"}>Hreinsa svar</button></div>` : "";
    const feedback = shown ? `<section id="mc-feedback" tabindex="-1" class="feedback${right ? "" : " wrong"}" aria-label="Yfirferð">
      <h3>${right ? "Rétt svar" : has ? "Rangt svar" : "Ósvarað"}</h3><p><strong>${esc(q.options[q.correct])}</strong></p>
      ${q.guide.map(item => `<p>${esc(item)}</p>`).join("")}<p class="source">Heimild · ${esc(q.source)}</p></section>` : "";
    const number = q.year ? "Próf " + q.year + " · Spurning " + q.number : "Spurning " + (i + 1);
    const image = q.image ? `<a href="${esc(q.image)}" target="_blank" rel="noopener" aria-label="Opna stærri prófmynd"><img class="exam-image" src="${esc(q.image)}" alt="${esc(q.imageAlt)}"></a>` : "";
    return `<article class="question mc-question"><div class="mc-meta"><div>${badge(number)} <span class="quiet">${esc(q.topic)}</span></div>${!review ? flag : ""}</div>
      <h2 id="mc-stem">${esc(q.prompt)}</h2>${image}<fieldset class="mc-options" aria-describedby="mc-stem"><legend>Veldu eitt rétt svar.</legend>${options}</fieldset>${controls}${feedback}</article>`;
  }

  function reviewLink(s, filter, i) {
    return resultLink(s) + "/" + filter + (Number.isInteger(i) ? "/" + (i + 1) : "");
  }

  function navigator(s, current, indices, filter) {
    const review = Boolean(filter);
    const tiles = indices.map(i => {
      const q = mapFor(s.mode).get(s.ids[i]);
      const has = isAnswered(q, s.answers[q.id]);
      const mark = Boolean(s.marks[q.id]);
      const right = s.answers[q.id] === q.correct;
      const label = review ? "Spurning " + (i + 1) + ", " + assessment(s, q).label + (mark ? ", merkt" : "") : navLabel(i, has, mark);
      return `<a data-number="${i}" aria-label="${label}" href="${review ? reviewLink(s, filter, i) : questionLink(s, i)}"
        class="${has ? "answered " : ""}${mark ? "flagged " : ""}${review ? (right ? "correct" : "wrong") : ""}" ${i === current ? 'aria-current="step"' : ""}>${i + 1}</a>`;
    }).join("");
    return `<aside class="nav-panel mc-nav"><h2>${review ? "Yfirferð" : "Spurningayfirlit"}</h2><div class="qgrid">${tiles}</div>
      ${review ? "" : '<div class="mc-legend"><span>Svarað</span><span>Merkt til yfirferðar</span></div><button class="btn secondary" data-finish>Skila umferð</button>'}</aside>`;
  }

  function paging(s, i, indices, filter) {
    const pos = indices.indexOf(i);
    const link = index => filter ? reviewLink(s, filter, index) : questionLink(s, index);
    const prev = pos ? `<a class="btn secondary" href="${link(indices[pos - 1])}">Fyrri spurning</a>` : '<button class="btn secondary" disabled>Fyrri spurning</button>';
    let next = '<button class="btn" data-finish>Skila umferð</button>';
    if (pos < indices.length - 1) next = `<a class="btn" href="${link(indices[pos + 1])}">Næsta spurning</a>`;
    else if (filter) next = '<button class="btn secondary" disabled>Næsta spurning</button>';
    return `<div class="mc-paging">${prev}<span class="quiet">${pos + 1} / ${indices.length}</span>${next}</div>`;
  }

  function questionPage(s, i) {
    const n = answered(s);
    const indices = s.ids.map((_, index) => index);
    return `<div class="page wrap mc-page"><a class="back" href="#krossar">Krossaæfingar</a>
      <div class="mc-heading"><div><span class="kicker">${modes[s.mode].name}</span><h1>${isPast(s.mode) ? "Krossar úr eldri prófum" : "Krossaæfing í verkefnastjórnun"}</h1>
      <span class="quiet" id="total-answered">${n} af ${s.ids.length} svörum</span></div>
      <div class="mc-time"><small>${s.mode === "mc-exam" ? "Tími eftir" : "Tími frá upphafi"}</small><b id="mc-clock"></b></div></div>
      <div class="track" aria-hidden="true"><span id="progress" style="width:${100 * n / s.ids.length}%"></span></div>
      <div class="layout"><section>${card(s, i)}${paging(s, i, indices)}</section>${navigator(s, i, indices)}</div></div>`;
  }

  function results(s, requestedFilter, number) {
    const filter = Object.hasOwn(filters, requestedFilter) ? requestedFilter : "all";
    const items = questions(s);
    const wrong = items.filter(q => isAnswered(q, s.answers[q.id]) && s.answers[q.id] !== q.correct).length;
    const correct = items.filter(q => s.answers[q.id] === q.correct).length;
    const blank = items.length - wrong - correct;
    const weight = items[0].points;
    const topics = new Map();
    const indices = [];
    items.forEach((q, i) => {
      const has = isAnswered(q, s.answers[q.id]);
      const right = s.answers[q.id] === q.correct;
      const topic = topics.get(q.topic) || { right: 0, total: 0 };
      topic.total++;
      if (right) topic.right++;
      topics.set(q.topic, topic);
      if (filter === "all" || (filter === "wrong" && has && !right) || (filter === "blank" && !has) || (filter === "marked" && s.marks[q.id])) indices.push(i);
    });
    const requested = Number(number) - 1;
    const i = indices.includes(requested) ? requested : indices[0];
    const rows = [...topics].map(([key, counts]) => `<div><span>${esc(key)}</span><b>${counts.right} / ${counts.total}</b></div>`).join("");
    const tabs = Object.entries(filters).map(([key, label]) => `<a class="btn secondary" href="${reviewLink(s, key)}" ${key === filter ? 'aria-current="true"' : ""}>${label}</a>`).join("");
    return `<div class="page wrap mc-page"><a class="back" href="#saga">Æfingasaga</a>
      <section class="mc-score"><div><span>${modes[s.mode].name}</span><h1>Niðurstaða krossaæfingar</h1><p>${s.autoSubmitted ? "Tíminn rann út. Æfingunni var skilað sjálfkrafa." : "Tími í lotu · " + formatTime(s.finished - s.started)}</p></div>
      <strong>${correct * weight} / ${items.length * weight}<small>stig · ${Math.round(correct * 100 / items.length)}%</small></strong></section>
      <div class="result-metrics"><div><strong>${correct}</strong><small>Rétt svör</small></div><div><strong>${wrong}</strong><small>Röng svör</small></div><div><strong>${blank}</strong><small>Ósvarað</small></div></div>
      <details class="panel mc-topics"><summary>Árangur eftir viðfangsefni</summary>${rows}</details>
      <div class="mc-toolbar"><nav class="actions" aria-label="Sía yfirferðar">${tabs}</nav><a class="btn" href="${isPast(s.mode) ? "#krossar/" + esc(s.source) : "#krossar"}">${isPast(s.mode) ? "Velja prófspurningar" : "Nýtt slembival"}</a></div>
      ${indices.length ? `<div class="layout"><section>${card(s, i, true)}${paging(s, i, indices, filter)}</section>${navigator(s, i, indices, filter)}</div>` : '<p class="panel">Engar spurningar falla undir þessa síu.</p>'}</div>`;
  }

  function select(s, i, field) {
    if (field.name !== "mc-answer" || isDone(s)) return;
    const q = mapFor(s.mode).get(s.ids[i]);
    const value = Number(field.value);
    if (!isAnswered(q, value)) return;
    const latest = change(s.id, current => {
      if (!isDone(current) && !current.revealed[q.id]) current.answers[q.id] = value;
    });
    if (isDone(latest) || latest.revealed[q.id]) return render(false);
    syncProgress(latest, q);
    for (const button of main.querySelectorAll(".mc-controls button")) button.disabled = false;
  }

  function act(action) {
    const s = sessions.get(route.id);
    if (!s || !isMode(s.mode) || !Number.isInteger(route.i) || isDone(s)) return;
    const id = s.ids[route.i];
    const latest = change(s.id, current => {
      if (isDone(current)) return;
      if (action === "mark") current.marks[id] = !current.marks[id];
      else if (!current.revealed[id]) {
        if (action === "clear") delete current.answers[id];
        if (action === "check" && current.mode !== "mc-exam" && current.mode !== "mc-past-exam" && isAnswered(mapFor(current.mode).get(id), current.answers[id])) current.revealed[id] = true;
      }
    });
    render(false);
    if (isDone(latest)) return;
    const selector = { check: "#mc-feedback", clear: '[name="mc-answer"]', mark: "[data-mcq=mark]" }[action];
    main.querySelector(selector)?.focus({ preventScroll: action !== "check" });
  }

  document.addEventListener("submit", event => {
    if (event.target.id !== "mc-start") return;
    event.preventDefault();
    const selected = Profval.selection(event.target);
    if (selected) {
      if (selected.ids.length) begin(selected.mode, undefined, undefined, selected);
      return;
    }
    const mode = new FormData(event.target).get("mc-mode");
    if (isMode(mode)) begin(mode);
  });

  return { bank, modes, isMode, isPast, mapFor, valid, draw, startPage, questionPage, results, select, act, startClock, stopClock, timeIsUp, expire };
})();
