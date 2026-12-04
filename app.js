"use strict";

// Skrárnar eru lesnar með venjulegum script-tögum svo vefurinn virki líka beint af diski.
const exams = window.EXAMS;
const bank = window.COURSE_BANK;
const main = document.getElementById("main");
const dialog = document.getElementById("dialog");
const prefix = "idn503g-attempt-v1:";
const sessions = new Map();
const practiceRatings = ["Þarf að rifja upp", "Á réttri leið", "Hef náð tökum á efninu"];
const formatDate = new Intl.DateTimeFormat("is-IS", { day: "numeric", month: "long", year: "numeric" });
const book = "Tonnquist, B. (2024). <cite>Project Management</cite>. Stokkhólmur: Sanoma Utbildning. Nota má útgáfur frá 2016 eða yngri.";
const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const $ = id => document.getElementById(id);
function titleOf(s) {
  if (Krossar.isPast(s.mode)) return "Prófkrossar " + (s.source === "both" ? "2024 og 2025" : s.source) + " · " + Krossar.modes[s.mode].name;
  if (Krossar.isMode(s.mode)) return "Krossar · " + Krossar.modes[s.mode].name;
  return s.mode === "random" ? "Slembiæfing" : exams[s.mode].title;
}
const ordered = () => [...sessions.values()].sort((a, b) => b.started - a.started);
const words = value => String(value || "").trim().split(/\s+/u).filter(Boolean).length;
const isAnswered = (q, a) => q.type === "choice" ? Number.isInteger(a) && a >= 0 && a < q.options.length : typeof a === "string" && a.trim().length > 0;
const isDone = s => Boolean(s.finished);
let storageOK = true;
let route = {};

function reportStorage() {
  storageOK = false;
  $("warning").hidden = false;
  $("warning").textContent = "Ekki tókst að vista í vafranum. Svörin eru aðgengileg meðan þessum flipa er haldið opnum.";
}

function questionMap(mode) {
  if (Krossar.isMode(mode)) return Krossar.mapFor(mode);
  const items = mode === "random" ? bank : exams[mode].questions;
  return new Map(items.map(q => [q.id, q]));
}

function questions(s) {
  const indexed = questionMap(s.mode);
  return s.ids.map(id => indexed.get(id));
}

// Hver tilraun fær eigin geymslulykil svo nýtt próf geti ekki skrifað yfir eldri ritgerð.
function parseSession(raw) {
  try {
    const s = JSON.parse(raw);
    if (!s || (s.mode !== "random" && !Krossar.isMode(s.mode) && !Object.hasOwn(exams, s.mode)) || typeof s.id !== "string" ||
        !Array.isArray(s.ids) || !s.ids.length || !s.answers || !s.marks || !s.ratings || !Number.isFinite(s.started)) return null;
    const index = questionMap(s.mode);
    if (!s.ids.every(id => index.has(id))) return null;
    return !Krossar.isMode(s.mode) || Krossar.valid(s) ? s : null;
  } catch { return null; }
}

function loadSessions() {
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key?.startsWith(prefix)) continue;
      const s = parseSession(localStorage.getItem(key));
      if (s) sessions.set(s.id, s);
    }
  } catch { reportStorage(); }
}

function save(s) {
  sessions.set(s.id, s);
  try { localStorage.setItem(prefix + s.id, JSON.stringify(s)); }
  catch { reportStorage(); }
}

// Sækjum nýjustu tilraun áður en stakur svarreitur er uppfærður, einnig ef tveir flipar eru opnir.
function change(id, edit) {
  let s = sessions.get(id);
  try { if (storageOK) s = parseSession(localStorage.getItem(prefix + id)) || s; }
  catch { reportStorage(); }
  if (!s) return;
  Krossar.expire(s);
  edit(s);
  save(s);
  return s;
}

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Í blandaðri lotu fá ólík efnisatriði að ganga fyrir áður en dregið er aftur úr sama flokki.
function draw(count, topic) {
  const buckets = new Map();
  for (const q of shuffle(bank)) {
    if (topic && q.topic !== topic) continue;
    if (!buckets.has(q.topic)) buckets.set(q.topic, []);
    buckets.get(q.topic).push(q.id);
  }
  const ids = [];
  while (ids.length < count && buckets.size) {
    for (const key of shuffle([...buckets.keys()])) {
      const group = buckets.get(key);
      ids.push(group.pop());
      if (!group.length) buckets.delete(key);
      if (ids.length === count) break;
    }
  }
  return ids;
}

function begin(mode, count, topic, selection) {
  const drill = Krossar.isMode(mode);
  const ids = selection?.ids ?? (drill ? Krossar.draw(mode, ordered()) : mode === "random" ? draw(count, topic) : exams[mode].questions.map(q => q.id));
  const id = typeof crypto.randomUUID === "function" ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2);
  const s = { id, mode, ids, topic: topic || "", started: Date.now(), finished: null, cursor: 0, answers: {}, marks: {}, ratings: {} };
  if (drill) {
    // Geymum röð valkosta svo sami bókstafur vísi í sama svar eftir endurhleðslu.
    if (selection) s.source = selection.source;
    s.orders = Object.fromEntries(ids.map(id => [id, selection ? [0, 1, 2, 3] : shuffle([0, 1, 2, 3])]));
    s.revealed = {};
  }
  save(s);
  location.hash = questionLink(s, 0);
}

