// =====================================================
//  TOAST
// =====================================================
function toast(msg, color) {
  const container = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className = 'toast';
  if (color) el.style.borderLeftColor = color;
  el.innerHTML = `<span>✦</span> ${msg}`;
  container.appendChild(el);
  setTimeout(() => {
    el.style.animation = 'slideOut .25s ease forwards';
    setTimeout(() => el.remove(), 260);
  }, 3000);
}

// =====================================================
//  MODAL HELPERS
// =====================================================
function openModal(id) {
  document.getElementById(id).classList.add('open');
}
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}
// Close on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', e => {
    if (e.target === overlay) overlay.classList.remove('open');
  });
});

// =====================================================
//  BOOT APP
// =====================================================
function bootApp() {
  document.getElementById('auth-container').style.display = 'none';
  document.getElementById('app-shell').style.display = 'flex';

  const role = currentUser.role;
  const color = COLORS[role];

  // Avatar
  const av = document.getElementById('sb-avatar');
  av.textContent = currentUser.name.split(' ').map(w=>w[0]).join('').slice(0,2);
  av.style.background = color;
  document.getElementById('sb-name').textContent = currentUser.name;
  document.getElementById('sb-role').textContent = role.charAt(0).toUpperCase()+role.slice(1);

  // Build nav
  buildNav(role);

  // Show/hide role sections
  document.getElementById('student-pages').classList.add('hidden');
  document.getElementById('teacher-pages').classList.add('hidden');
  document.getElementById('admin-pages').classList.add('hidden');
  document.getElementById(`${role}-pages`).classList.remove('hidden');

  // Init data
  if (role === 'student') {
    renderCourseGrid();
    renderContinueLearning();
    renderAllDoubts();
    navTo('student-dashboard');
  } else if (role === 'teacher') {
    renderTeacherCourses();
    renderTeacherSubmissions();
    renderTeacherDoubts();
    navTo('teacher-dashboard');
  } else {
    renderUsersTable();
    renderIssues();
    navTo('admin-dashboard');
  }
}

// =====================================================
//  INIT
// =====================================================
switchRole('student');
