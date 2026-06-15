/* ---- CURSOR ---- */
const cursor = document.getElementById('cursor'), ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; cursor.style.left = mx + 'px'; cursor.style.top = my + 'px'; });
(function animRing() { rx += (mx - rx) * .12; ry += (my - ry) * .12; ring.style.left = rx + 'px'; ring.style.top = ry + 'px'; requestAnimationFrame(animRing); })();
document.querySelectorAll('a,button,.key,.project-card,.stat-card,.social-link,.blog-card,.showroom-info-card').forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
});

/* ---- STARFIELD ---- */
(function () {
  const c = document.getElementById('stars-canvas'), ctx = c.getContext('2d'); let W, H, stars = [];
  function resize() { W = c.width = innerWidth; H = c.height = innerHeight; }
  window.addEventListener('resize', () => { resize(); init(); }); resize();
  function init() { stars = Array.from({ length: 220 }, () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.2 + .2, a: Math.random(), da: (Math.random() - .5) * .003, vx: (Math.random() - .5) * .12, vy: (Math.random() - .5) * .06 })); }
  init();
  (function draw() { ctx.clearRect(0, 0, W, H); stars.forEach(s => { s.a += s.da; if (s.a < 0 || s.a > 1) s.da *= -1; s.x += s.vx; s.y += s.vy; if (s.x < 0) s.x = W; if (s.x > W) s.x = 0; if (s.y < 0) s.y = H; if (s.y > H) s.y = 0; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fillStyle = `rgba(148,163,184,${s.a * .7})`; ctx.fill(); }); requestAnimationFrame(draw); })();
})();

/* ---- SCROLL REVEAL ---- */
const io = new IntersectionObserver(entries => { entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('revealed'); io.unobserve(e.target); } }); }, { threshold: .1 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ---- CODE EDITOR ---- */
const scenes = [
  { lang: 'HTML', flashClass: 'flash-html', code: ['<!DOCTYPE html>', '<html lang="pt-br">', '  <head>', '    <title>Emily Xavier</title>', '  </head>', '  <body>', '    <h1>Olá, mundo!</h1>', '  </body>', '</html>'] },
  { lang: 'JavaScript', flashClass: 'flash-js', code: ["const emily = {", " nome: 'Emily Xavier',", " role: 'Front-end Dev',", " skills: ['HTML','CSS','JS']", "};", "", "function build() {", " return 'Interfaces lindas';", "}"] },
  { lang: 'Python', flashClass: 'flash-py', code: ["class Emily:", " nome = 'Emily Xavier'", "", " def skills(self):", "  return ['Python','Java']", "", " def build(self):", "  print('Construindo...')"] },
  { lang: 'Java', flashClass: 'flash-java', code: ["public class Emily {", " String nome = 'Emily Xavier';", "", " public void skills() {", "  System.out.println(", "   'Java, SQL, PHP');", " }", "}"] }
];
let scene = 0, line = 0, char = 0, deleting = false;
const codeBodyEl = document.getElementById('codeBody'), codeLinesEl = document.getElementById('codeLines'), codeLangEl = document.getElementById('codeLang');
function highlight(t) { return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/('.*?'|".*?")/g, '<span class="syn-str">$1</span>').replace(/\b(const|let|var|function|return|class|def|interface|type|import|export|from|new|this|self|print|public|void|String)\b/g, '<span class="syn-kw">$1</span>').replace(/(&lt;\/?[a-zA-Z!][a-zA-Z0-9]*&gt;)/g, '<span class="syn-tag">$1</span>').replace(/\b(\d+)\b/g, '<span class="syn-num">$1</span>'); }
function renderEditor() { const cur = scenes[scene]; codeLangEl.textContent = cur.lang; let out = '', nums = ''; for (let i = 0; i < line; i++) { out += highlight(cur.code[i]) + '\n'; nums += (i + 1) + '\n'; } const lt = cur.code[line] || ''; out += highlight(lt.slice(0, char)); nums += (line + 1); out += '<span class="code-cursor"></span>'; codeBodyEl.innerHTML = out; codeLinesEl.innerText = nums; }
function editorLoop() { const cur = scenes[scene]; if (!deleting) { char++; if (char > (cur.code[line] || '').length) { char = 0; line++; if (line >= cur.code.length) { deleting = true; setTimeout(editorLoop, 900); return; } } } else { char--; if (char < 0) { line--; if (line < 0) { deleting = false; scene = (scene + 1) % scenes.length; line = 0; char = 0; codeLangEl.className = 'code-lang flash ' + scenes[scene].flashClass; setTimeout(() => codeLangEl.className = 'code-lang', 320); setTimeout(editorLoop, 700); return; } char = (cur.code[line] || '').length; } } renderEditor(); const t = (cur.code[line] || ''); const sp = deleting ? 14 : (t.length > 28 ? 60 : t.length < 12 ? 34 : 45) + ('{};'.includes(t.slice(-1)) ? 50 : 0); setTimeout(editorLoop, sp); }
editorLoop();