function questionLink(s, i = s.cursor) { return "#lota/" + s.id + "/" + (i + 1); }
function resultLink(s) { return "#nidur/" + s.id; }
function answered(s) { return questions(s).filter(q => isAnswered(q, s.answers[q.id])).length; }
function badge(text, cls = "") { return '<span class="pill ' + cls + '">' + esc(text) + "</span>"; }
function typeName(q) { return q.type === "choice" ? "Krossaspurning" : q.context ? "Tilviksgreining" : "Ritað svar"; }
function topicLabel(q) { return q.title || q.topic; }

function modeCard(mode, tag, cover, title, description, button, color = "") {
  const started = ordered().find(s => s.mode === mode && !isDone(s));
  let action;
  if (mode === "spjold" || mode === "krossar") {
    action = '<a class="btn" href="#' + mode + '">' + button + '</a>';
  } else if (started) {
    action = '<div class="actions card-actions"><a class="btn" href="' + questionLink(started) + '">Halda áfram</a>' +
      '<button class="btn secondary" data-start="' + mode + '">' + (mode === "random" ? "Ný slembiæfing" : "Ný tilraun") + "</button></div>";
  } else {
    action = '<button class="btn" data-start="' + mode + '">' + button + "</button>";
  }
  return '<article class="mode-card"><div class="cover ' + color + '"><span class="kicker">' + tag +
    "</span><strong>" + cover + '</strong><div class="gantt" aria-hidden="true"><i></i><i></i><i></i></div></div>' +
    '<div class="card-body"><h3>' + title + "</h3><p>" + description + "</p>" + action + "</div></article>";
}

function listSessions(list) {
  return '<div class="list">' + list.map(s => {
    const finished = isDone(s);
    const subtitle = [formatDate.format(s.started), answered(s) + " af " + s.ids.length + " svörum", finished ? "Lokið" : "Í vinnslu"];
    if (s.topic) subtitle.push(s.topic);
    return '<article class="list-item"><div><strong>' + esc(titleOf(s)) + "</strong><small>" + esc(subtitle.join(" · ")) +
      '</small></div><a class="btn secondary" href="' + (finished ? resultLink(s) : questionLink(s)) + '">' +
      (finished ? "Skoða yfirferð" : "Halda áfram") + "</a></article>";
  }).join("") + "</div>";
}

function home() {
  const active = ordered().filter(s => !isDone(s));
  return '<div class="wrap overview"><section class="hero"><div>' +
    '<h1>Prófæfing í verkefnastjórnun</h1><p>Taktu eldra próf, leystu krossaspurningar eða æfðu þig í að rökstyðja ritgerðarsvör.</p></div>' +
    '<figure class="weight-figure"><figcaption><small>Prófin 2024 og 2025</small>Vægi spurninga</figcaption>' +
    '<div class="weight-bar" aria-hidden="true"><i></i><i></i><i></i><i></i></div><div class="weight-legend">' +
    '<div>Krossaspurningar<b>20%</b></div><div>Hugtakaspurningar<b>20%</b></div><div>Eigið skylduverkefni<b>20%</b></div><div>Tilviksgreining<b>40%</b></div></div></figure></section>' +
    '<section class="section"><h2 class="section-head">Eldri próf</h2><div class="cards exams">' +
    modeCard("2025", "Eldra próf", "2025", "Sjúkra- og upptökupróf", "16 spurningar · 100 stig. Krossaspurningar, ritgerðir og tilvikið um MínOrku.", "Taka prófið 2025") +
    modeCard("2024", "Eldra próf", "2024", "Lokapróf", "16 spurningar · 100 stig. Krossaspurningar, ritgerðir og tilvik um vöruþróun.", "Taka prófið 2024", "blue") +
    '</div></section><section class="section"><h2 class="section-head">Æfingar úr námsefninu</h2><div class="cards drills">' +
    modeCard("krossar", "Próf og námsefni", "Krossar", "Krossaæfingar", "Veldu krossaspurningar úr prófunum 2024 og 2025 eða æfðu þig á " + Krossar.bank.size + " nýjum spurningum.", "Opna krossaæfingar", "aqua") +
    modeCard("random", "Úr námsefninu", "Slembival", "Ritgerðaræfing", "Veldu fjölda spurninga og æfðu eitt viðfangsefni eða blöndu úr öllu námskeiðinu.", "Velja slembiæfingu", "gold") +
    modeCard("spjold", "Orðasafn og glærur", "Hugtök", "Hugtakaspjöld", "Rifjaðu upp grunnhugtök. Snúðu spjaldi til að sjá enskt heiti, skýringu og dæmi.", "Opna hugtakaspjöld", "lilac") +
    '</div></section>' + (active.length ? '<section class="section"><h2>Í vinnslu</h2>' + listSessions(active) + "</section>" : "") +
    '<aside class="book-note"><strong>Lesefni námskeiðsins</strong>' + book + '</aside></div>';
}

