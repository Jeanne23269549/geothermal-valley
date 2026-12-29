{
const G = window.GeothermalValley, h = React.createElement;
const players = G.season.players;
const hot = window.claude && window.claude.hot;

/* ---------- 電腦版 / 手機版 ---------- */
const stage = document.getElementById('stage'), site = document.getElementById('site');
const buttons = [...document.querySelectorAll('.view-bar > button')];
let picked = null;
try { picked = localStorage.getItem('gv-view'); } catch (e) {}
function layout() {
  const w = document.documentElement.clientWidth, wide = w > 720;
  const view = picked === 'pc' || picked === 'mobile' ? picked : wide ? 'pc' : 'mobile';
  buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === view)));
  stage.classList.toggle('framed', view === 'mobile' && wide);
  // 手機上選電腦版：按 1200px 排版，再縮到螢幕寬
  const shrink = view === 'pc' && !wide;
  site.style.width = shrink ? '1200px' : '';
  site.style.zoom = shrink ? String(w / 1200) : '';
}
buttons.forEach(b => b.addEventListener('click', () => {
  picked = b.dataset.view;
  try { localStorage.setItem('gv-view', picked); } catch (e) {}
  layout();
}));
addEventListener('resize', layout);
layout();

/* ---------- 網址裡的頁面 ---------- */
const PAGES = ['home', 'stats', 'players', 'schedule', 'record'];
const slug = (q, i) => 'player-' + (q.no != null ? q.no : 'n' + i);
function readRoute() {
  const key = location.hash.slice(1);
  if (PAGES.includes(key)) return { page: key };
  const i = players.findIndex((q, n) => slug(q, n) === key);
  return i < 0 ? { page: 'home' } : { page: 'player', id: players[i].id };
}
function writeRoute(r) {
  const i = players.findIndex(q => q.id === r.id);
  const key = r.page === 'player' && i >= 0 ? slug(players[i], i) : r.page;
  if (location.hash.slice(1) !== key) location.hash = key;
}

/* ---------- 登錄的成績（資料庫） ---------- */
const count = v => Number.isInteger(v) && v >= 0 && v < 100 ? v : 0;
function clean(doc) {           // 資料由多人填寫，先檢查再使用
  const v = doc.data();
  if (!v || !players.some(q => q.id === v.playerId) || !Array.isArray(v.pa)) return null;
  const pa = v.pa.filter(c => G.resultCodes.includes(c)).slice(0, 20);
  if (!pa.length || !/^\d{4}-\d\d-\d\d$/.test(v.date)) return null;
  return { key: doc.id, season: /^20\d\d$/.test(v.season) ? v.season : G.season.year, playerId: v.playerId, date: v.date, opp: String(v.opp || '').slice(0, 40), pa, r: count(v.r), rbi: count(v.rbi), sb: count(v.sb) };
}
const explain = (e, what) => new Error(/permission|denied|forbidden|rule/i.test(String(e && (e.code || '') + e.message))
  ? '沒有' + what + '。你目前只能查看，請球隊管理員給你編輯權限。' : '沒有' + what + '。請檢查網路後再試一次。');

