// =====================================================
//  AUTH
// =====================================================
function switchRole(role) {
  currentRole = role;
  const colors = { student: '#00C9A7', teacher: '#7C6FFF', admin: '#F5A623' };
  document.querySelectorAll('#auth-login-panel .role-tab').forEach(t => {
    t.classList.remove('active');
    t.style.setProperty('--active-tab-color', colors[role]);
  });
  document.querySelector(`#auth-login-panel [data-role="${role}"]`).classList.add('active');

  const titles = { student: 'Welcome back, Student', teacher: 'Teacher Portal', admin: 'Admin Access' };
  const descs = { student: 'Log in to continue your learning journey', teacher: 'Manage your courses and students', admin: 'Platform management and oversight' };
  document.getElementById('login-title').textContent = titles[role];
  document.getElementById('login-desc').textContent = descs[role];

  const signupLink = document.getElementById('signup-link');
  const adminNote = document.getElementById('admin-note');
  if (role === 'admin') {
    signupLink.style.display = 'none';
    adminNote.classList.remove('hidden');
  } else {
    signupLink.style.display = '';
    adminNote.classList.add('hidden');
  }

  // Pre-fill for demo
  const emails = { student: 'student@learntube.com', teacher: 'teacher@learntube.com', admin: 'admin@learntube.com' };
  document.getElementById('login-email').value = emails[role];
}

function switchSignupRole(role) {
  signupRole = role;
  document.querySelectorAll('#auth-signup-panel .role-tab').forEach(t => t.classList.remove('active'));
  document.querySelector(`#auth-signup-panel [data-role="${role}"]`).classList.add('active');
  document.getElementById('signup-desc').textContent = `Join LearnTube as a ${role.charAt(0).toUpperCase()+role.slice(1)}`;
  const instGroup = document.getElementById('signup-institute-group');
  role === 'teacher' ? instGroup.classList.remove('hidden') : instGroup.classList.add('hidden');
}

function showSignup() {
  document.getElementById('auth-login-panel').classList.add('hidden');
  document.getElementById('auth-signup-panel').classList.remove('hidden');
}
function showLogin() {
  document.getElementById('auth-signup-panel').classList.add('hidden');
  document.getElementById('auth-login-panel').classList.remove('hidden');
}

function handleLogin() {
  const email = document.getElementById('login-email').value;
  if (!email) { toast('Please enter your email.'); return; }
  const names = { student:'Aarav Singh', teacher:'Prof. Arjun Mehta', admin:'Platform Admin' };
  currentUser = { name: names[currentRole], role: currentRole, email };
  bootApp();
}

function handleSignup() {
  const name = document.getElementById('signup-name').value;
  const email = document.getElementById('signup-email').value;
  const phone = document.getElementById('signup-phone').value;
  if (!name || !email || !phone) { toast('Please fill all required fields.'); return; }
  toast('Account created! Please log in.');
  showLogin();
}

function handleLogout() {
  document.getElementById('app-shell').style.display = 'none';
  document.getElementById('auth-container').style.display = 'flex';
  switchRole('student');
}
