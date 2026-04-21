/* ── Tutorial page logic ── */

const LESSON_ORDER = [
  'intro','variables','types','strings','optionals',
  'ifelse','switch','loops',
  'functions','closures',
  'structs','classes','enums','protocols','extensions',
  'arrays','dictionaries','sets',
  'generics','error','async','memory',
  'cheatsheet','operators'
];

function showLesson(key, linkEl) {
  const lesson = LESSONS[key];
  if (!lesson) return;

  // Active link
  document.querySelectorAll('.tut-lesson-link').forEach(l => l.classList.remove('active'));
  if (linkEl) linkEl.classList.add('active');

  // Scroll content to top
  document.getElementById('tutMain').scrollTop = 0;

  // Build nav buttons
  const idx = LESSON_ORDER.indexOf(key);
  const prev = idx > 0 ? LESSON_ORDER[idx - 1] : null;
  const next = lesson.next || (idx < LESSON_ORDER.length - 1 ? LESSON_ORDER[idx + 1] : null);
  const prevLesson = prev ? LESSONS[prev] : null;
  const nextLesson = next ? LESSONS[next] : null;

  const navHTML = `
    <div class="lesson-nav">
      ${prev && prevLesson ? `
        <button class="lesson-nav-btn" onclick="navLesson('${prev}')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>
          ${prevLesson.title}
        </button>` : '<span></span>'}
      ${next && nextLesson ? `
        <button class="lesson-nav-btn" onclick="navLesson('${next}')">
          ${nextLesson.title}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>
        </button>` : '<span></span>'}
    </div>`;

  // Render
  document.getElementById('lessonContent').innerHTML = `
    <h1 class="lesson-title">${lesson.title}</h1>
    <p class="lesson-subtitle">${lesson.subtitle}</p>
    ${lesson.content}
    <div style="margin-top:24px">
      <button class="lesson-try-btn" onclick="openInPlayground('${key}')">
        <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
        Try in Playground
      </button>
    </div>
    ${navHTML}
  `;

  // Pre-fill try-it editor
  const snippetKey = key === 'intro' ? 'hello' : (window.SNIPPETS && SNIPPETS[key] ? key : 'hello');
  if (window.SNIPPETS && SNIPPETS[snippetKey]) {
    document.getElementById('tryItEditor').value = SNIPPETS[snippetKey];
  }
}

function navLesson(key) {
  const link = [...document.querySelectorAll('.tut-lesson-link')]
    .find(l => l.getAttribute('onclick') && l.getAttribute('onclick').includes(`'${key}'`));
  showLesson(key, link);
  if (link) link.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function openInPlayground(key) {
  const snippetKey = key === 'intro' ? 'hello' : key;
  const code = window.SNIPPETS && SNIPPETS[snippetKey] ? SNIPPETS[snippetKey] : `// ${key} example\nprint("Hello!")`;
  const encoded = btoa(unescape(encodeURIComponent(code)));
  window.open(`playground.html?code=${encoded}`, '_blank');
}

function filterLessons(query) {
  const q = query.toLowerCase();
  document.querySelectorAll('.tut-lesson-link').forEach(link => {
    const text = link.textContent.toLowerCase();
    link.classList.toggle('hidden', q.length > 0 && !text.includes(q));
  });
}

function toggleTutSidebar() {
  const sidebar = document.getElementById('tutSidebar');
  sidebar.classList.toggle('open');
}

async function runTryIt() {
  const btn = document.getElementById('tryItRunBtn');
  const output = document.getElementById('tryItOutput');
  const code = document.getElementById('tryItEditor').value;
  if (!code.trim()) return;

  btn.disabled = true;
  btn.textContent = 'Running…';
  output.textContent = '';

  try {
    const resp = await fetch('https://godbolt.org/api/compiler/swift510/compile', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        source: code,
        options: {
          userArguments: '',
          executeParameters: { args: [], stdin: '' },
          compilerOptions: { executorRequest: true },
          filters: { execute: true },
          tools: [],
          libraries: [],
        },
        lang: 'swift',
        allowStoreCodeDebug: true,
      }),
    });
    const data = await resp.json();
    const stdout = (data.stdout || []).map(l => l.text).join('\n').trim();
    const stderr = (data.stderr || []).map(l => l.text).join('\n').trim();
    const buildErr = (data.buildResult?.stderr || []).map(l => l.text).join('\n').trim();
    output.textContent = stdout || stderr || buildErr || '(no output)';
  } catch (e) {
    output.textContent = '⚠ Could not reach compiler. Check your internet connection.';
  } finally {
    btn.disabled = false;
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg> Run';
  }
}

function copyCode(btn) {
  const code = btn.parentElement.querySelector('code').textContent;
  navigator.clipboard.writeText(code).then(() => {
    btn.textContent = 'Copied!';
    setTimeout(() => btn.textContent = 'Copy', 2000);
  });
}

/* ── Init ── */
(function init() {
  // Check URL param for topic
  const params = new URLSearchParams(location.search);
  const topic = params.get('topic') || 'intro';

  const link = [...document.querySelectorAll('.tut-lesson-link')]
    .find(l => {
      const click = l.getAttribute('onclick') || '';
      return click.includes(`'${topic}'`) || click.includes(`"${topic}"`);
    });

  showLesson(topic in LESSONS ? topic : 'intro', link || document.querySelector('.tut-lesson-link'));
})();
