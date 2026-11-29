/* GTCPA site v2 — one place to set your links.
   Leave a value empty ('') and its buttons fall back to LinkedIn. */
const LINKS = {
  linkedin: 'https://www.linkedin.com/in/tedemancpa',
  booking:  '',   // e.g. your Calendly / Google Calendar appointment page
  coffee:   'https://buymeacoffee.com/gtcpa',   // your Buy Me a Coffee page URL
  toptal:   'https://www.toptal.com/management-consultants/resume/garrett-tedeman#BQwge6'
};

document.querySelectorAll('[data-link]').forEach(a => {
  const url = LINKS[a.dataset.link] || LINKS.linkedin;
  a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
});

// mobile menu
const toggle = document.querySelector('.menu-toggle'), menu = document.querySelector('.menu');
if (toggle) toggle.addEventListener('click', () => {
  const open = menu.classList.toggle('open'); toggle.setAttribute('aria-expanded', open);
});

// Record-to-Report line on the home page
const R2R = {
  record:    {a:'Drafting and coding routine journal entries, matching invoices and payments, and flagging postings that break a rule before they hit the ledger.',
              c:'Posting authority stays with people. Every agent-drafted entry carries its source document and a named approver, the same as a manual one.'},
  reconcile: {a:'Matching open items across accounts, proposing clearing entries, and sorting exceptions by size and age so accountants start with what matters.',
              c:'Matching rules and tolerance limits are documented and owned by Finance. Unmatched items still need a person to sign off.'},
  close:     {a:'Tracking the close calendar, preparing recurring accruals, chasing late tasks and explaining why a balance moved since last period.',
              c:'The close checklist remains the system of record. Agent steps leave the same evidence trail an auditor expects from a manual step.'},
  report:    {a:'Drafting variance commentary, answering "why did this change" questions against the ledger, and assembling first-draft management reports.',
              c:'Numbers come from governed data, never from the model. A reviewer approves commentary before it reaches leadership.'},
  plan:      {a:'Refreshing forecasts in SAP Analytics Cloud, running what-if scenarios on request, and pointing planners at the drivers that moved.',
              c:'Planning assumptions are versioned and owned by FP&A. An agent can propose a forecast; a planner publishes it.'}
};
const tabs = document.querySelectorAll('.r2r-tabs button');
function showStage(key){
  tabs.forEach(t => t.setAttribute('aria-selected', t.dataset.stage === key));
  document.getElementById('r2r-agent').textContent = R2R[key].a;
  document.getElementById('r2r-control').textContent = R2R[key].c;
}
tabs.forEach((t,i) => {
  t.addEventListener('click', () => showStage(t.dataset.stage));
  t.addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
    n.focus(); showStage(n.dataset.stage);
  });
});

// click a sample to enlarge
const box = document.querySelector('dialog.lightbox');
if (box) {
  document.querySelectorAll('.shot button').forEach(b => b.addEventListener('click', () => {
    const img = b.querySelector('img'); const big = box.querySelector('img');
    big.src = img.src; big.alt = img.alt; box.showModal();
  }));
  box.addEventListener('click', e => { if (e.target === box) box.close(); });
}

// preselect the inquiry topic from ?interest=
const pick = new URLSearchParams(location.search).get('interest');
const sel = document.getElementById('interest');
if (pick && sel) [...sel.options].forEach(o => { if (o.value === pick) sel.value = pick; });