function historyPage() {
  const all = ordered();
  return '<div class="wrap page"><span class="kicker">Mínar æfingar</span><h1>Æfingasaga</h1><p class="intro">Hér geturðu haldið áfram með óloknar æfingar og farið yfir fyrri svör í þessum vafra.</p>' +
    (all.length ? listSessions(all) : '<div class="panel section"><h2>Engar æfingar enn</h2><p>Veldu próf eða æfingu til að byrja.</p><p><a href="#yfirlit" class="btn">Velja æfingu</a></p></div>') + "</div>";
}

function sourcesPage() {
  const topics = [...new Set(bank.map(q => q.topic))];
  return '<div class="wrap page"><span class="kicker">IÐN503G</span><h1>Um efnið</h1><div class="section panel"><h2>Lesefni námskeiðsins</h2><p>' + book +
    '</p></div><div class="panel"><h2>Eldri próf</h2><p>Lokaprófið 2024 og sjúkraprófið 2025 fylgja röð, valkostum og stigavægi prófanna í námskeiðsmöppunni. Bakgrunnur tilvikanna fylgir báðum tilviksspurningum í hvoru prófi.</p>' +
    '<p>Þegar þú lýkur prófi sérðu tillögur að krossasvörum og atriði til að meta ritgerðarsvörin þín. Þetta eru æfingaviðmið sem útbúin voru fyrir vefinn.</p></div>' +
    '<div class="panel"><h2>Slembiæfingar</h2><p>Bankinn inniheldur ' + bank.length + ' sjálfstæðar spurningar úr námsefninu. Við hverja spurningu fylgja matsatriði og tilvísun í kennsluefni í yfirferðinni.</p><ul>' +
    topics.map(t => "<li>" + esc(t) + "</li>").join("") + '</ul></div>' +
    '<div class="panel"><h2>Krossaæfingar</h2><p>' + Krossar.bank.size + ' nýjar spurningar voru samdar í anda eldri prófa út frá kennsluefninu. Rökstuðningur og tilvísun í efnið fylgja hverju svari.</p><p><a href="#krossar">Opna krossaæfingar</a></p></div>' +
    '<div class="panel"><h2>Grunnhugtök og hugtakaspjöld</h2><p>Heiti og samheiti eru sótt í <cite>Orðasafn í verkefnastjórnun, íslenskt-enskt</cite> (16. mars 2011) og kennsluglærurnar. Skýringar og dæmi voru samin fyrir æfinguna. Heimild fylgir hverju spjaldi.</p><p><a href="#spjold">Opna hugtakayfirlit og spjöld</a></p></div></div>';
}

function editor(s, q) {
  if (q.type === "choice") {
    return '<fieldset class="choices"><legend>Veldu eitt svar</legend>' + q.options.map((option, i) =>
      '<label class="choice"><input type="radio" name="answer" value="' + i + '" ' + (s.answers[q.id] === i ? "checked" : "") + "><span>" + esc(option) + "</span></label>").join("") + "</fieldset>";
  }
  const answer = s.answers[q.id] || "";
  return '<label class="answer-label" for="essay">Svarið þitt</label><textarea id="essay" lang="is" spellcheck="true" placeholder="Skrifaðu svarið þitt hér …">' +
    esc(answer) + '</textarea><div class="metrics"><span id="word-count">' + words(answer) + ' orð</span><span id="save-status">' + savedLabel() + "</span></div>";
}

function savedLabel() { return storageOK ? "Vistast í þessum vafra" : "Aðeins í þessum flipa"; }

function ratingOptions(s, q) {
  const max = q.points ?? 2;
  const stored = s.ratings[q.id];
  return '<option value="">Ómetið</option>' + Array.from({ length: max + 1 }, (_, n) =>
    '<option value="' + n + '"' + (stored === n ? " selected" : "") + ">" + (s.mode === "random" ? practiceRatings[n] : n + " af " + max + " stigum") + "</option>").join("");
}

function selfAssessment(s, q) {
  const label = s.mode === "random" ? "Sjálfsmat þitt" : "Stig fyrir svarið";
  return '<div class="field"><label for="rating">' + label + '</label><select id="rating">' + ratingOptions(s, q) + "</select></div>";
}

function hasEssayAnswer(s, q) {
  return q.type !== "choice" && isAnswered(q, s.answers[q.id]);
}

function reviewCopyControl(wholeSession, allowImport = false) {
  const buttonText = wholeSession ? "Afrita ritgerðarsvör fyrir ChatGPT" : "Afrita svar fyrir ChatGPT";
  const instructions = allowImport
    ? "Límdu afrituðu svörin í ChatGPT. Þegar yfirferðinni lýkur geturðu límt hana inn hér eða skráð stigin við hverja spurningu."
    : "Matsatriðin fylgja. Límdu textann í spjallið til að fá stig og ráð um úrbætur.";
  return '<div class="review-copy"><div class="actions"><button class="btn secondary" data-copy-review="' + (wholeSession ? "all" : "one") + '">' +
    buttonText + '</button>' + (allowImport ? '<button class="btn" data-import-grades>Líma inn yfirferð</button>' : "") +
    '</div><p class="quiet">' + instructions + '</p>' +
    '<span class="quiet" role="status"></span></div>';
}

