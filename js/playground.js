/* ── Monaco editor instance ── */
let editor = null;
let currentSnippetEl = null;

require.config({ paths: { vs: 'https://cdn.jsdelivr.net/npm/monaco-editor@0.45.0/min/vs' } });

require(['vs/editor/editor.main'], () => {
  // Register custom Swift theme
  monaco.editor.defineTheme('swift-dark', {
    base: 'vs-dark',
    inherit: true,
    rules: [
      { token: 'keyword',   foreground: 'FC5FA3', fontStyle: 'bold' },
      { token: 'string',    foreground: 'FC6A5D' },
      { token: 'number',    foreground: 'D9C97C' },
      { token: 'comment',   foreground: '6C7986', fontStyle: 'italic' },
      { token: 'type',      foreground: '5DD8FF' },
      { token: 'delimiter', foreground: 'FFFFFF' },
    ],
    colors: {
      'editor.background': '#1e1e2e',
      'editor.foreground': '#CDD6F4',
      'editor.lineHighlightBackground': '#2a2a3e',
      'editorLineNumber.foreground': '#45475A',
      'editorLineNumber.activeForeground': '#CDD6F4',
      'editor.selectionBackground': '#414459',
      'editorCursor.foreground': '#F38BA8',
      'editorSuggestWidget.background': '#181825',
      'editorSuggestWidget.border': '#313244',
    }
  });

  const savedCode = loadSharedCode() || SNIPPETS.hello;

  editor = monaco.editor.create(document.getElementById('monacoContainer'), {
    value: savedCode,
    language: 'swift',
    theme: 'swift-dark',
    fontSize: 14,
    fontFamily: "'Roboto Mono', 'Fira Code', 'Cascadia Code', monospace",
    fontLigatures: true,
    lineNumbers: 'on',
    minimap: { enabled: true, scale: 1 },
    scrollBeyondLastLine: false,
    automaticLayout: true,
    tabSize: 4,
    insertSpaces: true,
    wordWrap: 'off',
    renderWhitespace: 'selection',
    bracketPairColorization: { enabled: true },
    guides: { bracketPairs: true },
    smoothScrolling: true,
    cursorBlinking: 'smooth',
    cursorSmoothCaretAnimation: 'on',
    padding: { top: 16, bottom: 16 },
    suggest: { snippetsPreventQuickSuggestions: false },
  });

  // Update status bar cursor position
  editor.onDidChangeCursorPosition(e => {
    document.getElementById('statusCursor').textContent =
      `Ln ${e.position.lineNumber}, Col ${e.position.column}`;
  });

  // Cmd/Ctrl+Enter to run
  editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, runCode);

  // Mark first snippet as active
  setActiveSnippet(document.querySelector('.snippet-item'));
});

