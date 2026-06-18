// =====================================================
//  ADMIN
// =====================================================
function renderUsersTable(filter = 'all') {
  const tbody = document.getElementById('users-table-body');
  const data = filter === 'all' ? users : users.filter(u=>u.role===filter);
  tbody.innerHTML = data.map(u => `
    <tr>
      <td>
        <div style="display:flex;align-items:center;gap:10px">
          <div class="avatar-sm" style="background:${u.role==='student'?'var(--teal)':'#7C6FFF'}">${u.name.split(' ').map(w=>w[0]).join('')}</div>
          <span style="font-weight:600">${u.name}</span>
        </div>
      </td>
      <td><span class="badge ${u.role==='student'?'badge-teal':'badge-purple'}">${u.role.charAt(0).toUpperCase()+u.role.slice(1)}</span></td>
      <td style="color:var(--slate)">${u.email}</td>
      <td><span class="online-dot ${u.status}"></span>${u.status.charAt(0).toUpperCase()+u.status.slice(1)}</td>
      <td style="color:var(--slate)">${u.joined}</td>
      <td>
        <div style="display:flex;gap:6px">
          <button class="btn btn-ghost btn-sm" onclick="toast('Viewing ${u.name} profile...')">View</button>
          <button class="btn btn-danger btn-sm" onclick="removeUser(${u.id})">Remove</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function filterUsers(role) { renderUsersTable(role); }

function removeUser(id) {
  const idx = users.findIndex(u=>u.id===id);
  if (idx !== -1) {
    const name = users[idx].name;
    users.splice(idx,1);
    renderUsersTable();
    toast(`${name} removed from platform.`);
  }
}

function renderIssues() {
  const el = document.getElementById('issues-list');
  el.innerHTML = issues.map((iss,i) => `
    <div class="issue-item">
      <div class="issue-icon" style="background:${iss.priority==='critical'?'rgba(255,107,107,.15)':iss.priority==='high'?'rgba(245,166,35,.15)':'rgba(124,111,255,.15)'}">
        <span style="font-size:18px">${iss.priority==='critical'?'🔴':iss.priority==='high'?'🟠':'🟡'}</span>
      </div>
      <div style="flex:1">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <span style="font-size:14px;font-weight:700;color:var(--text)">${iss.title}</span>
          <span class="badge ${iss.priority==='critical'?'badge-rose':iss.priority==='high'?'badge-amber':'badge-purple'}">${iss.priority}</span>
          ${iss.resolved ? '<span class="badge badge-teal">Resolved</span>' : ''}
        </div>
        <div style="font-size:12px;color:var(--slate);margin-top:3px">Reported by ${iss.user} · ${iss.date}</div>
        <div style="font-size:13px;color:var(--slate2);margin-top:6px;line-height:1.6">${iss.desc}</div>
        ${!iss.resolved ? `<div style="margin-top:10px"><button class="btn btn-primary btn-sm" onclick="openIssueResolve(${i})">Resolve Issue</button></div>` : ''}
      </div>
    </div>
  `).join('');
}

function openIssueResolve(idx) {
  activeIssueIndex = idx;
  const iss = issues[idx];
  document.getElementById('issue-preview').innerHTML = `
    <div style="font-size:12px;font-weight:700;color:var(--slate);margin-bottom:6px;text-transform:uppercase;letter-spacing:.4px">${iss.priority.toUpperCase()} ISSUE</div>
    <div style="font-size:15px;font-weight:700;color:var(--text)">${iss.title}</div>
    <div style="font-size:13px;color:var(--slate2);margin-top:6px">${iss.desc}</div>
  `;
  openModal('resolve-issue-modal');
}

function resolveIssue() {
  const note = document.getElementById('issue-resolution').value;
  if (!note.trim()) { toast('Please add a resolution note.'); return; }
  issues[activeIssueIndex].resolved = true;
  renderIssues();
  closeModal('resolve-issue-modal');
  document.getElementById('issue-resolution').value = '';
  toast('Issue marked as resolved!');
}
