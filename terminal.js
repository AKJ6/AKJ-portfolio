/* =========================================================
   Portfolio shell: a simulated terminal.
   It has no access to any real filesystem or system; every
   "file" below is static portfolio content defined in this script.
   All output is built with DOM nodes + textContent (never innerHTML),
   so user input cannot inject markup.
   ========================================================= */
(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const loadedAt = Date.now();

  /* ---------------- Site chrome: nav, year ---------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const toggle = document.querySelector('.nav-toggle');
  const links = document.getElementById('nav-links');
  const closeMenu = () => { links.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); };
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  links.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && links.classList.contains('open')) { closeMenu(); toggle.focus(); }
  });

  // Highlight the nav link of the section in view.
  const navMap = new Map([...links.querySelectorAll('a[href^="#"]')].map(a => [a.getAttribute('href').slice(1), a]));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        navMap.forEach(a => { a.classList.remove('active'); a.removeAttribute('aria-current'); });
        const a = navMap.get(en.target.id);
        if (a) { a.classList.add('active'); a.setAttribute('aria-current', 'true'); }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['top', ...navMap.keys()].forEach(id => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* ---------------- Portfolio data ---------------- */
  const SITE = {
    name: 'Akhilesh Kumar Jha',
    role: 'Software Engineer',
    company: 'CellStrat',
    location: 'Bangalore, India',
    github: 'https://github.com/AKJ6',
    linkedin: 'https://www.linkedin.com/in/akhilesh-kumar-j-5a6515274/',
  };

  const PROJECTS = [
    { slug: 'cv-basketball-scoring', title: 'CV Basketball Scoring System', repo: 'https://github.com/AKJ6/CV-Basket-Ball-Scoring-System',
      desc: 'FastAPI + YOLO + DeepSORT: shot detection, team tracking, global player re-ID' },
    { slug: 'voice-ai', title: 'Voice AI: Speech-to-Text & Sound Events', repo: 'https://github.com/AKJ6/voice-ai',
      desc: 'FastAPI + faster-whisper/Deepgram/Cartesia, whistle detection, live WebSocket events' },
    { slug: 'ai-chess-simulator', title: 'AI vs AI Chess Simulator', repo: 'https://github.com/AKJ6/AI-Chess-Simulator',
      desc: 'two local GGUF LLMs play chess; every move validated by python-chess' },
    { slug: 'rlm', title: 'RLM: Local LLM Agent with Docker Sandbox', repo: 'https://github.com/AKJ6/RLM',
      desc: 'llama.cpp agent that runs generated Python inside Docker' },
    { slug: 'rainfall-prediction-ml', title: 'Rainfall Prediction (India)', repo: 'https://github.com/AKJ6/rainfall-prediction-ml',
      desc: 'pruned Random Forest, 17 features, test R² 0.63, model 6.3 GB → 36 MB' },
    { slug: 'capstone', title: 'Ingredient Detector (Capstone)', repo: 'https://github.com/AKJ6/Capstone',
      desc: 'YOLOv8s fine-tuned on 20 classes, exported to ONNX' },
    { slug: 'python-chat-room', title: 'Secure Python Chat Room', repo: 'https://github.com/AKJ6/Python_Chat_Room',
      desc: 'socket server with threading, queues and SSL' },
    { slug: 'go-todo', title: 'Go To-Do App', repo: 'https://github.com/AKJ6/Go_project',
      desc: 'role-based to-do web app with net/http and html/template' },
  ];

  // Text helpers: a "line" is an array of parts; a part is a string
  // or { t: text, c: cssClass } or { t: text, href: url }.
  const g = t => ({ t, c: 't-g' });
  const b = t => ({ t, c: 't-b' });
  const p = t => ({ t, c: 't-p' });
  const m = t => ({ t, c: 't-m' });
  const d = t => ({ t, c: 't-d' });
  const h = t => ({ t, c: 't-h' });
  const o = t => ({ t, c: 't-o' });
  const r = t => ({ t, c: 't-r' });
  const link = (t, href) => ({ t, href });

  const FILES = {
    'about.md': () => [
      [h('# about')],
      [m('Software Engineer at CellStrat, Bangalore. I work where backend')],
      [m('engineering meets applied AI: models behind clean APIs, reliable data,')],
      [m('validated outputs, and systems that run on real hardware.')],
      [''],
      [h('## principles')],
      [g('› '), 'Models suggest, code decides. Validate before changing state.'],
      [g('› '), 'Measure, then optimise (6.3 GB → 36 MB after profiling).'],
      [g('› '), 'Keep parts swappable: new models and rules go in through config.'],
      [g('› '), "Remove what doesn't earn its place."],
    ],
    'experience.md': () => [
      [h('# experience')],
      [g('Software Engineer'), ' @ ', b('CellStrat'), m(' · Bangalore · '), o('present')],
      [''],
      [p('## computer_vision / basketball_analytics')],
      [m('- Multi-camera tracking (4-camera rig): YOLO detection + ByteTrack')],
      [m('- Jersey-number identity anchoring, fused across all four cameras')],
      [m('- Ball-first possession state machine: who holds the ball, every frame')],
      [p('## voice_ai / transcription')],
      [m('- FastAPI STT service: faster-whisper, Deepgram, Cartesia behind one interface')],
      [m('- Separate whistle detector, since Whisper turns non-speech into made-up text')],
      [m('- Regex-configured game-event timeline + live WebSocket event stream')],
      [p('## backend / infrastructure')],
      [m('- Upload-based REST endpoints and WebSocket streaming for ML workloads')],
      [m('- Config-driven services; GPU model training scripts on AWS')],
    ],
    'skills.md': () => [
      [h('# skills')],
      [b('backend/        '), m('Python, Go, FastAPI, Django, REST APIs, WebSockets, PostgreSQL')],
      [b('systems/        '), m('C, C++, Linux, networking & sockets, threading, concurrency, SSL/TLS')],
      [b('ai_ml/          '), m('PyTorch, scikit-learn, YOLO, OpenCV, DeepSORT/ByteTrack,')],
      ['                ', m('Whisper, Transformers, llama.cpp (GGUF), ONNX')],
      [b('infrastructure/ '), m('Docker, AWS, Supabase, Git & GitHub')],
    ],
    'contact.md': () => [
      [h('# contact')],
      [g('linkedin  '), link('in/akhilesh-kumar-j', SITE.linkedin)],
      [g('github    '), link('github.com/AKJ6', SITE.github)],
      [g('resume    '), m('available on request via LinkedIn')],
    ],
  };
  const SECTIONS = ['about', 'experience', 'stack', 'projects', 'contact'];
  const DIRS = { '~': SECTIONS, 'projects': PROJECTS.map(x => x.slug) };

  /* ---------------- Terminal DOM ---------------- */
  const term = document.getElementById('terminal');
  const body = document.getElementById('termBody');
  const out = document.getElementById('termOut');
  const form = document.getElementById('termForm');
  const input = document.getElementById('termIn');
  const promptPath = document.querySelector('#termPrompt .p-path');
  if (!term || !out || !input) return;

  let cwd = '~';
  const history = [];
  let hIdx = 0;

  const scrollToEnd = () => { body.scrollTop = body.scrollHeight; };

  function renderPart(part) {
    if (typeof part === 'string') return document.createTextNode(part);
    if (part.href) {
      const a = document.createElement('a');
      a.href = part.href; a.target = '_blank'; a.rel = 'noopener';
      a.textContent = part.t;
      return a;
    }
    const s = document.createElement('span');
    s.className = part.c || '';
    s.textContent = part.t;
    return s;
  }
  function print(...parts) {
    const div = document.createElement('div');
    div.className = 'ln';
    parts.forEach(pt => div.appendChild(renderPart(pt)));
    out.appendChild(div);
    scrollToEnd();
  }
  const printLines = lines => lines.forEach(l => print(...l));
  const err = text => print(r(text));

  function echoCommand(text) {
    print({ t: 'akhilesh@dev', c: 'p-user' }, ':', { t: cwd, c: 'p-path' }, '$ ', text);
  }
  function setCwd(dir) {
    cwd = dir;
    promptPath.textContent = dir;
  }
  function goSection(id) {
    const el = document.getElementById(id);
    if (!el) return;
    print(d(`→ jumping to #${id}`));
    setTimeout(() => el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' }), 200);
  }
  function openUrl(url) {
    // window.open(..., 'noopener') always returns null, so open normally and
    // sever the opener reference manually; null then really means "blocked".
    const w = window.open(url, '_blank');
    if (w) w.opener = null;
    else print(m('popup blocked. Use the link above.'));
  }

  /* ---------------- Path handling (virtual, portfolio-only) ---------------- */
  function normalize(arg) {
    let a = (arg || '').trim();
    if (!a || a === '~' || a === '/' || a === '~/') return '~';
    a = a.replace(/^~\//, '').replace(/^\.\//, '').replace(/\/+$/, '');
    if (a === '..') return cwd === '~' ? '~' : '~';
    if (a === '.') return cwd;
    if (cwd === 'projects' && !a.includes('/') && DIRS.projects.includes(a)) return `projects/${a}`;
    return a;
  }

  /* ---------------- Commands ---------------- */
  const HELP = [
    ['help', 'show this help'],
    ['whoami', 'who I am'],
    ['about | experience | stack | projects | contact', 'jump to a section'],
    ['neofetch', 'system-style profile summary'],
    ['ls [-la] [dir]', 'list portfolio files'],
    ['cd <dir>', 'navigate, e.g. cd ./projects'],
    ['cat <file>', 'about.md, experience.md, skills.md, contact.md'],
    ['open <project>', 'open a project repo, e.g. open ai-chess-simulator'],
    ['github | linkedin | resume', 'links'],
    ['pwd | date | uptime | history | clear', 'shell basics'],
  ];

  const commands = {
    help() {
      print(h('portfolio shell: available commands'));
      HELP.forEach(([c, desc]) => {
        print(g(c.length < 44 ? c.padEnd(44, ' ') : c + '  '), m(desc));
      });
      print('');
      print(d('Simulated shell for this portfolio. No real filesystem or system access.'));
      print(d('Tab completes · ↑/↓ history · Ctrl+L clears · Ctrl+C cancels'));
    },

    whoami() {
      print(h(SITE.name));
      print(m(`${SITE.role} @ ${SITE.company} · ${SITE.location}`));
      print(m('backend engineering · applied AI · computer vision'));
    },

    about() { printLines(FILES['about.md']().slice(0, 4)); goSection('about'); },
    experience() { print(g('Software Engineer'), ' @ ', b('CellStrat'), m(' · present')); print(m("run 'cat experience.md' for details")); goSection('experience'); },
    stack() { printLines(FILES['skills.md']().slice(1)); goSection('stack'); },
    skills() { commands.stack(); },
    projects() { commands.ls('projects'); goSection('projects'); },
    contact() { printLines(FILES['contact.md']().slice(1)); goSection('contact'); },

    neofetch() {
      const art = [
        '   ▄▀▄ █▄▀   █  ',
        '   █▀█ █ █ ▄▄█  ',
        '                ',
      ];
      const info = [
        [g('akhilesh'), '@', g('dev')],
        [d('────────────────')],
        [g('name     '), SITE.name],
        [g('role     '), SITE.role],
        [g('company  '), SITE.company],
        [g('location '), SITE.location],
        [g('langs    '), 'Python, Go, C, C++'],
        [g('focus    '), 'backend · applied AI · computer vision'],
        [g('shell    '), 'portfolio-sh (simulated)'],
        [g('uptime   '), uptimeText()],
      ];
      info.forEach((line, i) => print(g(art[i] || '                '), ' ', ...line));
    },

    pwd() { print(cwd === '~' ? '/home/akhilesh' : `/home/akhilesh/${cwd}`); },

    ls(arg = '') {
      const tokens = arg.split(/\s+/).filter(Boolean);
      const long = tokens.some(t => /^-\w*l/.test(t));
      const target = tokens.find(t => !t.startsWith('-'));
      const dir = target ? normalize(target) : cwd;

      if (dir.startsWith('projects/')) {
        const pr = PROJECTS.find(x => `projects/${x.slug}` === dir);
        if (!pr) return err(`ls: cannot access '${target}': No such file or directory`);
        print(h(pr.title)); print(m(pr.desc));
        return print(m(pr.repo ? `run 'open ${pr.slug}' to view the repository` : 'private repository · built at CellStrat'));
      }
      if (dir === 'projects') {
        if (long) print(d(`total ${PROJECTS.length}`));
        PROJECTS.forEach(x => {
          const perm = x.repo ? 'drwxr-xr-x' : 'drwx------';
          if (long) print(d(perm + '  akhilesh  '), b(x.slug.padEnd(24, ' ')), m(x.desc));
          else print(b(x.slug + '/'));
        });
        return;
      }
      if (dir === '~') {
        const entries = [
          ...SECTIONS.map(s => ({ n: s + '/', dir: true })),
          ...Object.keys(FILES).map(f => ({ n: f, dir: false })),
        ];
        if (long) {
          print(d(`total ${entries.length}`));
          entries.forEach(e => print(d((e.dir ? 'drwxr-xr-x' : '-rw-r--r--') + '  akhilesh  '), e.dir ? b(e.n) : e.n));
        } else {
          print(...entries.flatMap(e => [e.dir ? b(e.n) : { t: e.n }, '  ']));
        }
        return;
      }
      if (SECTIONS.includes(dir)) return print(m(`${dir}/ is a page section. Try 'cd ${dir}' or 'cat ${dir === 'stack' ? 'skills' : dir}.md'`));
      err(`ls: cannot access '${target}': No such file or directory`);
    },

    cd(arg = '') {
      const dir = normalize(arg);
      if (dir === '~') { setCwd('~'); return goSection('top'); }
      if (dir.startsWith('projects/')) {
        return err(`cd: ${arg}: projects open on GitHub. Try 'open ${dir.slice(9)}'`);
      }
      if (SECTIONS.includes(dir)) { setCwd(dir); return goSection(dir); }
      if (FILES[dir]) return err(`cd: not a directory: ${arg}`);
      err(`cd: no such file or directory: ${arg}`);
    },

    cat(arg = '') {
      if (!arg) return err('cat: missing file operand. Try: cat about.md');
      const name = arg.replace(/^~\//, '').replace(/^\.\//, '');
      if (FILES[name]) return printLines(FILES[name]());
      if (SECTIONS.includes(name.replace(/\/$/, '')) || name === 'projects') return err(`cat: ${arg}: Is a directory`);
      err(`cat: ${arg}: No such file or directory`);
    },

    open(arg = '') {
      const q = arg.trim().replace(/^\.?\/?(projects\/)?/, '').replace(/\/$/, '');
      if (!q) return err('usage: open <project>   (run: ls projects)');
      const pr = PROJECTS.find(x => x.slug === q) || PROJECTS.find(x => x.slug.startsWith(q));
      if (!pr) return err(`open: no project named '${q}'. Run: ls projects`);
      if (!pr.repo) return print(o(`${pr.slug}: private repository (CellStrat work). Details: cat experience.md`));
      print(m('opening '), link(pr.repo, pr.repo));
      openUrl(pr.repo);
    },

    github() { print(m('opening '), link(SITE.github, SITE.github)); openUrl(SITE.github); },
    linkedin() { print(m('opening '), link(SITE.linkedin, SITE.linkedin)); openUrl(SITE.linkedin); },
    resume() {
      print(o('resume.pdf is not published on this site.'));
      print(m('Ask for it on LinkedIn: '), link('in/akhilesh-kumar-j', SITE.linkedin));
    },

    date() { print(new Date().toString()); },
    uptime() { print(`up ${uptimeText()}`, m(' (time since you opened this page)')); },
    history() { history.forEach((c, i) => print(d(String(i + 1).padStart(4, ' ') + '  '), c)); },
    clear() { out.replaceChildren(); },
    echo(arg = '') { print(arg); },
    sudo() { print(r('akhilesh is not in the sudoers file. This incident will be reported.')); },
    exit() { print(m('logout? This is a web page, so just close the tab. 🙂')); },
  };

  function uptimeText() {
    const s = Math.floor((Date.now() - loadedAt) / 1000);
    const mins = Math.floor(s / 60), secs = s % 60;
    return mins ? `${mins} min ${secs} s` : `${secs} s`;
  }

  // Suggest the closest command for typos.
  function closest(word) {
    const dist = (a, c) => {
      const dp = Array.from({ length: a.length + 1 }, (_, i) => [i]);
      for (let j = 1; j <= c.length; j++) dp[0][j] = j;
      for (let i = 1; i <= a.length; i++) for (let j = 1; j <= c.length; j++)
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === c[j - 1] ? 0 : 1));
      return dp[a.length][c.length];
    };
    let best = null, bestD = 3;
    Object.keys(commands).forEach(c => { const v = dist(word, c); if (v < bestD) { bestD = v; best = c; } });
    return best;
  }

  function run(raw) {
    const line = raw.replace(/\s+$/, '');
    echoCommand(line);
    const trimmed = line.trim();
    if (!trimmed) return;
    if (history[history.length - 1] !== trimmed) history.push(trimmed);
    hIdx = history.length;

    const [cmdRaw, ...rest] = trimmed.split(/\s+/);
    const cmd = cmdRaw.toLowerCase();
    const arg = rest.join(' ');
    const fn = Object.prototype.hasOwnProperty.call(commands, cmd) ? commands[cmd] : null;
    if (fn) return fn(arg);

    // Allow "./about" or "about/" as shorthand for cd.
    if (/^\.?\/?\w+\/?$/.test(cmdRaw) && SECTIONS.includes(cmdRaw.replace(/^\.?\//, '').replace(/\/$/, ''))) return commands.cd(cmdRaw);

    const hint = closest(cmd);
    err(`portfolio-sh: command not found: ${cmdRaw}`);
    print(m(hint ? `did you mean '${hint}'? ` : ''), m("type 'help' for available commands"));
  }

  /* ---------------- Tab completion ---------------- */
  function completions(value) {
    const parts = value.split(/\s+/);
    if (parts.length <= 1) return { prefix: '', options: Object.keys(commands).filter(c => c.startsWith(parts[0])) };
    const cmd = parts[0].toLowerCase();
    const cur = parts[parts.length - 1];
    const prefix = parts.slice(0, -1).join(' ') + ' ';
    const lead = cur.match(/^(\.\/|~\/)?/)[0];
    const bare = cur.slice(lead.length);
    let pool = [];
    if (cmd === 'cd') pool = cwd === '~' ? SECTIONS.map(s => s + '/') : ['..', ...SECTIONS.map(s => s + '/')];
    else if (cmd === 'cat') pool = Object.keys(FILES);
    else if (cmd === 'open') pool = PROJECTS.map(x => x.slug);
    else if (cmd === 'ls') pool = ['-la', 'projects/', ...SECTIONS.map(s => s + '/')];
    return { prefix: prefix + lead, options: pool.filter(x => x.startsWith(bare)) };
  }
  function commonPrefix(arr) {
    return arr.reduce((acc, s) => { let i = 0; while (i < acc.length && acc[i] === s[i]) i++; return acc.slice(0, i); });
  }
  function complete() {
    const { prefix, options } = completions(input.value);
    if (!options.length) return;
    if (options.length === 1) {
      const v = options[0];
      input.value = prefix + v + (v.endsWith('/') ? '' : ' ');
      return;
    }
    const common = commonPrefix(options);
    const current = input.value.slice(prefix.length);
    if (common.length > current.length) { input.value = prefix + common; return; }
    echoCommand(input.value);
    print(...options.flatMap(x => [b(x), '  ']));
  }

  /* ---------------- Input handling ---------------- */
  form.addEventListener('submit', e => {
    e.preventDefault();
    const v = input.value;
    input.value = '';
    run(v);
  });

  input.addEventListener('keydown', e => {
    if (e.key === 'Tab' && input.value.trim()) { e.preventDefault(); complete(); }
    else if (e.key === 'ArrowUp') {
      if (hIdx > 0) { hIdx--; input.value = history[hIdx]; }
      e.preventDefault();
      requestAnimationFrame(() => input.setSelectionRange(input.value.length, input.value.length));
    } else if (e.key === 'ArrowDown') {
      hIdx = Math.min(hIdx + 1, history.length);
      input.value = history[hIdx] || '';
      e.preventDefault();
    } else if (e.ctrlKey && (e.key === 'l' || e.key === 'L')) {
      e.preventDefault(); commands.clear();
    } else if (e.ctrlKey && (e.key === 'c' || e.key === 'C') && !window.getSelection().toString()) {
      e.preventDefault(); echoCommand(input.value + '^C'); input.value = ''; hIdx = history.length;
    }
  });

  // Click anywhere in the terminal focuses the prompt (unless selecting text or clicking a link).
  body.addEventListener('click', e => {
    if (e.target.closest('a') || window.getSelection().toString()) return;
    input.focus({ preventScroll: true });
  });

  /* ---------------- Boot sequence ---------------- */
  const BOOT = [
    [d('portfolio-sh 2.0 · simulated shell · no real system access')],
    [g('[  OK  ] '), 'mounted ', b('~/portfolio')],
    [g('[  OK  ] '), 'loaded modules: ', p('fastapi'), ', ', p('pytorch'), ', ', p('opencv'), ', ', p('whisper')],
    [g('[  OK  ] '), 'identity: ', h(SITE.name), m(` @ ${SITE.company}`)],
    [g('[  OK  ] '), 'focus: backend · applied_ai · computer_vision'],
    [''],
    [m('Type '), g('help'), m(' to list commands. Try '), g('cat about.md')],
  ];

  let booted = false;
  const timers = [];
  function finishBoot() {
    if (booted) return;
    booted = true;
    timers.forEach(clearTimeout);
    out.replaceChildren();
    printLines(BOOT);
    form.hidden = false;
  }
  form.hidden = true;
  if (reduceMotion) finishBoot();
  else {
    BOOT.forEach((line, i) => timers.push(setTimeout(() => {
      if (booted) return;
      print(...line);
      if (i === BOOT.length - 1) { booted = true; form.hidden = false; }
    }, 160 * (i + 1))));
    // Any interaction with the terminal skips the animation.
    ['pointerdown', 'keydown'].forEach(evt => term.addEventListener(evt, finishBoot, { once: true }));
  }
})();
