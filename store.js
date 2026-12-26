/* Posts, projects and "working on now" are kept in data.json, in this site's own GitHub repository.
   Everyone can read it. Saving needs the owner's GitHub key, which GitHub itself checks.
   The key is typed in by the owner and stays in the owner's browser. Never put it in these files. */
{
const OWNER = 'thetarunm', REPO = 'thetarunm.github.io', FILE = 'data.json';
const API = `https://api.github.com/repos/${OWNER}/${REPO}/contents/${FILE}`;
const meta = { fromCache: false }, subs = [];
let data = null, key = '', queue = Promise.resolve();
try { key = localStorage.getItem('owner-key') || ''; } catch {}

const fix = d => ({ now: d.now || null, posts: Array.isArray(d.posts) ? d.posts : [], projects: Array.isArray(d.projects) ? d.projects : [] });
const ping = () => subs.forEach(f => f());
const forget = () => { key = ''; try { localStorage.removeItem('owner-key'); } catch {} };

const ask = async (method, body) => {
  let r;
  try {
    r = await fetch(API + (method === 'GET' ? '?t=' + Date.now() : ''), { method, cache: 'no-store', body: body && JSON.stringify(body),
      headers: { Authorization: 'Bearer ' + key, Accept: 'application/vnd.github+json' } });
  } catch { throw { code: 'unavailable' }; }
  if (r.status === 401) forget();
  if (!r.ok) throw { code: [401, 403, 404].includes(r.status) ? 'invalid_argument' : r.status === 409 ? 'conflict' : 'unavailable' };
  return r.json();
};
const unpack = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g, '')), c => c.charCodeAt(0)));
const pack = s => { let o = ''; for (const b of new TextEncoder().encode(s)) o += String.fromCharCode(b); return btoa(o); };
const latest = async () => {
  const f = await ask('GET');
  if (!f.content) throw { code: 'quota_exceeded' };           /* too big to read back: never write over it */
  return { sha: f.sha, data: fix(JSON.parse(unpack(f.content))) };
};
/* one save at a time, always on top of the newest copy */
const save = change => queue = queue.catch(() => {}).then(async () => {
  if (!key) throw { code: 'invalid_argument' };
  for (let n = 0; ; n++) {
    const f = await latest(); change(f.data);
    try { await ask('PUT', { message: 'Update from the terminal', content: pack(JSON.stringify(f.data, null, 2) + '\n'), sha: f.sha }); }
    catch (e) { if (e.code === 'conflict' && n < 2) continue; throw e; }
    data = f.data; ping(); return;
  }
});

const body = o => { const { id, ...rest } = o; return rest; };
const doc = path => {
  const [col, id] = path.split('/');
  const put = v => save(d => {
    if (col === 'site') { d.now = v; return; }
    const i = d[col].findIndex(x => x.id === id);
    if (v && i >= 0) d[col][i] = { id, ...v }; else if (v) d[col].push({ id, ...v }); else if (i >= 0) d[col].splice(i, 1);
  });
  return { id, set: v => col === 'door' ? Promise.resolve() : put(v), delete: () => put(null),
    onSnapshot(f) { const g = () => f({ exists: !!data.now, data: () => data.now || undefined, metadata: meta }); subs.push(g); g(); } };
};
const collection = (col, by, dir) => ({
  doc: id => doc(col + '/' + (id || crypto.randomUUID())),
  orderBy: (b, d) => collection(col, b, d), limit: () => collection(col, by, dir),
  onSnapshot(f) {
    const g = () => { const docs = [...data[col]].sort((a, b) => ((a[by] || 0) - (b[by] || 0)) * (dir === 'desc' ? -1 : 1)).map(o => ({ id: o.id, exists: true, data: () => body(o) }));
      f({ docs, empty: !docs.length, metadata: meta }); };
    subs.push(g); g();
  } });

/* the second lock, asked for after the secret word */
const box = () => new Promise(done => {
  const d = document.createElement('dialog');
  d.innerHTML = `<form novalidate><h2>Owner key</h2><p class="t">Paste the GitHub key you made for this site. It goes only to GitHub, never to a visitor.</p><br>
    <label class="f">Key<input type="password" id="owner-key" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="github_pat_..."></label>
    <div class="try"><button type="submit">unlock</button><button type="button" id="ok-keep">unlock and remember</button><button type="button" id="ok-no">close</button></div></form>`;
  document.body.append(d);
  let out = null;
  const end = keep => { const v = d.querySelector('input').value.trim(); if (v) out = { v, keep }; d.close(); };
  d.querySelector('form').onsubmit = e => { e.preventDefault(); end(false); };
  d.querySelector('#ok-keep').onclick = () => end(true);
  d.querySelector('#ok-no').onclick = () => d.close();
  d.onclose = () => { d.remove(); done(out); };
  d.showModal();
});

const db = { doc, collection,
  note: 'Changes you save here reach everyone in about a minute.',
  /* true when GitHub accepts the key */
  async unlock() {
    let got = null;
    if (!key) { got = await box(); if (!got) return false; key = got.v; }
    try { data = (await latest()).data; ping(); } catch (e) { if (got) forget(); throw e; }
    if (got?.keep) try { localStorage.setItem('owner-key', key); } catch {}
    return true;
  } };

const ready = fetch(FILE, { cache: 'no-cache' }).then(r => { if (!r.ok) throw 0; return r.json(); }).then(d => { data = fix(d); return db; }).catch(() => null);
window.claude = { use: name => name === 'db' ? ready : Promise.resolve(null) };
}
