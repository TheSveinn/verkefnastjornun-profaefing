"use strict";

const Profval = (() => {
  const years = ["2024", "2025"];

  function yearGroup(year) {
    const exam = exams[year];
    // Númerið er staða í upprunaprófinu, jafnvel þótt ritgerðarliðir séu milli krossa.
    const questions = exam.questions.map((q, i) => {
      if (q.type !== "choice") return "";
      const id = esc(q.id);
      return `<label for="mc-past-${id}"><input type="checkbox" name="past-question" id="mc-past-${id}" value="${id}" checked>
        <span>${i + 1}. ${esc(q.topic)}</span></label>`;
    }).join("");
    return `<fieldset class="mc-past-year" data-exam-year="${year}" hidden disabled>
      <legend>${esc(exam.title)}</legend><div class="mc-past-questions">${questions}</div>
    </fieldset>`;
  }

  function controls() {
    return `<div class="mc-source-control"><label for="mc-source">Hvaðan viltu fá spurningarnar?</label>
      <select id="mc-source" name="mc-source">
        <option value="new">Nýjar æfingaspurningar</option>
        ${years.map(year => `<option value="${year}">${esc(exams[year].title)}</option>`).join("")}
        <option value="both">Bæði gömlu prófin</option>
      </select></div>
      <fieldset id="mc-past-selection" hidden disabled>
        <legend>Veldu prófspurningar</legend>
        <p id="mc-past-overlap" hidden>Sumar spurningar komu fyrir á báðum prófum. Þú getur valið hvora útgáfu fyrir sig.</p>
        <div class="mc-past-actions">
          <button type="button" data-past-bulk="all">Velja allar</button>
          <button type="button" data-past-bulk="none">Hreinsa val</button>
        </div>
        ${years.map(yearGroup).join("")}
        <p id="mc-past-count" role="status" aria-live="polite"></p>
      </fieldset>
      <fieldset id="mc-past-modes" hidden disabled>
        <legend>Hvenær viltu fara yfir svörin?</legend>
        <label><input type="radio" name="past-mode" value="mc-past-study" checked>
          <span><strong>Æfingahamur</strong><small>Án tímamarka. Veldu „Athuga svar“ til að sjá skýringu eftir hverja spurningu.</small></span></label>
        <label><input type="radio" name="past-mode" value="mc-past-exam">
          <span><strong>Prófhamur</strong><small>Án tímamarka. Sjáðu rétt svör og skýringar eftir skil.</small></span></label>
      </fieldset>`;
  }

  // Falið ár heldur sínu vali þegar skipt er um efni. Aðeins virk ár fara inn í lotuna.
  function boxes(form, source) {
    const selectedYears = source === "both" ? years : years.filter(year => year === source);
    return selectedYears.flatMap(year => [...form.querySelectorAll(`[data-exam-year="${year}"] [name="past-question"]`)]);
  }

  function selection(form) {
    const source = form.elements["mc-source"].value;
    if (source === "new") return null;
    const ids = boxes(form, source).filter(box => box.checked).map(box => box.value);
    return { mode: form.elements["past-mode"].value, ids, source };
  }

  function showFieldset(fieldset, visible) {
    fieldset.hidden = !visible;
    fieldset.disabled = !visible;
  }

  function update(form) {
    const select = form.elements["mc-source"];
    const source = select.value;
    const past = source !== "new";
    showFieldset(form.querySelector("#mc-new-modes"), !past);
    showFieldset(form.querySelector("#mc-past-selection"), past);
    showFieldset(form.querySelector("#mc-past-modes"), past);
    for (const group of form.querySelectorAll("[data-exam-year]")) {
      showFieldset(group, source === "both" || group.dataset.examYear === source);
    }
    form.querySelector("#mc-past-overlap").hidden = source !== "both";
    const checked = boxes(form, source).filter(box => box.checked).length;
    const empty = past && checked === 0;
    const warning = "Veldu að minnsta kosti eina prófspurningu.";
    const count = form.querySelector("#mc-past-count");
    const summary = checked === 1 ? "1 spurning valin." : `${checked} spurningar valdar.`;
    count.textContent = empty ? warning : summary;
    select.setCustomValidity(empty ? warning : "");
    form.querySelector('[type="submit"]').disabled = empty;
  }

  // Upphafssíðan er endurteiknuð við leiðaskipti og því ná hlustararnir yfir öll ný eintök formsins.
  document.addEventListener("change", event => {
    if (!event.target.matches('#mc-source, [name="past-question"]')) return;
    const form = event.target.closest("#mc-start");
    if (form) update(form);
  });

  document.addEventListener("click", event => {
    const button = event.target.closest("[data-past-bulk]");
    const form = button?.closest("#mc-start");
    if (!form) return;
    for (const box of boxes(form, form.elements["mc-source"].value)) {
      box.checked = button.dataset.pastBulk === "all";
    }
    update(form);
  });

  return { controls, selection };
})();