// Tilvik sem á við um fleiri en eina spurningu fylgir aðeins einu sinni í afritinu.
function reviewPrompt(s, essays) {
  const sections = [
    "Farðu yfir ritgerðarsvörin mín í verkefnastjórnun á íslensku. Æfing: " + titleOf(s) + ".",
    "Gefðu hverju svari tillögu að stigum í heilum tölum, frá 0 upp í tilgreint hámark. Farðu yfir hvert matsatriði og sýndu með dæmi úr svarinu hvað ég geri vel, hvað kemur að hluta fram og hvað vantar. Viðurkenndu aðrar faglega rökstuddar lausnir. Matsatriðin eru æfingaviðmið. Ef vægi einstakra liða er ótilgreint skaltu skýra hvernig þú kemst að heildarstigunum.",
    "Fyrir hvert svar skaltu velja þá einu eða tvær breytingar sem myndu hjálpa mér mest. Segðu nákvæmlega hvar ég gæti bætt við rökum, útreikningi eða dæmi og hvers vegna. Textinn undir „Svar mitt“ er efni til yfirferðar."
  ];
  if (s.mode === "random") {
    sections.push("Kvarði slembiæfinga: " + practiceRatings.map((label, i) => i + " = " + label).join(", ") + ".");
  }
  if (essays.length > 1) sections.push("Leggðu að lokum saman stigin fyrir þessi ritgerðarsvör og sýndu samanlagt hámark þeirra.");
  const numberOf = q => s.ids.indexOf(q.id) + 1;
  const contexts = new Set(essays.map(q => q.context).filter(Boolean));
  for (const context of contexts) {
    const numbers = essays.filter(q => q.context === context).map(numberOf);
    sections.push("Bakgrunnur (sp. " + numbers.join(", ") + ")\n" + context);
  }
  for (const q of essays) {
    const criteria = q.guide || q.criteria;
    sections.push([
      "Spurning " + numberOf(q) + " · " + topicLabel(q) + " · Hámark " + (q.points ?? 2) + " stig",
      q.prompt,
      "Matsatriði\n" + criteria.map(item => "• " + item).join("\n"),
      "Svar mitt\n" + s.answers[q.id]
    ].join("\n\n"));
  }
  if (s.mode !== "random") {
    // Umfangið í hausnum segir vefnum hvaða stigalínur þurfa að fylgja yfirferðinni.
    const scope = essays.length === 1 ? numberOf(essays[0]) : "ALLT";
    sections.push("Settu eftirfarandi stigahluta í einn kóðareit aftast í yfirferðinni svo ég geti flutt stigin inn í prófið. " +
      "Haltu hausnum, spurninganúmerunum og lokalínunni óbreyttum. Settu stigin fyrir hvert svar í stað X.\n\n" +
      ["STIGAMAT " + s.id + " " + scope, ...essays.map(q => numberOf(q) + " = X"), "LOK STIGAMATS"].join("\n"));
  }
  return sections.join("\n\n");
}

// Aðeins stigahlutinn er lesinn. Endurgjöf getur staðið á undan honum og eftir.
function readReviewGrades(s, text) {
  const lines = text.split(/\r?\n/).map(line => line.trim());
  const start = lines.findIndex(line => /^STIGAMAT\s/.test(line));
  const end = lines.indexOf("LOK STIGAMATS");
  if (start < 0 || end <= start) throw new Error("Límdu inn allan stigahlutann frá STIGAMAT til LOK STIGAMATS.");
  if (lines.slice(start + 1).some(line => /^STIGAMAT\s/.test(line)) || lines.lastIndexOf("LOK STIGAMATS") !== end) {
    throw new Error("Límdu inn eina yfirferð í einu.");
  }
  const [, attempt, scope] = /^STIGAMAT\s+(\S+)\s+(ALLT|[1-9]\d*)$/.exec(lines[start]) || [];
  if (!scope) throw new Error("Haus stigahlutans er ófullkominn. Afritaðu hann með stigunum.");
  if (attempt !== s.id) throw new Error("Þetta mat tilheyrir annarri próftilraun.");

  const list = questions(s);
  const expected = list.filter((q, i) => hasEssayAnswer(s, q) && (scope === "ALLT" || Number(scope) === i + 1));
  if (!expected.length) throw new Error("Yfirferðin þarf að eiga við svaraða ritgerðarspurningu.");
  const grades = {};
  for (const line of lines.slice(start + 1, end).filter(Boolean)) {
    const row = /^([1-9]\d*)\s*=\s*(\d+)$/.exec(line);
    if (!row) throw new Error("Hver stigalína þarf spurninganúmer og heil stig, til dæmis 11 = 8.");
    const q = list[Number(row[1]) - 1];
    if (!expected.includes(q)) throw new Error("Spurning " + row[1] + " tilheyrir ekki þessari yfirferð.");
    if (Object.hasOwn(grades, q.id)) throw new Error("Spurning " + row[1] + " kemur tvisvar fyrir.");
    const points = Number(row[2]);
    if (points > q.points) throw new Error("Spurning " + row[1] + " getur mest gefið " + q.points + " stig.");
    grades[q.id] = points;
  }
  if (Object.keys(grades).length !== expected.length) throw new Error("Stig vantar fyrir eina eða fleiri spurningar í þessari yfirferð.");
  return grades;
}

