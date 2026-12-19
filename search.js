(function () {
  const $ = id => document.getElementById(id);
  const q = $('q'), cat = $('category'), gt = $('game_type'), pl = $('players');
  const pub = $('publisher'), des = $('designer'), reset = $('reset');
  const results = $('results'), count = $('count');
  let posts = [];

  const list = v => [].concat(v || []);
  const uniq = arr => [...new Set(arr.filter(Boolean))].sort();
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function fill(select, values) {
    values.forEach(v => {
      const o = document.createElement('option');
      o.value = v; o.textContent = v;
      select.appendChild(o);
    });
  }

  function applyUrlParams() {
    const p = new URLSearchParams(location.search);
    if (p.get('q')) q.value = p.get('q');
    if (p.get('category')) cat.value = p.get('category');
    if (p.get('game_type')) gt.value = p.get('game_type');
  }

  function matches(post) {
    const term = q.value.trim().toLowerCase();
    if (term) {
      const hay = [post.title, post.author, post.category, ...list(post.game_type),
                   post.publisher, post.designer, post.text].join(' ').toLowerCase();
      if (!hay.includes(term)) return false;
    }
    if (cat.value && post.category !== cat.value) return false;
    if (gt.value && !list(post.game_type).includes(gt.value)) return false;
    if (pl.value) {
      const n = parseInt(pl.value, 10);
      const min = post.players_min || 0;
      const max = post.players_max || min;
      const ok = pl.value.endsWith('+') ? max >= n : (min <= n && n <= max);
      if (!ok) return false;
    }
    if (pub.value && post.publisher !== pub.value) return false;
    if (des.value && post.designer !== des.value) return false;
    return true;
  }

  function render() {
    const shown = posts.filter(matches);
    count.textContent = shown.length + (shown.length === 1 ? ' post' : ' posts');
    results.innerHTML = shown.map(p => {
      const players = p.players_min
        ? ' · ' + p.players_min + (p.players_max && p.players_max !== p.players_min ? '–' + p.players_max : '') + ' players'
        : '';
      return `<li class="result">
        <a href="${esc(p.url)}">${esc(p.title)}</a>
        <p class="meta">${esc(p.category || '')} · ${esc(p.date)}${p.author ? ' · ' + esc(p.author) : ''}</p>
        <p class="meta">${list(p.game_type).map(esc).join(', ')}${players}</p>
      </li>`;
    }).join('') || '<li class="result">No posts match these filters.</li>';
  }

  fetch(window.SEARCH_URL)
    .then(r => r.json())
    .then(data => {
      posts = data;
      fill(pub, uniq(posts.map(p => p.publisher)));
      fill(des, uniq(posts.map(p => p.designer)));
      applyUrlParams();
      q.addEventListener('input', render);
      [cat, gt, pl, pub, des].forEach(el => el.addEventListener('change', render));
      reset.addEventListener('click', () => {
        q.value = '';
        [cat, gt, pl, pub, des].forEach(el => el.value = '');
        render();
      });
      render();
    })
    .catch(() => { count.textContent = 'Search could not load.'; });
})();
