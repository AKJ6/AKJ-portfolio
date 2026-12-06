(() => {
  const out = document.getElementById('termOut');
  const body = document.getElementById('termBody');
  const form = document.getElementById('termForm');
  const input = document.getElementById('termIn');
  const LINKEDIN = 'https://www.linkedin.com/in/akhilesh-kumar-j-5a6515274/';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const history = [];
  let hIdx = 0;

  document.getElementById('year').textContent = new Date().getFullYear();

  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const print = (html, cls = '') => {
    const d = document.createElement('div');
    d.className = 'ln ' + cls;
    d.innerHTML = html;
    out.appendChild(d);
    body.scrollTop = body.scrollHeight;
  };
  const go = id => {
    print(`<span class="muted">→ navigating to #${id}</span>`);
    setTimeout(() => document.getElementById(id).scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }), 250);
  };

  const projects = {
    'cv-basketball-scoring': 'https://github.com/AKJ6/CV-Basket-Ball-Scoring-System',
    'ai-chess-simulator': 'https://github.com/AKJ6/AI-Chess-Simulator',
    'rainfall-prediction-ml': 'https://github.com/AKJ6/rainfall-prediction-ml',
    'python-chat-room': 'https://github.com/AKJ6/Python_Chat_Room',
    'university-management': 'https://github.com/AKJ6/University_management_using_stack',
    'godot-gun-mechanics': 'https://github.com/AKJ6/Godot_game_gun_mechanics',
  };

  const commands = {
    help: () => {
      print('available commands:');
      [
        ['whoami', 'who am I'],
        ['about', 'jump to the about section'],
        ['stack', 'jump to my tech stack'],
        ['projects', 'jump to my projects'],
        ['ls', 'list projects'],
        ['open &lt;project&gt;', 'open a project repository'],
        ['contact', 'get in touch'],
        ['clear', 'clear the terminal'],
      ].forEach(([c, d]) => print(`  <span class="k">${c.padEnd(16, ' ')}</span><span class="muted">${d}</span>`));
    },
    whoami: () => {
      print('Akhilesh Kumar Jha');
      print('<span class="muted">Backend &amp; AI/ML Engineer · Cellstrat · Bangalore</span>');
    },
    about: () => go('about'),
    stack: () => go('stack'),
    skills: () => go('stack'),
    projects: () => go('projects'),
    contact: () => {
      print(`linkedin → <a href="${LINKEDIN}" target="_blank" rel="noopener">akhilesh-kumar-j</a>`);
      go('contact');
    },
    ls: () => Object.keys(projects).forEach(p => print(`<span class="k">${p}/</span>`)),
    open: arg => {
      const key = Object.keys(projects).find(k => arg && k.startsWith(arg));
      if (!key) return print(`usage: open &lt;project&gt;  (run <span class="k">ls</span> to list)`, 'muted');
      print(`opening ${key}...`);
      window.open(projects[key], '_blank', 'noopener');
    },
    clear: () => { out.innerHTML = ''; },
    sudo: () => print('nice try. this incident will be reported. 🙂', 'err'),
  };
  commands.cd = arg => {
    const t = (arg || '').replace(/^\.?\/?/, '').replace(/\/$/, '');
    if (['about', 'stack', 'projects', 'contact'].includes(t)) return go(t);
    if (!t || t === '~') return go('top');
    print(`cd: no such directory: ${esc(arg)}`, 'err');
  };

  const run = raw => {
    const line = raw.trim();
    print(`<span class="k">akhilesh@dev:~$</span> ${esc(line)}`, 'cmd-echo');
    if (!line) return;
    history.push(line); hIdx = history.length;
    const [cmd, ...rest] = line.split(/\s+/);
    const fn = commands[cmd.toLowerCase()];
    fn ? fn(rest.join(' ')) : print(`command not found: ${esc(cmd)} — type <span class="k">help</span>`, 'err');
  };

  form.addEventListener('submit', e => { e.preventDefault(); run(input.value); input.value = ''; });
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowUp' && hIdx > 0) { input.value = history[--hIdx]; e.preventDefault(); }
    else if (e.key === 'ArrowDown') { hIdx = Math.min(hIdx + 1, history.length); input.value = history[hIdx] || ''; e.preventDefault(); }
    else if (e.key === 'Tab') {
      e.preventDefault();
      const m = Object.keys(commands).filter(c => c.startsWith(input.value));
      if (m.length === 1) input.value = m[0] + ' ';
    }
  });
  body.addEventListener('click', () => { if (!window.getSelection().toString()) input.focus({ preventScroll: true }); });

  // Boot sequence
  const boot = [
    ['<span class="k">&gt;</span> system.boot()', 0],
    ['<span class="k">&gt;</span> loading modules: [fastapi, pytorch, opencv, llama.cpp]', 1],
    ['  [<span class="bar-fill">████████████████████</span>] 100%', 2],
    ['<span class="k">&gt;</span> identity: backend &amp; ai/ml engineer @ cellstrat', 3],
    ['<span class="k">&gt;</span> focus: [apis, computer_vision, llms, ml_pipelines]', 4],
    ['<span class="k">&gt;</span> location: bangalore, india', 5],
    ['<span class="muted">type <span class="k">help</span> to see available commands.</span>', 6],
  ];
  form.style.visibility = 'hidden';
  boot.forEach(([html], i) => setTimeout(() => {
    print(html);
    if (i === boot.length - 1) form.style.visibility = 'visible';
  }, reduce ? 0 : 280 * (i + 1)));
})();