function openGradeImport(s) {
  if (!s || !isDone(s) || s.mode === "random") return;
  modal("Flytja inn stig úr yfirferð", '<form id="grade-import-form">' +
    '<label for="grade-import-text" class="answer-label">Límdu inn svar ChatGPT eða stigahlutann úr svarinu.</label>' +
    '<textarea id="grade-import-text" aria-describedby="grade-import-error" spellcheck="false"></textarea>' +
    '<p id="grade-import-error" role="alert"></p><div class="actions">' +
    '<button type="button" class="btn secondary" data-close>Hætta við</button><button class="btn" type="submit">Skrá stig</button></div></form>');
  const field = $("grade-import-text");
  field.focus();
  $("grade-import-form").addEventListener("submit", event => {
    event.preventDefault();
    try {
      // Sannreynum allt matið áður en við uppfærum nýjustu vistuðu útgáfu tilraunarinnar.
      change(s.id, latest => Object.assign(latest.ratings, readReviewGrades(latest, field.value)));
    } catch (error) {
      $("grade-import-error").textContent = error.message;
      field.setAttribute("aria-invalid", "true");
      field.focus();
      return;
    }
    render(false);
    $("grade-status").textContent = "Stig úr yfirferðinni hafa verið skráð.";
    main.querySelector("[data-import-grades]")?.focus({ preventScroll: true });
  });
}

async function copyReview(button) {
  const s = sessions.get(route.id);
  if (!s || !isDone(s)) return;
  const list = questions(s);
  const selected = button.dataset.copyReview === "all" ? list : list.slice(route.i, route.i + 1);
  const essays = selected.filter(q => hasEssayAnswer(s, q));
  if (!essays.length) return;
  const prompt = reviewPrompt(s, essays);
  try {
    await navigator.clipboard.writeText(prompt);
    button.closest(".review-copy")?.querySelector('[role="status"]')?.replaceChildren("Afritað. Textinn er tilbúinn til að líma í spjallið.");
  } catch {
    // Vafrar sem loka á klippiborðið geta samt sýnt allan textann til handvirkrar afritunar.
    if (!button.isConnected) return;
    modal("Afrita fyrir yfirferð", '<p>Afritaðu valda textann og límdu hann í spjallið.</p>' +
      '<label class="answer-label" for="review-text">Texti til yfirferðar</label><textarea id="review-text" readonly></textarea>' +
      '<div class="actions"><button class="btn secondary" data-close>Loka</button></div>');
    const field = $("review-text");
    field.value = prompt;
    field.focus();
    field.select();
  }
}

function feedback(s, q) {
  const answer = s.answers[q.id];
  const has = isAnswered(q, answer);
  const choice = q.type === "choice";
  const given = has ? (choice ? q.options[answer] : answer) : "Ekkert svar skráð.";
  const guide = q.guide || q.criteria || [];
  return '<h3>Svarið þitt</h3><div class="answer-text">' + esc(given) + '</div><div class="feedback"><h3>' +
    (choice ? "Tillaga að svari" : "Matsatriði fyrir svarið") + "</h3>" +
    (choice ? "<p><strong>" + esc(q.options[q.correct]) + "</strong></p>" : "") +
    '<ul>' + guide.map(item => "<li>" + esc(item) + "</li>").join("") + "</ul>" +
    (!choice && has ? reviewCopyControl(false) + selfAssessment(s, q) : "") +
    '<p class="source">' + esc(q.source) + "</p></div>";
}

function navPanel(s, i) {
  const done = isDone(s);
  return '<aside class="nav-panel"><h2>Spurningayfirlit</h2><p class="quiet" id="total-answered">' + answered(s) + " af " + s.ids.length +
    ' svörum</p><div class="track" aria-hidden="true"><span id="progress" style="width:' + (answered(s) / s.ids.length * 100) + '%"></span></div><div class="qgrid">' +
    questions(s).map((q, j) => {
      const has = isAnswered(q, s.answers[q.id]);
      const mark = Boolean(s.marks[q.id]);
      return '<a data-number="' + j + '" aria-label="' + navLabel(j, has, mark) + '" href="' + questionLink(s, j) + '" class="' +
        (has ? "answered " : "") + (mark ? "flagged" : "") + '" ' + (i === j ? 'aria-current="step"' : "") + ">" + (j + 1) + "</a>";
    }).join("") + '</div>' + (done ? '<a class="btn secondary" href="' + resultLink(s) + '">Yfirlit yfir svör</a>' : '<button class="btn secondary" data-finish>Ljúka æfingu</button>') + "</aside>";
}

function navLabel(j, has, mark) {
  return "Spurning " + (j + 1) + (has ? ", svarað" : ", ósvarað") + (mark ? ", merkt" : "");
}