/* ---- KEYBOARD → MONITOR — Emily's actual stack ---- */
const langData = {
  'HTML': { name: 'HTML 5', color: '#f97316', tagline: 'Linguagem de marcação que estrutura o conteúdo de páginas web. Base de tudo na internet.', level: 92, tags: ['Semântico', 'SEO', 'Acessibilidade', 'Forms'], snippet: `<!DOCTYPE html>\n<html lang="pt-br">\n  <body>\n    <h1>Olá, Mundo!</h1>\n  </body>\n</html>` },
  'CSS': { name: 'CSS 3', color: '#c084fc', tagline: 'Linguagem de estilo que define aparência, layout e animações de páginas web.', level: 88, tags: ['Flexbox', 'Grid', 'Animations', 'Responsive'], snippet: `.card {\n  display: flex;\n  border-radius: 12px;\n  backdrop-filter: blur(20px);\n  transition: transform .3s;\n}` },
  'JS': { name: 'JavaScript', color: '#f7df1e', tagline: 'A linguagem da web. Cria interatividade, lógica e experiências dinâmicas no browser e servidor.', level: 85, tags: ['ES2024', 'DOM', 'APIs', 'Lógica'], snippet: `const greet = (name) => {\n  return \`Olá, \${name}!\`;\n};\nconsole.log(greet('Emily'));` },
  'SQL': { name: 'SQL', color: '#fb7185', tagline: 'Linguagem de consulta para bancos de dados relacionais. Essencial para qualquer sistema.', level: 80, tags: ['SELECT', 'JOIN', 'MySQL', 'Indexing'], snippet: `SELECT nome, email\nFROM alunos\nWHERE turma = 'IFSP'\nORDER BY nome;` },
  'Java': { name: 'Java', color: '#f89820', tagline: 'Linguagem orientada a objetos robusta, amplamente ensinada e usada em sistemas corporativos.', level: 78, tags: ['OOP', 'NetBeans', 'POO', 'Classes'], snippet: `public class Main {\n  public static void main(String[] a) {\n    System.out.println("Hello!");\n  }\n}` },
  'Python': { name: 'Python 3', color: '#4b8bbe', tagline: 'Linguagem versátil usada em automação, lógica de programação e ciência de dados.', level: 82, tags: ['Lógica', 'Algoritmos', 'Scripts', 'Data'], snippet: `def soma(a, b):\n    return a + b\n\nprint(soma(3, 5))  # 8` },
  'PHP': { name: 'PHP 8', color: '#8892be', tagline: 'Linguagem server-side amplamente usada para web dinâmica e desenvolvimento back-end.', level: 72, tags: ['Back-end', 'Web', 'Formulários', 'Server'], snippet: `<?php\n$nome = "Emily";\necho "Olá, " . $nome . "!";\n?>` },
  'CPP': { name: 'C++', color: '#659ad2', tagline: 'Linguagem de programação de alto desempenho usada para lógica avançada e sistemas.', level: 68, tags: ['Ponteiros', 'Lógica', 'Estruturas', 'OOP'], snippet: `#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << "Hello, World!";\n  return 0;\n}` },
  'GitHub': { name: 'GitHub', color: '#f0f0f0', tagline: 'Plataforma de hospedagem de código com controle de versão Git. Indispensável para colaboração.', level: 85, tags: ['Repositórios', 'Commits', 'Pull Requests', 'Pages'], snippet: `git add .\ngit commit -m "feat: nova funcionalidade"\ngit push origin main` },
  'VSCode': { name: 'VS Code', color: '#1ba1e2', tagline: 'Editor de código leve e poderoso da Microsoft, com suporte a extensões e debug integrado.', level: 90, tags: ['Extensions', 'IntelliSense', 'Debug', 'Git'], snippet: `// Atalhos essenciais:\n// Ctrl+Shift+P → Paleta de comandos\n// Ctrl+` + '`' + ` → Terminal\n// Alt+Shift+F → Formatar código` },
  'NetBeans': { name: 'NetBeans', color: '#5ba0f5', tagline: 'IDE completa para Java, suportada pela Apache. Usada amplamente no ensino de programação.', level: 75, tags: ['Java IDE', 'Debugger', 'Maven', 'Projetos'], snippet: `// Projeto Java no NetBeans\npublic class HelloWorld {\n  public static void main(String[] args) {\n    System.out.println("NetBeans!");\n  }\n}` }
};

