/* ── Project & File Manager ── */
const PM_KEY = 'swiftlearn_projects';

class ProjectManager {
  constructor() {
    this.data = this._load();
    if (!this.data.projects.length) this._seed();
  }

  _load() {
    try {
      const raw = localStorage.getItem(PM_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return { projects: [], activeProjectId: null, activeFileId: null };
  }

  _save() { localStorage.setItem(PM_KEY, JSON.stringify(this.data)); }

  _seed() {
    const fid = 'file_' + Date.now();
    const pid = 'proj_' + Date.now();
    this.data.projects.push({
      id: pid, name: 'My Project', collapsed: false,
      files: [{ id: fid, name: 'main.swift', content: SNIPPETS.hello }]
    });
    this.data.activeProjectId = pid;
    this.data.activeFileId = fid;
    this._save();
  }

  /* ── Projects ── */
  createProject(name) {
    const pid = 'proj_' + Date.now();
    const fid = 'file_' + (Date.now() + 1);
    const proj = {
      id: pid, name: name.trim() || 'Untitled Project', collapsed: false,
      files: [{ id: fid, name: 'main.swift', content: '// New project\nprint("Hello, Swift!")' }]
    };
    this.data.projects.push(proj);
    this.data.activeProjectId = pid;
    this.data.activeFileId = fid;
    this._save();
    return proj;
  }

  deleteProject(id) {
    if (this.data.projects.length <= 1) return false;
    this.data.projects = this.data.projects.filter(p => p.id !== id);
    if (this.data.activeProjectId === id) {
      const first = this.data.projects[0];
      this.data.activeProjectId = first.id;
      this.data.activeFileId = first.files[0]?.id || null;
    }
    this._save();
    return true;
  }

  renameProject(id, name) {
    const p = this.data.projects.find(p => p.id === id);
    if (p && name.trim()) { p.name = name.trim(); this._save(); }
  }

  toggleCollapse(id) {
    const p = this.data.projects.find(p => p.id === id);
    if (p) { p.collapsed = !p.collapsed; this._save(); }
  }

  /* ── Files ── */
  addFile(projectId, name) {
    const p = this.data.projects.find(p => p.id === projectId);
    if (!p) return null;
    const safeName = (name || 'untitled').trim();
    const finalName = safeName.endsWith('.swift') ? safeName : safeName + '.swift';
    const fid = 'file_' + Date.now();
    const file = { id: fid, name: finalName, content: `// ${finalName}\n` };
    p.files.push(file);
    this.data.activeProjectId = projectId;
    this.data.activeFileId = fid;
    p.collapsed = false;
    this._save();
    return file;
  }

  deleteFile(projectId, fileId) {
    const p = this.data.projects.find(p => p.id === projectId);
    if (!p || p.files.length <= 1) return false;
    p.files = p.files.filter(f => f.id !== fileId);
    if (this.data.activeFileId === fileId) {
      this.data.activeFileId = p.files[0].id;
    }
    this._save();
    return true;
  }

  renameFile(projectId, fileId, name) {
    const p = this.data.projects.find(p => p.id === projectId);
    if (!p) return;
    const f = p.files.find(f => f.id === fileId);
    if (!f || !name.trim()) return;
    const n = name.trim();
    f.name = n.endsWith('.swift') ? n : n + '.swift';
    this._save();
  }

  /* ── Active file ── */
  openFile(projectId, fileId) {
    this.data.activeProjectId = projectId;
    this.data.activeFileId = fileId;
    this._save();
  }

  saveContent(content) {
    const f = this.getActiveFile();
    if (f) { f.content = content; this._save(); }
  }

  getActiveFile() {
    const p = this.data.projects.find(p => p.id === this.data.activeProjectId);
    return p?.files.find(f => f.id === this.data.activeFileId) || null;
  }

  getProject(id) { return this.data.projects.find(p => p.id === id); }
}

/* ── Global instance ── */
window.pm = new ProjectManager();

/* ─────────────────────────────────────────────
   Explorer renderer
───────────────────────────────────────────── */
function renderExplorer() {
  const container = document.getElementById('projectsList');
  if (!container) return;

  container.innerHTML = pm.data.projects.map(proj => {
    const filesHTML = proj.files.map(file => {
      const isActive = file.id === pm.data.activeFileId && proj.id === pm.data.activeProjectId;
      return `
        <div class="exp-file ${isActive ? 'active' : ''}"
             data-fid="${file.id}" data-pid="${proj.id}"
             onclick="expOpenFile('${proj.id}','${file.id}')">
          <svg class="exp-file-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/>
            <polyline points="13 2 13 9 20 9"/>
          </svg>
          <span class="exp-file-name" ondblclick="startRenameFile(event,'${proj.id}','${file.id}',this)">${esc(file.name)}</span>
          <button class="exp-del-btn" onclick="expDeleteFile(event,'${proj.id}','${file.id}')" title="Delete file">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>`;
    }).join('');

    return `
      <div class="exp-project" data-pid="${proj.id}">
        <div class="exp-proj-row" onclick="expToggleProject('${proj.id}')">
          <svg class="exp-arrow ${proj.collapsed ? '' : 'open'}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
          <svg class="exp-proj-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
          </svg>
          <span class="exp-proj-name" ondblclick="startRenameProject(event,'${proj.id}',this)">${esc(proj.name)}</span>
          <div class="exp-proj-actions">
            <button class="exp-action-btn" onclick="expAddFile(event,'${proj.id}')" title="New file">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/>
              </svg>
            </button>
            <button class="exp-action-btn exp-del" onclick="expDeleteProject(event,'${proj.id}')" title="Delete project">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="3 6 5 6 21 6"/>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
              </svg>
            </button>
          </div>
        </div>
        ${!proj.collapsed ? `<div class="exp-files">${filesHTML}</div>` : ''}
      </div>`;
  }).join('');
}

/* ─────────────────────────────────────────────
   Explorer actions
───────────────────────────────────────────── */
function expToggleProject(pid) {
  pm.toggleCollapse(pid);
  renderExplorer();
}

function expOpenFile(pid, fid) {
  if (window.editor) pm.saveContent(window.editor.getValue());
  pm.openFile(pid, fid);
  const file = pm.getActiveFile();
  if (file && window.editor) {
    window.editor.setValue(file.content);
    window.editor.setPosition({ lineNumber: 1, column: 1 });
  }
  updateFilenameLabel();
  renderExplorer();
  clearOutput();
}

function expDeleteFile(e, pid, fid) {
  e.stopPropagation();
  const proj = pm.getProject(pid);
  const file = proj?.files.find(f => f.id === fid);
  if (!file) return;
  if (!confirm(`Delete "${file.name}"?`)) return;
  const wasActive = fid === pm.data.activeFileId && pid === pm.data.activeProjectId;
  if (!pm.deleteFile(pid, fid)) {
    showToast("Can't delete the only file in a project");
    return;
  }
  if (wasActive) {
    const f = pm.getActiveFile();
    if (f && window.editor) window.editor.setValue(f.content);
    updateFilenameLabel();
  }
  renderExplorer();
}

function expDeleteProject(e, pid) {
  e.stopPropagation();
  const proj = pm.getProject(pid);
  if (!proj) return;
  if (!confirm(`Delete project "${proj.name}" and all its files?`)) return;
  const wasActive = pid === pm.data.activeProjectId;
  if (!pm.deleteProject(pid)) {
    showToast("Can't delete the only project");
    return;
  }
  if (wasActive) {
    const f = pm.getActiveFile();
    if (f && window.editor) window.editor.setValue(f.content);
    updateFilenameLabel();
  }
  renderExplorer();
}

function expAddFile(e, pid) {
  e.stopPropagation();
  // Expand the project first
  const proj = pm.getProject(pid);
  if (proj) proj.collapsed = false;
  renderExplorer();

  // Inject an inline input at the bottom of the file list
  const filesEl = document.querySelector(`.exp-project[data-pid="${pid}"] .exp-files`);
  if (!filesEl) return;

  const row = document.createElement('div');
  row.className = 'exp-file exp-inline-new';
  row.innerHTML = `
    <svg class="exp-file-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/>
      <polyline points="13 2 13 9 20 9"/>
    </svg>
    <input class="exp-inline-input" type="text" value="" placeholder="filename.swift" />`;
  filesEl.appendChild(row);

  const input = row.querySelector('input');
  input.focus();

  function commit() {
    const name = input.value.trim();
    row.remove();
    if (!name) return;
    if (window.editor) pm.saveContent(window.editor.getValue());
    const file = pm.addFile(pid, name);
    if (file && window.editor) {
      window.editor.setValue(file.content);
      window.editor.setPosition({ lineNumber: 1, column: 1 });
    }
    updateFilenameLabel();
    renderExplorer();
    clearOutput();
  }

  input.addEventListener('keydown', ev => {
    if (ev.key === 'Enter') commit();
    if (ev.key === 'Escape') { row.remove(); }
  });
  input.addEventListener('blur', commit);
}

function expAddProject() {
  // Inject inline input at the bottom of the projects list
  const container = document.getElementById('projectsList');
  const row = document.createElement('div');
  row.className = 'exp-project exp-inline-new-proj';
  row.innerHTML = `
    <div class="exp-proj-row exp-proj-row-input">
      <svg class="exp-arrow open" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="opacity:0">
        <path d="M9 18l6-6-6-6"/>
      </svg>
      <svg class="exp-proj-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
        <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
      </svg>
      <input class="exp-inline-input" type="text" value="" placeholder="Project name" />
    </div>`;
  container.appendChild(row);

  const input = row.querySelector('input');
  input.focus();

  function commit() {
    const name = input.value.trim();
    row.remove();
    if (!name) return;
    if (window.editor) pm.saveContent(window.editor.getValue());
    const proj = pm.createProject(name);
    const file = proj.files[0];
    if (file && window.editor) {
      window.editor.setValue(file.content);
      window.editor.setPosition({ lineNumber: 1, column: 1 });
    }
    updateFilenameLabel();
    renderExplorer();
    clearOutput();
  }

  input.addEventListener('keydown', ev => {
    if (ev.key === 'Enter') commit();
    if (ev.key === 'Escape') row.remove();
  });
  input.addEventListener('blur', commit);
}

/* ── Inline rename ── */
function startRenameProject(e, pid, spanEl) {
  e.stopPropagation();
  const oldName = spanEl.textContent;
  const input = document.createElement('input');
  input.className = 'exp-inline-input';
  input.value = oldName;
  spanEl.replaceWith(input);
  input.focus(); input.select();

  function commit() {
    const newName = input.value.trim() || oldName;
    pm.renameProject(pid, newName);
    renderExplorer();
  }
  input.addEventListener('keydown', ev => {
    if (ev.key === 'Enter') commit();
    if (ev.key === 'Escape') renderExplorer();
  });
  input.addEventListener('blur', commit);
}

function startRenameFile(e, pid, fid, spanEl) {
  e.stopPropagation();
  const oldName = spanEl.textContent;
  const input = document.createElement('input');
  input.className = 'exp-inline-input exp-inline-input-file';
  input.value = oldName;
  spanEl.replaceWith(input);
  input.focus(); input.select();

  function commit() {
    const newName = input.value.trim() || oldName;
    pm.renameFile(pid, fid, newName);
    if (fid === pm.data.activeFileId) updateFilenameLabel();
    renderExplorer();
  }
  input.addEventListener('keydown', ev => {
    if (ev.key === 'Enter') commit();
    if (ev.key === 'Escape') renderExplorer();
  });
  input.addEventListener('blur', commit);
}

/* ── helpers ── */
function esc(str) {
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function updateFilenameLabel() {
  const f = pm.getActiveFile();
  const el = document.getElementById('filenameLabel');
  if (el && f) el.textContent = f.name;
}