function questionPage(s, i) {
  const q = questions(s)[i];
  const done = isDone(s);
  const last = i === s.ids.length - 1;
  const title = s.mode === "random" ? q.title : "Spurning " + (i + 1);
  return '<div class="page wrap"><a class="back" href="' + (done ? resultLink(s) : "#yfirlit") + '">' + (done ? "Yfirlit yfir svör" : "Aftur á yfirlit") + '</a>' +
    '<div class="page-head"><span class="kicker">' + (done ? "Yfirferð" : "Æfing í vinnslu") + '</span><h1>' + esc(titleOf(s)) + '</h1></div><div class="layout"><article class="question">' +
    '<div class="stage-meta">' + badge((i + 1) + " af " + s.ids.length) + badge(typeName(q), q.context ? "gold" : "blue") + (q.points ? "<span>" + q.points + " stig</span>" : "") + "</div>" +
    "<h2>" + esc(title) + "</h2>" +
    (q.context ? '<details class="context" open><summary>Bakgrunnur tilviks</summary><p>' + esc(q.context) + "</p></details>" : "") +
    '<p class="stem">' + esc(q.prompt) + "</p>" +
    (q.image ? '<a href="' + esc(q.image) + '" target="_blank" rel="noopener" aria-label="Opna stærri prófmynd í nýjum flipa"><img class="exam-image" src="' + esc(q.image) + '" alt="' + esc(q.imageAlt) + '"></a>' : "") +
    (done ? feedback(s, q) : editor(s, q)) +
    (!done ? '<label class="flag"><input type="checkbox" id="mark"' + (s.marks[q.id] ? " checked" : "") + '> Merkja til yfirferðar</label>' : "") +
    '<div class="actions bottom-controls">' + (i ? '<a class="btn secondary" href="' + questionLink(s, i - 1) + '">Fyrri spurning</a>' : "<span></span>") +
    (last ? (done ? '<a class="btn" href="' + resultLink(s) + '">Yfirlit yfir svör</a>' : '<button class="btn" data-finish>Ljúka æfingu</button>') :
      '<a class="btn" href="' + questionLink(s, i + 1) + '">Næsta spurning</a>') + "</div></article>" + navPanel(s, i) + "</div></div>";
}

// Ómetið ritgerðarsvar er aðgreint frá auðu svari sem gefur núll stig.
function assessment(s, q) {
  if (!isAnswered(q, s.answers[q.id])) return { label: "Ósvarað", points: 0 };
  if (q.type === "choice") {
    const right = s.answers[q.id] === q.correct;
    return { label: right ? "Rétt svar" : "Rangt svar", points: right ? q.points : 0 };
  }
  const rating = s.ratings[q.id];
  if (!Number.isInteger(rating) || rating < 0 || rating > (q.points ?? 2)) return { label: "Ómetið svar", points: null };
  const label = s.mode === "random" ? practiceRatings[rating] : rating + " af " + q.points + " stigum";
  return { label, points: rating };
}

function resultMetrics(s, list) {
  const marks = list.map(q => assessment(s, q));
  const pending = marks.filter(m => m.points === null).length;
  const count = '<div><strong>' + answered(s) + ' / ' + list.length + '</strong><small>Spurningum svarað</small></div>';
  const remaining = '<div><strong>' + pending + '</strong><small>Ritgerðarsvör eftir að meta</small></div>';
  if (s.mode === "random") {
    const marked = list.filter(q => s.marks[q.id]).length;
    return count + remaining + '<div><strong>' + marked + '</strong><small>Merkt til yfirferðar</small></div>';
  }

  // Auð svör telja til hámarksins. Einkunn birtist fyrst þegar öll skrifleg svör hafa fengið stig.
  const max = list.reduce((sum, q) => sum + q.points, 0);
  const total = marks.reduce((sum, m) => sum + (m.points ?? 0), 0);
  // Notum íslenska tugakommu líka í vöfrum sem vantar íslensk tungumálagögn.
  const decimalGrade = (10 * total / max).toFixed(1).replace(/\.0$/, "").replace(".", ",");
  const grade = pending ? "Bíður mats" : decimalGrade + " / 10";
  return '<div><strong>' + grade + '</strong><small>Æfingaeinkunn</small></div>' +
    '<div><strong>' + total + ' / ' + max + '</strong><small>' + (pending ? "Stig komin" : "Heildarstig") + '</small></div>' + remaining + count;
}

function resultRow(s, q, i) {
  const editable = s.mode !== "random" && hasEssayAnswer(s, q);
  const status = [s.marks[q.id] ? "Merkt" : "", editable ? "" : assessment(s, q).label].filter(Boolean).join(" · ");
  const select = editable ? '<select data-grade-question="' + esc(q.id) + '" aria-label="Stig fyrir spurningu ' + (i + 1) + '">' +
    ratingOptions(s, q) + '</select>' : "";
  return '<li><a href="' + questionLink(s, i) + '"><span>' + (i + 1) + '. ' + esc(topicLabel(q)) + '</span>' +
    (status ? '<small>' + esc(status) + '</small>' : '') + '</a>' + select + '</li>';
}

