/* Theme toggle, findings filters, copy buttons. No dependencies. */
{
  const root = document.documentElement;

  // Light / dark toggle. Starts from the system setting, remembers the choice.
  const btn = document.getElementById('theme-btn');
  const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  if (btn) btn.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  // Label table cells so the findings table stacks on phones.
  for (const t of document.querySelectorAll('table.stack')) {
    const heads = [...t.querySelectorAll('thead th')].map(th => th.textContent.trim());
    for (const tr of t.querySelectorAll('tbody tr')) [...tr.cells].forEach((td, i) => td.dataset.l = heads[i] || '');
  }

  // Findings filters.
  const table = document.getElementById('ft');
  if (table && document.getElementById('f-q')) {
    const q = document.getElementById('f-q');
    const none = document.getElementById('f-none');
    const state = { sev: '', st: '' };
    const apply = () => {
      const term = (q.value || '').toLowerCase().trim();
      let shown = 0;
      for (const tr of table.tBodies[0].rows) {
        const ok = (!state.sev || tr.dataset.sev === state.sev) &&
                   (!state.st || tr.dataset.status === state.st) &&
                   (!term || tr.textContent.toLowerCase().includes(term));
        tr.hidden = !ok;
        if (ok) shown++;
      }
      none.hidden = shown > 0;
    };
    const chips = (id, key) => {
      const box = document.getElementById(id);
      box.addEventListener('click', e => {
        const b = e.target.closest('.chip');
        if (!b) return;
        for (const c of box.children) c.classList.toggle('on', c === b);
        state[key] = b.dataset.v;
        apply();
      });
    };
    chips('f-sev', 'sev');
    chips('f-st', 'st');
    q.addEventListener('input', apply);
  }

  // Copy buttons on code blocks.
  for (const pre of document.querySelectorAll('.prose pre')) {
    const box = document.createElement('div');
    box.className = 'codebox';
    const holder = pre.closest('div.highlighter-rouge') || pre;
    holder.parentNode.insertBefore(box, holder);
    box.appendChild(holder);
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'copy'; b.textContent = 'Copy';
    b.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(pre.innerText); b.textContent = 'Copied'; }
      catch (e) { b.textContent = 'Select and copy'; }
      setTimeout(() => b.textContent = 'Copy', 1600);
    });
    box.appendChild(b);
  }
}
