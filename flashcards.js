"use strict";

window.Flashcards = (() => {
  const storageKey = "idn503g-flashcards-v1";
  const shortRound = 10;
  let catalog;
  let byId;
  let topics;
  let state;
  let lastSaved = null;
  let storageAvailable = true;

  function emptyState() {
    return { view: "setup", topic: "", size: "short", round: null };
  }

  function readState(raw) {
    if (!raw) return emptyState();
    try {
      const saved = JSON.parse(raw);
      const restored = emptyState();
      if (topics.includes(saved.topic)) restored.topic = saved.topic;
      if (saved.size === "all") restored.size = "all";
      const round = saved.round;
      if (!round || !Array.isArray(round.ids) || !round.ids.length ||
          !round.ids.every(id => byId.has(id)) || new Set(round.ids).size !== round.ids.length ||
          !Array.isArray(round.known) || round.known.length > round.ids.length ||
          !round.known.every(value => typeof value === "boolean")) return restored;
      restored.round = round;
      restored.view = saved.view === "round" ? "round" : "setup";
      return restored;
    } catch {
      return emptyState();
    }
  }

  // Lotan á sinn geymslulykil og snertir ekki vistuð próf eða æfingasöguna.
  function save() {
    if (!storageAvailable) return;
    try {
      const serialized = JSON.stringify(state);
      localStorage.setItem(storageKey, serialized);
      lastSaved = serialized;
    } catch {
      storageAvailable = false;
    }
  }

  // Berum stöðuna saman rétt fyrir aðgerð. Smellur í gömlum flipa á ekki að meta
  // spjald sem er þegar afgreitt eða skipta út nýrri lotu úr öðrum flipa.
  function syncFromStorage() {
    if (!storageAvailable) return false;
    try {
      const latest = localStorage.getItem(storageKey);
      if (latest === lastSaved) return false;
      state = readState(latest);
      lastSaved = latest;
      return true;
    } catch {
      storageAvailable = false;
      return false;
    }
  }

  function init() {
    if (state) return;
    catalog = window.STUDY_TERMS;
    byId = new Map(catalog.map(card => [card.id, card]));
    topics = [...new Set(catalog.map(card => card.topic))];
    state = emptyState();
    syncFromStorage();
    main.addEventListener("click", click);
    main.addEventListener("change", changeSelection);
    window.addEventListener("storage", event => {
      if (event.key !== storageKey && event.key !== null) return;
      if (syncFromStorage() && location.hash === "#spjold") repaint();
    });
  }

  function selectedCards() {
    return state.topic ? catalog.filter(card => card.topic === state.topic) : catalog;
  }

  function button(action, label, secondary = false, cardId) {
    const id = cardId === undefined ? "" : ' data-flash-id="' + esc(cardId) + '"';
    return '<button type="button" class="btn' + (secondary ? " secondary" : "") +
      '" data-flash-action="' + action + '"' + id + ">" + label + "</button>";
  }

  function answer(card) {
    return '<p lang="en" class="quiet">' + esc(card.en) + '</p><p>' + esc(card.definition) +
      '</p><p><strong>Dæmi</strong> · ' + esc(card.example) + '</p><p class="source">Heimild · ' + esc(card.source) + "</p>";
  }

  function glossary(cards) {
    const groups = (state.topic ? [state.topic] : topics).map(topic => {
      const group = cards.filter(card => card.topic === topic)
        .sort((a, b) => a.term.localeCompare(b.term, "is"));
      const rows = group.map(card => '<div><dt><strong>' + esc(card.term) +
        '</strong></dt><dd>' + answer(card) + '</dd></div>').join("");
      return '<details class="flash-group"' + (state.topic ? " open" : "") + '><summary>' +
        esc(topic) + " (" + group.length + ')</summary><dl class="flash-terms">' + rows + "</dl></details>";
    });
    return '<section class="panel section flash-glossary"><h2>Hugtakayfirlit</h2>' +
      '<p class="quiet">Heimildir hugtakanna eru <cite>Orðasafn í verkefnastjórnun, íslenskt-enskt</cite> (2011) og kennsluglærur námskeiðsins.</p>' +
      groups.join("") + "</section>";
  }

  function setup() {
    const cards = selectedCards();
    const round = state.round;
    const pending = round && round.known.length < round.ids.length;
    const options = topics.map(topic => '<option value="' + esc(topic) + '"' +
      (topic === state.topic ? " selected" : "") + ">" + esc(topic) + "</option>").join("");
    const sizeOptions = (cards.length > shortRound ? '<option value="short">10 slembivalin spjöld</option>' : "") +
      '<option value="all"' + (state.size === "all" || cards.length <= shortRound ? " selected" : "") +
      '>Öll spjöld í valinu (' + cards.length + ')</option>';
    const resume = round ? '<section class="panel section"><h2>' + (pending ? "Lota í vinnslu" : "Síðasta lota") +
      '</h2><p>' + esc(round.topic || "Öll viðfangsefni") + " · " + round.known.length + " af " + round.ids.length +
      ' spjöldum yfirfarin.</p><div class="actions flash-actions">' +
      button("resume", pending ? "Halda áfram með lotu" : "Skoða niðurstöðu") + "</div></section>" : "";
    return resume + '<section class="panel section flash-setup"><h2>Veldu lotu</h2><div class="flash-fields">' +
      '<div class="field"><label for="flash-topic">Viðfangsefni</label><select id="flash-topic"><option value="">Öll viðfangsefni</option>' +
      options + '</select></div><div class="field"><label for="flash-size">Fjöldi spjalda</label><select id="flash-size">' +
      sizeOptions + '</select></div></div><div class="actions flash-actions">' +
      button("start", round ? "Hefja nýja lotu" : "Hefja lotu") + '</div>' +
      (pending ? '<p class="quiet">Ný lota kemur í stað lotunnar sem er í vinnslu.</p>' : "") +
      '</section>' + glossary(cards);
  }

  function activeCard(round) {
    const i = round.known.length;
    const card = byId.get(round.ids[i]);
    const face = round.revealed
      ? '<div class="flash-answer"><h3 tabindex="-1" id="flash-definition">Skýring</h3>' + answer(card) + "</div>"
      : '<p class="quiet">Hvernig myndirðu útskýra hugtakið með eigin orðum?</p>';
    const controls = round.revealed
      ? button("difficult", "Þarf að rifja upp", true, card.id) + button("known", "Kann", false, card.id)
      : button("reveal", "Sýna svar", false, card.id);
    return '<article class="panel section flash-card"><div class="stage-meta"><span class="pill">Spjald ' +
      (i + 1) + ' af ' + round.ids.length + '</span><span>' + esc(card.topic) + '</span></div>' +
      '<h2 class="flash-term" id="flash-term" tabindex="-1">' + esc(card.term) + '</h2>' + face +
      '<div class="actions flash-actions">' + controls + '</div></article><div class="actions section">' +
      button("setup", "Gera hlé og skoða yfirlit", true) + "</div>";
  }

  function difficultIds(round) {
    return round.ids.filter((id, index) => round.known[index] === false);
  }

  function results(round) {
    const difficult = difficultIds(round);
    const list = difficult.map(id => '<li>' + esc(byId.get(id).term) + '</li>').join("");
    return '<section class="panel section flash-results"><h2 tabindex="-1" id="flash-result">Lotu lokið</h2>' +
      '<p>Þú merktir ' + (round.ids.length - difficult.length) + ' af ' + round.ids.length + ' spjöldum sem lærð.</p>' +
      (list ? '<h3>Til upprifjunar</h3><ul>' + list + '</ul>' : "") + '<div class="actions flash-actions">' +
      (list ? button("retry", "Endurtaka erfið spjöld") : "") +
      button("setup", "Velja nýja lotu", Boolean(list)) + "</div></section>";
  }

  function render() {
    init();
    const round = state.round;
    let body = "";
    if (state.view === "setup" || !round) body = setup();
    else if (round.known.length === round.ids.length) body = results(round);
    else body = activeCard(round);
    return '<div class="wrap page flash-page"><h1 tabindex="-1" id="flash-heading">Hugtakaspjöld</h1>' +
      (state.view === "setup" ? '<p class="intro">Æfðu þig í að útskýra hugtökin eða flettu upp skilgreiningum og dæmum í yfirlitinu.</p>' : "") +
      (!storageAvailable ? '<p class="notice">Vafrinn leyfir ekki vistun. Lotan er aðgengileg meðan flipinn er opinn.</p>' : "") +
      body + '</div>';
  }

  function repaint(focusId) {
    main.innerHTML = render();
    if (focusId) document.getElementById(focusId)?.focus();
  }

  function begin(ids, topic) {
    state.round = { ids, topic, known: [], revealed: false };
    state.view = "round";
  }

  function changeSelection(event) {
    if (location.hash !== "#spjold") return;
    if (syncFromStorage()) return repaint();
    if (event.target.id === "flash-size") {
      state.size = event.target.value;
      save();
    } else if (event.target.id === "flash-topic") {
      state.topic = event.target.value;
      save();
      repaint("flash-topic");
    }
  }

  // Matslistinn er í sömu röð og spjöldin. Lengd hans segir hvaða spjald er næst.
  function click(event) {
    if (location.hash !== "#spjold") return;
    const trigger = event.target.closest("[data-flash-action]");
    if (!trigger) return;
    if (syncFromStorage()) return repaint();
    const action = trigger.dataset.flashAction;
    const round = state.round;
    let focus = "flash-heading";
    if (action === "start") {
      const ids = shuffle(selectedCards().map(card => card.id));
      begin(state.size === "all" ? ids : ids.slice(0, shortRound), state.topic);
      focus = "flash-term";
    } else if (action === "setup") {
      state.view = "setup";
    } else if (action === "resume" && round) {
      state.view = "round";
      focus = round.known.length === round.ids.length ? "flash-result" : "flash-term";
    } else if (action === "retry" && round) {
      begin(shuffle(difficultIds(round)), round.topic);
      focus = "flash-term";
    } else if (round && state.view === "round" &&
               trigger.dataset.flashId === String(round.ids[round.known.length])) {
      if (action === "reveal") {
        round.revealed = true;
        focus = "flash-definition";
      } else if (round.revealed && (action === "known" || action === "difficult")) {
        round.known.push(action === "known");
        round.revealed = false;
        focus = round.known.length === round.ids.length ? "flash-result" : "flash-term";
      }
    } else {
      return;
    }
    save();
    repaint(focus);
  }

  return { render };
})();