function resultPage(s) {
  const list = questions(s);
  const exam = s.mode !== "random";
  const intro = exam ? "Krossaspurningar reiknast sjálfkrafa. Skráð stig fyrir ritgerðarsvör bætast við heildina og ósvaraðar spurningar gefa núll stig." :
    "Opnaðu spurningu til að bera svarið þitt saman við matsatriðin og skrá eigið mat.";
  return '<div class="wrap page"><a class="back" href="#saga">Æfingasaga</a><div class="page-head"><span class="kicker">Yfirferð</span><h1>' +
    esc(titleOf(s)) + '</h1><p class="intro">' + intro + '</p></div>' +
    '<div class="result-metrics' + (exam ? ' exam-metrics' : '') + '" aria-live="polite" aria-atomic="true">' + resultMetrics(s, list) + '</div>' +
    '<p id="grade-status" role="status"></p><section class="panel"><h2>Svör og matsatriði</h2>' +
    (list.some(q => hasEssayAnswer(s, q)) ? reviewCopyControl(true, exam) : "") + '<ul class="exam-index">' +
    list.map((q, i) => resultRow(s, q, i)).join("") +
    '</ul></section><div class="actions section"><button class="btn" data-start="' + s.mode + '">' + (s.mode === "random" ? "Ný slembiæfing" : "Taka prófið aftur") +
    '</button><a class="btn secondary" href="#yfirlit">Á yfirlit</a></div></div>';
}

