// =====================================================
//  NAVIGATION
// =====================================================
const navConfigs = {
  student: [
    { section: 'Main', items: [
      { id:'student-dashboard', label:'Dashboard', icon:iconHome },
      { id:'student-courses', label:'My Courses', icon:iconBook },
      { id:'student-doubts', label:'My Doubts', icon:iconMsg, badge:2 },
    ]},
    { section: 'Account', items: [
      { id:'student-profile', label:'Profile', icon:iconUser },
    ]},
  ],
  teacher: [
    { section: 'Main', items: [
      { id:'teacher-dashboard', label:'Dashboard', icon:iconHome },
      { id:'teacher-courses', label:'My Courses', icon:iconBook },
      { id:'teacher-submissions', label:'Submissions', icon:iconCheck, badge:18 },
      { id:'teacher-doubts', label:'Student Doubts', icon:iconMsg, badge:7 },
    ]},
  ],
  admin: [
    { section: 'Main', items: [
      { id:'admin-dashboard', label:'Dashboard', icon:iconHome },
      { id:'admin-users', label:'All Users', icon:iconUser },
      { id:'admin-issues', label:'Issues', icon:iconAlert, badge:12 },
    ]},
  ],
};

function buildNav(role) {
  const nav = document.getElementById('sidebar-nav');
  nav.innerHTML = '';
  navConfigs[role].forEach(section => {
    const lbl = document.createElement('div');
    lbl.className = 'nav-section-label';
    lbl.textContent = section.section;
    nav.appendChild(lbl);
    section.items.forEach(item => {
      const btn = document.createElement('button');
      btn.className = 'nav-item';
      btn.id = `nav-${item.id}`;
      btn.onclick = () => navTo(item.id);
      btn.innerHTML = `${item.icon()} <span>${item.label}</span>${item.badge ? `<span class="nav-badge">${item.badge}</span>` : ''}`;
      nav.appendChild(btn);
    });
  });
}

function navTo(pageId) {
  previousPage = currentPage;
  currentPage = pageId;
  // Deactivate all navs
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  const navBtn = document.getElementById(`nav-${pageId}`);
  if (navBtn) navBtn.classList.add('active');

  const page = document.getElementById(`page-${pageId}`);
  if (page) page.classList.add('active');

  // Topbar title
  const labels = {
    'student-dashboard':'Dashboard','student-courses':'My Courses',
    'course-detail':'Course Detail','student-doubts':'My Doubts',
    'teacher-dashboard':'Dashboard','teacher-courses':'My Courses',
    'teacher-submissions':'Submissions','teacher-doubts':'Student Doubts',
    'admin-dashboard':'Dashboard','admin-users':'All Users','admin-issues':'Issues',
  };
  document.getElementById('topbar-title').textContent = labels[pageId] || pageId;
}

function goBack() {
  if (previousPage) navTo(previousPage);
  else navTo(currentUser.role + '-courses');
}
