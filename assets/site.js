// 1. Highlights the finding you point at and shows its paper in the margin.
// 2. Opens a paper's abstract when something links to it (for example aroon.cc/#markups).
// 3. Shows the name in the top bar once the large one has scrolled away.
// 4. When the old Google Site shows this page inside itself, links to the real address in the top bar and opens outside links and PDFs in a new tab.
//    (SSRN, the NBER and LinkedIn refuse to load inside another page, and Chrome won't show a PDF there.)
{
  const claims = [...document.querySelectorAll('.claim')];
  const note = document.querySelector('.note');
  const margin = document.querySelector('.margin');
  const wide = matchMedia('(min-width: 701px)');

  const paperOf = (link) => document.getElementById(link.hash.slice(1));

  function fill(paper) {
    const title = document.createElement('h2');
    title.textContent = paper.querySelector('h3').textContent;
    const parts = [title];

    const by = paper.querySelector('.by > :not(.toggle)');
    const status = paper.querySelector('.meta p');
    for (const el of [by, status]) {
      if (!el) continue;
      const p = document.createElement('p');
      p.textContent = el.textContent;
      parts.push(p);
    }

    const figure = paper.querySelector('figure');
    if (figure) parts.push(figure.cloneNode(true));

    const go = document.createElement('div');
    go.className = 'go';
    const abstract = document.createElement('a');
    abstract.href = '#' + paper.id;
    abstract.textContent = 'Abstract';
    go.append(paper.querySelector('.meta a').cloneNode(true), abstract);
    parts.push(go);

    note.replaceChildren(...parts);
    note.hidden = false;
  }

  // Line the note up with its finding. It never leaves the statement, and it stays in the window when both fit.
  function place(claim) {
    const box = margin.getBoundingClientRect();
    const line = claim.getClientRects()[0];
    const end = Math.max(0, box.height - note.offsetHeight);
    const low = Math.min(Math.max(0, 80 - box.top), end);
    const high = Math.max(low, Math.min(end, innerHeight - 20 - box.top - note.offsetHeight));
    note.style.transform = `translateY(${Math.round(Math.min(Math.max(line.top - box.top + 3, low), high))}px)`;
  }

  function show(claim) {
    if (claim.classList.contains('on')) return;
    claims.forEach((c) => c.classList.toggle('on', c === claim));
    fill(paperOf(claim));
    place(claim);
  }

  function openPaper(id, move) {
    const paper = id && document.getElementById(id);
    if (!paper || !paper.matches('.paper')) return;
    paper.querySelector('details').open = true;
    if (move) paper.scrollIntoView();
  }

  let wait;
  for (const claim of claims) {
    claim.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse' || !wide.matches) return;
      clearTimeout(wait);
      wait = setTimeout(show, 70, claim);
    });
    claim.addEventListener('pointerleave', () => clearTimeout(wait));
    claim.addEventListener('focus', () => wide.matches && show(claim));
  }

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (link) openPaper(link.hash.slice(1), false);
  });
  if (self !== top) {
    const name = document.querySelector('.bar-name');
    name.className = 'moved';
    name.href = 'https://www.aroon.cc/';
    name.target = '_blank';
    name.innerHTML = '<span>Now at </span>www.aroon.cc';
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href]');
      if (link && (/^http/.test(link.getAttribute('href')) || link.pathname.endsWith('.pdf'))) link.target = '_blank';
    });
  }
  addEventListener('hashchange', () => openPaper(location.hash.slice(1), true));
  openPaper(location.hash.slice(1), true);

  const first = () => {
    if (!wide.matches) return claims.forEach((c) => c.classList.remove('on'));
    const current = document.querySelector('.claim.on');
    current ? place(current) : show(claims[0]);
  };
  requestAnimationFrame(() => requestAnimationFrame(first)); // after the first paint, so the marker is seen moving
  wide.addEventListener('change', first);
  document.fonts?.ready.then(first);
  addEventListener('resize', first);

  new IntersectionObserver(([h]) => {
    document.body.classList.toggle('scrolled', !h.isIntersecting);
  }, { rootMargin: '-60px 0px 0px' }).observe(document.querySelector('h1'));
}