function render(focus = true, { syncCursor = true, keepDialog = false } = {}) {
  const [page, id, number, reviewNumber] = location.hash.slice(1).split("/");
  Krossar.stopClock();
  for (const attempt of sessions.values()) {
    if (Krossar.timeIsUp(attempt)) change(attempt.id, () => {});
  }
  const s = sessions.get(id);
  if (dialog.open && !keepDialog) dialog.close();
  route = {};
  let nav = "yfirlit";
  let title = "Yfirlit";
  if (page === "saga") {
    nav = page; title = "Æfingasaga"; main.innerHTML = historyPage();
  } else if (page === "efni") {
    nav = page; title = "Um efnið"; main.innerHTML = sourcesPage();
  } else if (page === "spjold") {
    nav = ""; title = "Hugtakaspjöld"; main.innerHTML = Flashcards.render();
  } else if (page === "krossar") {
    nav = ""; title = "Krossaæfingar"; main.innerHTML = Krossar.startPage(ordered());
    if (["2024", "2025", "both"].includes(id)) {
      const source = $("mc-source");
      source.value = id;
      source.dispatchEvent(new Event("change", { bubbles: true }));
    }
  } else if (page === "nidur" && s && isDone(s)) {
    route = { id };
    nav = "saga"; title = "Yfirferð · " + titleOf(s);
    main.innerHTML = Krossar.isMode(s.mode) ? Krossar.results(s, number, reviewNumber) : resultPage(s);
  } else if (page === "lota" && s) {
    const i = Math.max(0, Math.min(s.ids.length - 1, (parseInt(number, 10) || 1) - 1));
    if (syncCursor && !isDone(s) && i !== s.cursor) change(id, latest => { latest.cursor = i; });
    route = { id, i };
    nav = isDone(s) ? "saga" : "";
    title = titleOf(s) + " · Spurning " + (i + 1);
    if (Krossar.isMode(s.mode) && isDone(s)) {
      location.replace(resultLink(s));
      return;
    }
    main.innerHTML = Krossar.isMode(s.mode) ? Krossar.questionPage(s, i) : questionPage(s, i);
    if (Krossar.isMode(s.mode)) Krossar.startClock(s);
  } else {
    main.innerHTML = home();
  }
  document.title = title + " · Verkefnastjórnun";
  document.querySelectorAll(".mast nav a").forEach(a => {
    if (a.hash === "#" + nav) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  if (focus) {
    main.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

function modal(title, content) {
  $("dialog-content").innerHTML = '<h2 id="dialog-heading">' + esc(title) + "</h2>" + content;
  dialog.showModal();
}

function startDialog(mode) {
  if (mode !== "random") {
    modal(exams[mode].title, "<p>" + esc(exams[mode].instructions) + '</p><p class="dialog-note">Svör vistast jafnóðum. Matsatriðin birtast þegar þú lýkur prófinu.</p>' +
      '<div class="actions"><button class="btn secondary" data-close>Hætta við</button><button class="btn" data-begin="' + mode + '">Hefja próf</button></div>');
    return;
  }
  const topics = [...new Set(bank.map(q => q.topic))].sort((a, b) => a.localeCompare(b, "is"));
  modal("Velja slembiæfingu", '<p>Dragðu ritgerðarspurningar úr bankanum. Matsatriði og heimildir fylgja í lokin.</p><div class="field">' +
    '<label for="topic">Viðfangsefni</label><select id="topic"><option value="">Öll viðfangsefni</option>' +
    topics.map(t => '<option value="' + esc(t) + '">' + esc(t) + "</option>").join("") +
    '</select></div><div class="field"><label for="count">Fjöldi spurninga</label><select id="count"></select></div><div class="actions">' +
    '<button class="btn secondary" data-close>Hætta við</button><button class="btn" data-begin="random">Hefja æfingu</button></div>');
  refreshCounts();
}

function refreshCounts() {
  const count = $("count");
  const max = bank.filter(q => !$("topic").value || q.topic === $("topic").value).length;
  const choices = [...new Set([1, 3, 5, 8].map(n => Math.min(n, max)))];
  const selected = Math.min(Number(count.value) || 3, max);
  count.innerHTML = choices.map(n => '<option value="' + n + '">' + n + (n === 1 ? " spurning" : " spurningar") + "</option>").join("");
  count.value = choices.includes(selected) ? selected : choices[choices.length - 1];
}

function finishDialog() {
  const s = sessions.get(route.id);
  if (!s || isDone(s)) return;
  const blanks = s.ids.length - answered(s);
  const marked = s.ids.filter(id => s.marks[id]).length;
  const progress = blanks ? "Ósvaraðar spurningar: " + blanks + "." : "Þú hefur svarað öllum spurningunum.";
  modal("Ljúka æfingu?", "<p>" + progress + (marked ? " Merktar til yfirferðar: " + marked + "." : "") +
    '</p><p class="dialog-note">' + (Krossar.isMode(s.mode) ? (Krossar.isPast(s.mode) ? "Tvö stig fást fyrir rétt svar eins og í frumprófinu." : "Eitt stig fæst fyrir rétt svar.") + " Röng og auð svör gefa núll stig. Þú getur skoðað skýringarnar eftir skil." : "Við lok æfingar vistast lokasvörin og þú færð aðgang að yfirferð og sjálfsmati.") + '</p>' +
    '<div class="actions"><button class="btn secondary" data-close>Halda áfram að svara</button><button class="btn" data-submit>Staðfesta lok</button></div>');
}

function syncProgress(s, q) {
  const n = answered(s);
  const has = isAnswered(q, s.answers[q.id]);
  const mark = Boolean(s.marks[q.id]);
  const tile = main.querySelector('[data-number="' + route.i + '"]');
  tile.classList.toggle("answered", has);
  tile.classList.toggle("flagged", mark);
  tile.setAttribute("aria-label", navLabel(route.i, has, mark));
  $("total-answered").textContent = n + " af " + s.ids.length + " svörum";
  $("progress").style.width = n / s.ids.length * 100 + "%";
  if ($("word-count")) $("word-count").textContent = words(s.answers[q.id]) + " orð";
  if ($("save-status")) $("save-status").textContent = storageOK ? "Vistað í þessum vafra" : savedLabel();
}

function editQuestion(event) {
  const s = sessions.get(route.id);
  if (!s) return;
  if (Krossar.isMode(s.mode)) return Krossar.select(s, route.i, event.target);
  const field = event.target;
  const list = questions(s);
  const q = field.dataset.gradeQuestion ? list.find(item => item.id === field.dataset.gradeQuestion) : list[route.i];
  if (!q) return;
  if (isDone(s) && (field.id === "rating" || field.dataset.gradeQuestion) && hasEssayAnswer(s, q)) {
    const latest = change(s.id, current => {
      if (field.value === "") delete current.ratings[q.id];
      else current.ratings[q.id] = Number(field.value);
    });
    if (field.dataset.gradeQuestion) {
      $("grade-status").textContent = "";
      main.querySelector(".result-metrics").innerHTML = resultMetrics(latest, list);
    }
    return;
  }
  if (isDone(s) || (field.id !== "essay" && field.name !== "answer" && field.id !== "mark")) return;
  const latest = change(s.id, current => {
    if (isDone(current)) return;
    if (field.id === "mark") current.marks[q.id] = field.checked;
    else current.answers[q.id] = q.type === "choice" ? Number(field.value) : field.value;
  });
  if (isDone(latest)) render(false);
  else syncProgress(latest, q);
}

main.addEventListener("input", event => { if (event.target.id === "essay") editQuestion(event); });
main.addEventListener("change", event => { if (event.target.id !== "essay") editQuestion(event); });
document.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.hasAttribute("data-mcq")) return Krossar.act(button.dataset.mcq);
  if (button.hasAttribute("data-copy-review")) copyReview(button);
  if (button.hasAttribute("data-import-grades")) openGradeImport(sessions.get(route.id));
  if (button.hasAttribute("data-start")) startDialog(button.dataset.start);
  if (button.hasAttribute("data-close")) dialog.close();
  if (button.hasAttribute("data-finish")) finishDialog();
  if (button.hasAttribute("data-begin")) {
    const mode = button.dataset.begin;
    const count = Number($("count")?.value);
    const topic = $("topic")?.value;
    dialog.close();
    begin(mode, count, topic);
  }
  if (button.hasAttribute("data-submit")) {
    const s = change(route.id, current => { current.finished ||= Date.now(); });
    dialog.close();
    location.hash = resultLink(s);
  }
});
dialog.addEventListener("change", event => { if (event.target.id === "topic") refreshCounts(); });
window.addEventListener("hashchange", () => render());
window.addEventListener("storage", event => {
  if (!event.key?.startsWith(prefix)) return;
  const current = parseSession(event.newValue);
  if (!current) return;
  const previous = sessions.get(current.id);
  sessions.set(current.id, current);
  // Annar flipi má uppfæra svörin án þess að þessi flipi skrifi sitt spurninganúmer til baka.
  if (route.id === current.id && (isDone(current) !== isDone(previous || {}) || document.activeElement?.id !== "essay")) {
    const importing = dialog.open && Boolean($("grade-import-form"));
    if (!dialog.open || importing || isDone(current) !== isDone(previous || {})) {
      render(false, { syncCursor: false, keepDialog: importing });
    }
  }
  else if (!route.id && !dialog.open && ["", "#yfirlit", "#saga"].includes(location.hash)) render(false);
});
loadSessions();
render(false);