/* ── Run code via Godbolt Compiler Explorer API ── */
async function runCode() {
  const btn = document.getElementById('runBtn');
  const outputPane = document.getElementById('outputPane');
  const errorsPane = document.getElementById('errorsPane');

  if (!editor) return;

  const code = editor.getValue();
  const compilerId = document.getElementById('swiftVersion').value;

  btn.disabled = true;
  btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="spin"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg> Running…`;
  document.getElementById('statusMsg').textContent = 'Running…';

  switchToTab('output');
  outputPane.className = 'pg-output-pre running';
  outputPane.textContent = '// Running Swift code…\n';

  try {
    const resp = await fetch(`https://godbolt.org/api/compiler/${compilerId}/compile`, {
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

    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);

    const data = await resp.json();
    const exitCode = data.code ?? '?';

    const stdout = (data.stdout || []).map(l => l.text).join('\n').trim();
    const stderr = (data.stderr || []).map(l => l.text).join('\n').trim();
    const buildErr = (data.buildResult?.stderr || []).map(l => l.text).join('\n').trim();
    const allErrors = [stderr, buildErr].filter(Boolean).join('\n').trim();

    outputPane.className = 'pg-output-pre';
    outputPane.textContent = stdout || (allErrors ? '' : '(no output)');

    errorsPane.textContent = allErrors || '(no errors)';

    if (allErrors && !stdout) {
      switchToTab('errors');
      setStatus(`Exit ${exitCode} — compile errors`, 'error');
    } else {
      setStatus(`Exit ${exitCode} — done`, exitCode === 0 ? 'ok' : 'warn');
    }
  } catch (err) {
    outputPane.className = 'pg-output-pre error-text';
    outputPane.textContent = `⚠ Could not reach the Swift compiler.\n\n${err.message}\n\nTip: Check your internet connection or try again shortly.`;
    setStatus('Compiler unreachable', 'error');
  } finally {
    btn.disabled = false;
    btn.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg> Run`;
  }
}

/* ── Share / URL encoding ── */
function shareCode() {
  if (!editor) return;
  const code = editor.getValue();
  const encoded = btoa(unescape(encodeURIComponent(code)));
  const url = `${location.origin}${location.pathname}?code=${encoded}`;

  document.getElementById('shareUrl').value = url;
  document.getElementById('shareModal').classList.add('open');
}

function copyShareUrl() {
  const input = document.getElementById('shareUrl');
  input.select();
  navigator.clipboard.writeText(input.value).then(() => {
    showToast('Link copied to clipboard!');
    document.getElementById('shareModal').classList.remove('open');
  }).catch(() => {
    document.execCommand('copy');
    showToast('Link copied!');
  });
}

function closeShareModal(e) {
  if (e.target.id === 'shareModal') {
    document.getElementById('shareModal').classList.remove('open');
  }
}

function loadSharedCode() {
  const params = new URLSearchParams(location.search);
  const raw = params.get('code');
  if (!raw) return null;
  try {
    return decodeURIComponent(escape(atob(raw)));
  } catch {
    return null;
  }
}

/* ── Snippet loader ── */
function loadSnippet(key) {
  if (!editor || !SNIPPETS[key]) return;
  editor.setValue(SNIPPETS[key]);
  editor.setPosition({ lineNumber: 1, column: 1 });
  editor.revealLine(1);

  // Update active state in sidebar
  document.querySelectorAll('.snippet-item').forEach(el => el.classList.remove('active'));
  const clicked = [...document.querySelectorAll('.snippet-item')]
    .find(el => el.getAttribute('onclick') === `loadSnippet('${key}')`);
  if (clicked) clicked.classList.add('active');

  // Clear output
  clearOutput();
}

function setActiveSnippet(el) {
  if (!el) return;
  document.querySelectorAll('.snippet-item').forEach(e => e.classList.remove('active'));
  el.classList.add('active');
}

/* ── Output tabs ── */
function switchTab(btn, tab) {
  document.querySelectorAll('.pg-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  switchToTab(tab);
}

function switchToTab(tab) {
  document.getElementById('outputPane').classList.toggle('hidden', tab !== 'output');
  document.getElementById('errorsPane').classList.toggle('hidden', tab !== 'errors');
  document.querySelectorAll('.pg-tab').forEach(t => {
    if (t.textContent.toLowerCase() === tab ||
        (t.textContent === 'Output' && tab === 'output') ||
        (t.textContent === 'Errors' && tab === 'errors')) {
      t.classList.add('active');
    } else {
      t.classList.remove('active');
    }
  });
}

function clearOutput() {
  document.getElementById('outputPane').textContent = '';
  document.getElementById('errorsPane').textContent = '';
  setStatus('', '');
}

/* ── Status bar ── */
function setStatus(msg, type) {
  const el = document.getElementById('statusMsg');
  el.textContent = msg;
  el.className = type === 'error' ? 'status-error' : type === 'ok' ? 'status-ok' : 'status-warn';
}

/* ── Sidebar toggle ── */
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const collapsed = document.getElementById('sidebarCollapsed');
  const isOpen = !sidebar.classList.contains('collapsed');
  sidebar.classList.toggle('collapsed', isOpen);
  sidebar.style.display = isOpen ? 'none' : '';
  collapsed.style.display = isOpen ? 'flex' : 'none';
}

/* ── Toast ── */
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

/* ── Resize output panel ── */
(function initResize() {
  const handle = document.getElementById('resizeHandle');
  if (!handle) return;
  let startX, startWidth;
  const outputWrap = document.getElementById('outputWrap');

  handle.addEventListener('mousedown', e => {
    startX = e.clientX;
    startWidth = outputWrap.getBoundingClientRect().width;
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  });

  function onMove(e) {
    const dx = startX - e.clientX;
    const newW = Math.max(200, Math.min(startWidth + dx, window.innerWidth * 0.6));
    outputWrap.style.width = newW + 'px';
  }
  function onUp() {
    document.removeEventListener('mousemove', onMove);
    document.removeEventListener('mouseup', onUp);
  }
})();