function App({ start }) {
  const [entries, setEntries] = React.useState([]);
  const [state, setState] = React.useState('loading');
  const [route, setRoute] = React.useState(readRoute);
  const [added, setAdded] = React.useState([]);
  const [picked, setPicked] = React.useState(() => { try { return localStorage.getItem('gv-season'); } catch (e) { return null; } });
  const [draft, setDraft] = React.useState(start.draft || null);
  const db = React.useRef(null);
  const live = React.useRef(start.draft || null);

  React.useEffect(() => {
    const on = () => setRoute(old => ({ id: old.id, ...readRoute() }));
    addEventListener('hashchange', on);
    if (hot && hot.snapshot) hot.snapshot(() => ({ draft: live.current }));
    return () => removeEventListener('hashchange', on);
  }, []);

  React.useEffect(() => {
    let stop, stopSeasons, dead = false;
    const timer = setTimeout(() => setState(s => s === 'loading' ? 'off' : s), 10000);
    (async () => {
      try {
        const ns = window.claude && window.claude.use ? await window.claude.use('db') : null;
        if (dead) return;
        if (!ns) { clearTimeout(timer); setState('off'); return; }
        db.current = ns;
        stopSeasons = ns.collection('seasons').onSnapshot(snap => setAdded(snap.docs.map(d => d.id).filter(y => /^20\d\d$/.test(y))), () => {});
        stop = ns.collection('games').onSnapshot(snap => {
          clearTimeout(timer);
          setEntries(snap.docs.map(clean).filter(Boolean));
          setState('ready');
        }, () => { clearTimeout(timer); setState('off'); });
      } catch (e) { clearTimeout(timer); setState('off'); }
    })();
    return () => { dead = true; clearTimeout(timer); if (stop) stop(); if (stopSeasons) stopSeasons(); };
  }, []);

  /* 2026 的成績隨網頁附帶；其他賽季存在資料庫，沿用同一份球員名單 */
  const base = G.season.year;
  const years = [...new Set([base, ...added, ...entries.map(e => e.season)])].sort().reverse();
  const hasGames = y => y === base || entries.some(e => e.season === y);
  const year = years.includes(picked) ? picked : years.find(hasGames);
  const season = React.useMemo(() => year === base ? G.season : {
    year, players: players.map(q => ({ ...q, log: [], pitching: [] })), matches: [], next: []
  }, [year]);
  function pick(y) {
    setPicked(y); live.current = null; setDraft(null);
    try { localStorage.setItem('gv-season', y); } catch (e) {}
  }
  async function addSeason(y) {
    if (!db.current) throw new Error('沒有儲存。登入 Claude 後開啟這個網頁才能新增賽季。');
    try { await db.current.doc('seasons/' + y).set({ year: y }); } catch (e) { throw explain(e, '儲存'); }
    setAdded(a => a.includes(y) ? a : [...a, y]); pick(y);
  }
  async function removeSeason(y) {
    try { await db.current.doc('seasons/' + y).delete(); } catch (e) { throw explain(e, '刪除'); }
    setAdded(a => a.filter(x => x !== y)); pick(base);
  }

  async function save(playerId, game) {
    if (!db.current) throw new Error('沒有儲存。登入 Claude 後開啟這個網頁才能登錄。');
    try {
      const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      await db.current.doc('games/' + id).set({ season: year, playerId, ...game });
    } catch (e) { throw explain(e, '儲存'); }
    live.current = null; setDraft(null);
  }
  async function remove(game) {
    try { await db.current.doc('games/' + game.key).delete(); } catch (e) { throw explain(e, '刪除'); }
  }
  const open = state === 'ready';   // 沒登入的訪客讀不到資料庫，只能觀看
  const note = open ? '登錄的成績會儲存，登入後能開啟這個網頁的隊友都看得到。' : window.claude ? '球隊成員登入 Claude 後可以登錄成績。' : '成績來源：三聯盟合併成績、社子島盃賽和個人投球紀錄。';
  const bar = ReactDOM.createPortal(h(G.SeasonPicker, {
    seasons: years.map(y => ({ year: y, removable: !hasGames(y) })), value: year,
    onChange: pick, onCreate: open ? addSeason : null, onRemove: open ? removeSeason : null
  }), document.getElementById('season-slot'));
  return h(React.Fragment, null, bar, h(G.Website, {
    key: year, season,
    logo: 'crest.png', heroStill: 'crest-still.webp', heroMoving: 'crest-moving.webp', entries: entries.filter(e => e.season === year), note, route, draft,
    onRoute: r => { setDraft(null); setRoute(r); writeRoute(r); },
    onDraft: f => { live.current = f.pa.length || f.opp ? { ...f, err: '' } : null; },
    readOnly: !open, onSave: save, onRemove: open ? remove : null
  }));
}
const boot = d => ReactDOM.createRoot(site).render(h(App, { start: d || {} }));
if (hot && hot.ready) hot.ready(boot); else boot(hot && hot.data);
}
