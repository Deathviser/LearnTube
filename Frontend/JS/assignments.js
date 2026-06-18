// =====================================================
//  ASSIGNMENTS — Teacher Submissions, Doubts & Course Mgmt
// =====================================================
function renderTeacherCourses() {
  const grid = document.getElementById('teacher-courses-grid');
  const teacherCourses = courses.slice(0,4);
  grid.innerHTML = teacherCourses.map(c => `
    <div class="course-card">
      <div class="course-banner" style="background:${BANNERS[c.banner]}">
        <span class="course-banner-emoji">${c.emoji}</span>
      </div>
      <div class="course-card-body">
        <div class="course-title">${c.title}</div>
        <div class="course-teacher">${c.institute}</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px">
          <div style="background:var(--chalk);border-radius:8px;padding:10px;text-align:center">
            <div style="font-family:'Outfit',sans-serif;font-size:22px;font-weight:800;color:var(--text)">${Math.floor(Math.random()*25)+10}</div>
            <div style="font-size:11px;color:var(--slate);margin-top:2px">Students</div>
          </div>
          <div style="background:var(--chalk);border-radius:8px;padding:10px;text-align:center">
            <div style="font-family:'Outfit',sans-serif;font-size:22px;font-weight:800;color:var(--amber)">${c.assignments.filter(a=>a.status==='pending').length + c.assignments.filter(a=>a.status==='submitted').length}</div>
            <div style="font-size:11px;color:var(--slate);margin-top:2px">Pending Reviews</div>
          </div>
        </div>
      </div>
      <div class="course-card-footer">
        <span class="badge badge-purple">${c.category}</span>
        <div style="display:flex;gap:6px">
          <button class="btn btn-ghost btn-sm" onclick="toast('Course editor coming soon!')">Edit</button>
          <button class="btn btn-primary btn-sm" onclick="toast('Submissions opened!')">Review</button>
        </div>
      </div>
    </div>
  `).join('');
}

function renderTeacherSubmissions() {
  const el = document.getElementById('teacher-all-submissions');
  const recEl = document.getElementById('teacher-recent-submissions');

  const rows = (data) => data.map((s,i) => `
    <div class="submission-row">
      <div class="avatar-sm" style="background:${['#7C6FFF','#00C9A7','#F5A623','#FF6B6B'][i%4]}">${s.student.split(' ').map(w=>w[0]).join('')}</div>
      <div style="flex:1;min-width:0">
        <div style="font-size:13.5px;font-weight:700;color:var(--text)">${s.student}</div>
        <div style="font-size:12px;color:var(--slate)">${s.assignment} · ${s.course}</div>
      </div>
      <div style="font-size:12px;color:var(--slate);margin-right:8px">${s.submitted}</div>
      ${s.status === 'pending' ? `<button class="btn btn-primary btn-sm" onclick="openSubmissionReview(${i})">Review</button>` : `<span class="badge badge-teal">✓ Graded ${s.grade}/100</span>`}
    </div>
  `).join('');

  if (recEl) recEl.innerHTML = rows(submissions.slice(0,3));
  if (el) el.innerHTML = rows(submissions);
}

function openSubmissionReview(idx) {
  activeSubmissionIndex = idx;
  document.getElementById('submission-preview-text').textContent = submissions[idx].text || 'No preview available.';
  openModal('mark-submission-modal');
}

function saveSubmissionReview() {
  const grade = document.getElementById('submission-grade').value;
  const fb = document.getElementById('submission-feedback').value;
  if (!grade) { toast('Please enter a grade.'); return; }
  submissions[activeSubmissionIndex].status = 'graded';
  submissions[activeSubmissionIndex].grade = parseInt(grade);
  submissions[activeSubmissionIndex].feedback = fb;
  renderTeacherSubmissions();
  closeModal('mark-submission-modal');
  toast(`Submission graded: ${grade}/100`);
  document.getElementById('submission-grade').value = '';
  document.getElementById('submission-feedback').value = '';
}

function renderTeacherDoubts() {
  const allEl = document.getElementById('teacher-doubts-list');
  const pendingEl = document.getElementById('teacher-pending-doubts');

  const renderList = (data) => data.map((d,i) => `
    <div class="doubt-item">
      <div class="doubt-meta"><strong>${d.student}</strong> · ${d.course} · ${d.date}</div>
      <div class="doubt-q">${d.question}</div>
      ${d.answered
        ? `<div class="doubt-answer"><div class="doubt-answer-label">Your Answer</div>${d.answer}</div>`
        : `<button class="btn btn-primary btn-sm" style="margin-top:10px" onclick="openDoubtAnswer(${i})">Answer This</button>`}
    </div>
  `).join('');

  if (allEl) allEl.innerHTML = renderList(teacherDoubts);
  if (pendingEl) pendingEl.innerHTML = renderList(teacherDoubts.filter(d=>!d.answered).slice(0,3));
}

function openDoubtAnswer(idx) {
  activeDoubtIndex = idx;
  document.getElementById('doubt-question-preview').textContent = teacherDoubts[idx].question;
  document.getElementById('doubt-meta-preview').textContent = `${teacherDoubts[idx].student} · ${teacherDoubts[idx].course}`;
  openModal('answer-doubt-modal');
}

function saveDoubtAnswer() {
  const ans = document.getElementById('doubt-answer-text').value;
  if (!ans.trim()) { toast('Please write an answer.'); return; }
  teacherDoubts[activeDoubtIndex].answered = true;
  teacherDoubts[activeDoubtIndex].answer = ans;
  renderTeacherDoubts();
  closeModal('answer-doubt-modal');
  document.getElementById('doubt-answer-text').value = '';
  toast('Answer posted successfully!');
}

function addNewCourse() {
  const title = document.getElementById('new-course-title').value;
  const desc = document.getElementById('new-course-desc').value;
  const skillsRaw = document.getElementById('new-course-skills').value;
  const category = document.getElementById('new-course-category').value;
  if (!title.trim()) { toast('Please enter a course title.'); return; }
  const newCourse = {
    id: courses.length+1, title, teacher: currentUser.name,
    institute: 'My Institute', progress: 0,
    emoji: EMOJIS[Math.floor(Math.random()*EMOJIS.length)],
    banner: Math.floor(Math.random()*BANNERS.length),
    category, desc: desc || 'A new course.',
    skills: skillsRaw ? skillsRaw.split(',').map(s=>s.trim()).filter(Boolean) : ['Skill 1'],
    assignments: [], tests: [], doubts: []
  };
  courses.push(newCourse);
  renderTeacherCourses();
  closeModal('add-course-modal');
  ['new-course-title','new-course-desc','new-course-skills'].forEach(id => document.getElementById(id).value = '');
  toast(`Course "${title}" created!`);
}
