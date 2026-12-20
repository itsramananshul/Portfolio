// Skills console, scoped to the main page. Project links come from the case-study data.
(() => {
// Six groups. `in` lists the projects that actually use a skill; ids open the case study.
const ELSEWHERE = { SolFlow:'#experience', Relix:'#experience' };
const STACK = [
  { group:'Programming languages', items:[
    { name:'Python', slug:'python', c:'#3776AB', in:['flick','aria','speechlens'] },
    { name:'Rust', slug:'rust', c:'#FFFFFF', in:['flick','SolFlow','Relix','unispec'] },
    { name:'C', slug:'c', c:'#A8B9CC' },
    { name:'C++', slug:'cplusplus', c:'#4F8DD4', in:['esprouter','tutor'] },
    { name:'Java', slug:'openjdk', c:'#F89820' },
    { name:'TypeScript', slug:'typescript', c:'#3178C6', in:['roo','aria','chalk','batch'] },
    { name:'JavaScript', slug:'javascript', c:'#F7DF1E', in:['gradintel','auriva','reachout'] },
    { name:'Swift', slug:'swift', c:'#F05138', in:['flick','batch','gaslight'] },
    { name:'Kotlin', slug:'kotlin', c:'#A88BFF', in:['flick','batch'] },
    { name:'SQL', mark:'SQL', c:'#4FA8D4', in:['credix'] },
    { name:'Bash', slug:'gnubash', c:'#4EAA25' }
  ]},
  { group:'Product development', items:[
    { name:'React', slug:'react', c:'#61DAFB', in:['roo','chalk','voxvitals','credix'] },
    { name:'Next.js', slug:'nextdotjs', c:'#FFFFFF', in:['chalk','gaslight','voxvitals','credix'] },
    { name:'Vue.js', slug:'vuedotjs', c:'#4FC08D' },
    { name:'Node.js', slug:'nodedotjs', c:'#5FA04E', in:['aria','allcode','phone'] },
    { name:'FastAPI', slug:'fastapi', c:'#05C3A8', in:['emo'] },
    { name:'Axum', mark:'Ax', c:'#E8A87C' },
    { name:'Electron', slug:'electron', c:'#9FEAF9', in:['ariaos'] },
    { name:'SwiftUI', slug:'swift', c:'#2EA7E0', in:['gaslight'] },
    { name:'Jetpack Compose', slug:'jetpackcompose', c:'#4285F4' },
    { name:'Bun', slug:'bun', c:'#FBF0DF', in:['roo'] }
  ]},
  { group:'AI engineering', items:[
    { name:'AI Agents', mark:'Ag', c:'#FF9152', in:['flick','roo','aria','Relix'] },
    { name:'LLM Orchestration', mark:'Lo', c:'#FF9152', in:['aria'] },
    { name:'RAG', mark:'RAG', c:'#FF9152', in:['aria'] },
    { name:'MCP', slug:'modelcontextprotocol', c:'#FFFFFF', in:['aria','roo','flick','allcode'] },
    { name:'PyTorch', slug:'pytorch', c:'#EE4C2C', in:['speechlens'] },
    { name:'Qdrant', slug:'qdrant', c:'#DC244C', in:['aria'] },
    { name:'Local Inference', slug:'ollama', c:'#FFFFFF', in:['roo','speechlens','phone'] },
    { name:'Context Management', mark:'Cx', c:'#FF9152', in:['roo','allcode'] },
    { name:'Semantic Retrieval', mark:'Sr', c:'#FF9152', in:['aria'] },
    { name:'Multimodal AI', mark:'Mm', c:'#FF9152', in:['flick','roo'] }
  ]},
  { group:'Systems and infrastructure', items:[
    { name:'Linux', slug:'linux', c:'#FCC624', in:['cloud'] },
    { name:'Docker', slug:'docker', c:'#2496ED', in:['aria','cloud','keyhole'] },
    { name:'Git', slug:'git', c:'#F05032' },
    { name:'CI/CD', slug:'githubactions', c:'#2088FF', in:['ariaos','credix'] },
    { name:'PostgreSQL', slug:'postgresql', c:'#6E8BF0', in:['aria','batch','cloud'] },
    { name:'MySQL', slug:'mysql', c:'#4FA8D4' },
    { name:'Firebase', slug:'firebase', c:'#FFCA28' },
    { name:'Supabase', slug:'supabase', c:'#3ECF8E', in:['chalk','voxvitals','gradintel'] },
    { name:'WebAssembly', slug:'webassembly', c:'#8F7DFF', in:['SolFlow'] },
    { name:'WebSockets', mark:'Ws', c:'#05C3A8', in:['flick'] },
    { name:'libp2p', mark:'p2p', c:'#05C3A8' },
    { name:'Coolify', slug:'coolify', c:'#9A6BFF', in:['cloud'] }
  ]},
  { group:'Security and identity', items:[
    { name:'OAuth 2.0', mark:'2.0', c:'#F78C40', in:['atlas','reachout'] },
    { name:'OIDC', slug:'openid', c:'#F78C40', in:['atlas'] },
    { name:'SAML', mark:'SA', c:'#F78C40', in:['atlas'] },
    { name:'RBAC', mark:'Rb', c:'#F78C40', in:['atlas'] },
    { name:'TLS', slug:'letsencrypt', c:'#6E9BE0', in:['flick'] },
    { name:'Authentication', mark:'Au', c:'#F78C40', in:['atlas','batch'] },
    { name:'Execution Isolation', mark:'Ei', c:'#F78C40', in:['Relix','aria'] }
  ]},
  { group:'Embedded systems', items:[
    { name:'ESP32', slug:'espressif', c:'#E7352C', in:['aria'] },
    { name:'ESP8266', slug:'espressif', c:'#E7352C', in:['esprouter','wifi'] },
    { name:'ESP-IDF', slug:'espressif', c:'#E7352C', in:['aria'] },
    { name:'Bluetooth LE', slug:'bluetooth', c:'#4F8DFF', in:['emo'] },
    { name:'Hardware Integration', mark:'Hw', c:'#9DB7C9', in:['emo','ev3','aria','med'] }
  ]}
];

(function renderStack() {
  const root = document.getElementById('stackGrid');
  if (!root) return;
  const make = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  };
  let open = null;
  const close = () => {
    if (!open) return;
    open.tile.setAttribute('aria-expanded', 'false');
    open.panel.hidden = true;
    open = null;
  };
  STACK.forEach((set, g) => {
    const group = make('div', 'stack-group');
    const grid = make('div', 'stack-grid');
    const panel = make('div', 'stack-used');
    panel.id = `stackUsed${g}`;
    panel.hidden = true;
    group.append(make('h3', 'stack-group-h', set.group), grid, panel);
    set.items.forEach(s => {
      const tile = make(s.in ? 'button' : 'div', 'ic-tile');
      tile.style.setProperty('--c', s.c);
      const icon = make('i', s.slug ? 'icon' : 'icon-mark', s.slug ? '' : s.mark);
      icon.setAttribute('aria-hidden', 'true');
      if (s.slug) icon.style.setProperty('--icon-url', `url('https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/${s.slug}.svg')`);
      tile.append(icon, make('span', '', s.name));
      if (s.in) {
        tile.type = 'button';
        tile.setAttribute('aria-expanded', 'false');
        tile.setAttribute('aria-controls', panel.id);
        tile.addEventListener('click', () => {
          const same = open && open.tile === tile;
          close();
          if (same) return;
          panel.replaceChildren(make('span', 'stack-used-h', `${s.name}, used in`), ...s.in.map(id => {
            if (ELSEWHERE[id]) {
              const a = make('a', '', `${id} (Experience)`);
              a.href = location.pathname + location.search + ELSEWHERE[id];
              return a;
            }
            const b = make('button', '', PROJECTS[id].title.split(':')[0]);
            b.type = 'button';
            b.dataset.id = id;
            return b;
          }));
          panel.hidden = false;
          tile.setAttribute('aria-expanded', 'true');
          open = { tile, panel };
        });
      }
      grid.append(tile);
    });
    root.append(group);
  });
  // 3D mouse-tilt only on devices with a fine pointer (skip touch)
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    root.querySelectorAll('.ic-tile').forEach(tile => {
      tile.addEventListener('mousemove', e => {
        const r = tile.getBoundingClientRect();
        tile.style.setProperty('--rx', (-((e.clientY - r.top) / r.height - 0.5) * 22) + 'deg');
        tile.style.setProperty('--ry', (((e.clientX - r.left) / r.width - 0.5) * 22) + 'deg');
      });
      tile.addEventListener('mouseleave', () => {
        tile.style.setProperty('--rx', '0deg');
        tile.style.setProperty('--ry', '0deg');
      });
    });
  }
})();
})();