const monIdle = document.getElementById('monitorIdle'), monContent = document.getElementById('monitorContent'), monChip = document.getElementById('monChip'), monName = document.getElementById('monName'), monTagline = document.getElementById('monTagline'), monBar = document.getElementById('monBar'), monTags = document.getElementById('monTags'), monSnippet = document.getElementById('monSnippet');
let activeKey = null;
function showLang(key, langKey) {
  const d = langData[langKey]; if (!d) return;
  if (activeKey && activeKey !== key) activeKey.classList.remove('active');
  activeKey = key; key.classList.add('active');
  monChip.textContent = langKey; monChip.style.background = d.color + '22'; monChip.style.color = d.color; monChip.style.border = `1px solid ${d.color}55`;
  monName.textContent = d.name; monName.style.color = d.color; monTagline.textContent = d.tagline;
  monBar.style.width = '0'; monBar.style.background = `linear-gradient(90deg,${d.color}99,${d.color})`; monBar.style.boxShadow = `0 0 12px ${d.color}55`;
  monTags.innerHTML = d.tags.map(t => `<span class="monitor-tag">${t}</span>`).join('');
  monSnippet.textContent = d.snippet;
  monIdle.style.display = 'none'; monContent.style.display = 'flex';
  monContent.classList.remove('visible');
  requestAnimationFrame(() => requestAnimationFrame(() => { monContent.classList.add('visible'); setTimeout(() => { monBar.style.width = d.level + '%'; }, 80); }));
}
document.querySelectorAll('.key[data-lang]').forEach(key => {
  key.addEventListener('mouseenter', () => showLang(key, key.dataset.lang));
  key.addEventListener('click', () => showLang(key, key.dataset.lang));
});

/* ---- PROJECT CARDS — subtle 3D tilt ---- */
document.querySelectorAll('.tilt-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const rx2 = ((e.clientY - cy) / rect.height) * -8;
    const ry2 = ((e.clientX - cx) / rect.width) * 8;
    card.style.transform = `perspective(600px) rotateX(${rx2}deg) rotateY(${ry2}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ---- TERMINAL INTERATIVO ---- */
(function () {
  const input = document.getElementById('termInput');
  const body = document.getElementById('terminalBody');
  if (!input || !body) return;

  const commands = {
    help: `Comandos disponíveis:\n  whoami   → quem sou eu\n  skills   → minhas habilidades\n  contact  → informações de contato\n  github   → meu GitHub\n  projects → meus projetos\n  clear    → limpar terminal\n  about    → sobre mim`,
    whoami: `Emily Xavier — Desenvolvedora Front-End\nEstudante @ IFSP Campus Salto · Técnico em Informática`,
    skills: `Stack:\n  Frontend → HTML5, CSS3, JavaScript\n  Backend  → Python, Java\n  Database → SQL\n  Tools    → Git, VS Code, NetBeans, C++`,
    contact: `E-mail → emilyxavavierdeoliveirat@gmail.com\nGitHub → github.com/emilyxav14\nInstagram → @emilyxavier_14`,
    github: `→ github.com/emilyxav14\nEcomar,Ecomar, Hamburgueria, Portfolios, Lista JS...`,
    projects: `Projetos:\n  1. Ecomar — Web App IFSP\n  2. Hamburgueria — JavaScript\n 3. Portfolios — JavaScript\n 4. Projeto Python — Algoritmos`,
    about: `Emily Xavier\n→ IFSP Campus Salto, último ano\n→ Apaixonada por UI/UX e front-end\n→ Criando interfaces bonitas desde 2022 `,
    clear: '__clear__',
  };

  function appendLine(type, text) {
    const div = document.createElement('div');
    if (type === 'prompt') {
      div.className = 'term-line';
      div.innerHTML = `<span class="term-prompt">emily@portfolio:~$</span> <span class="term-cmd">${text}</span>`;
    } else {
      div.className = 'term-output';
      div.innerHTML = text.replace(/\n/g, '<br>');
    }
    // insert before last line (the blinking cursor line)
    const lines = body.querySelectorAll('.term-line');
    const lastLine = lines[lines.length - 1];
    body.insertBefore(div, lastLine);
    body.scrollTop = body.scrollHeight;
  }

  input.addEventListener('keydown', e => {
    if (e.key !== 'Enter') return;
    const cmd = input.value.trim().toLowerCase();
    if (!cmd) return;
    appendLine('prompt', cmd);
    const result = commands[cmd];
    if (result === '__clear__') {
      // clear everything except the last cursor line
      const all = [...body.children];
      all.slice(0, -1).forEach(el => el.remove());
    } else if (result) {
      appendLine('output', result);
    } else {
      appendLine('output', `Comando não encontrado: "${cmd}"\nDigite "help" para ver os comandos disponíveis.`);
    }
    input.value = '';
  });
})();

/* ---- CARD SWAP (GSAP) ---- */
(function () {
  const cardDistance = 70, verticalDistance = 60, delay = 4500, skewAmount = 5;
  const config = { ease: "elastic.out(0.6,0.9)", durDrop: 2, durMove: 2, durReturn: 2, promoteOverlap: .9, returnDelay: .05 };
  const cards = [...document.querySelectorAll('.card-swap-container .card')];
  if (!cards.length) return;
  let order = cards.map((_, i) => i);
  function makeSlot(i, dX, dY, total) { return { x: i * dX, y: -i * dY, z: -i * dX * 1.5, zIndex: total - i }; }
  function placeNow(el, slot, skew) { gsap.set(el, { x: slot.x, y: slot.y, z: slot.z, xPercent: -50, yPercent: -50, skewY: skew, transformOrigin: "center center", zIndex: slot.zIndex, force3D: true }); }
  cards.forEach((card, i) => placeNow(card, makeSlot(i, cardDistance, verticalDistance, cards.length), skewAmount));
  function swap() {
    if (order.length < 2) return;
    const [front, ...rest] = order; const frontCard = cards[front];
    const tl = gsap.timeline();
    tl.to(frontCard, { y: "+=500", duration: config.durDrop, ease: config.ease });
    tl.addLabel("promote", `-=${config.durDrop * config.promoteOverlap}`);
    rest.forEach((idx, i) => { const card = cards[idx]; const slot = makeSlot(i, cardDistance, verticalDistance, cards.length); tl.set(card, { zIndex: slot.zIndex }, "promote"); tl.to(card, { x: slot.x, y: slot.y, z: slot.z, duration: config.durMove, ease: config.ease }, `promote+=${i * .15}`); });
    const backSlot = makeSlot(cards.length - 1, cardDistance, verticalDistance, cards.length);
    tl.addLabel("return", `promote+=${config.durMove * config.returnDelay}`);
    tl.call(() => gsap.set(frontCard, { zIndex: backSlot.zIndex }), null, "return");
    tl.to(frontCard, { x: backSlot.x, y: backSlot.y, z: backSlot.z, duration: config.durReturn, ease: config.ease }, "return");
    tl.call(() => { order = [...rest, front]; });
  }
  swap(); setInterval(swap, delay);
})();

/* ---- FOLDER ---- */
(function () {
  const folder = document.getElementById('folderEl');
  if (!folder) return;
  const papers = folder.querySelectorAll('.paper');
  folder.addEventListener('click', () => {
    folder.classList.toggle('open');
    if (!folder.classList.contains('open')) papers.forEach(p => { p.style.setProperty('--magnet-x', '0px'); p.style.setProperty('--magnet-y', '0px'); });
  });
  papers.forEach(paper => {
    paper.addEventListener('mousemove', e => {
      if (!folder.classList.contains('open')) return;
      const rect = paper.getBoundingClientRect();
      const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
      paper.style.setProperty('--magnet-x', `${(e.clientX - cx) * .15}px`);
      paper.style.setProperty('--magnet-y', `${(e.clientY - cy) * .15}px`);
    });
    paper.addEventListener('mouseleave', () => { paper.style.setProperty('--magnet-x', '0px'); paper.style.setProperty('--magnet-y', '0px'); });
  });
})();
