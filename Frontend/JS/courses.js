// =====================================================
//  STUDENT: COURSES
// =====================================================
function renderCourseGrid() {
  const grid = document.getElementById('courses-grid');
  grid.innerHTML = courses.map(c => `
    <div class="course-card" onclick="openCourse(${c.id})">
      <div class="course-banner" style="background:${BANNERS[c.banner]}">
        <span class="course-banner-emoji">${c.emoji}</span>
      </div>
      <div class="course-card-body">
        <div class="course-title">${c.title}</div>
        <div class="course-teacher">${c.teacher} · ${c.institute}</div>
        <div class="progress-bar-wrap">
          <div class="progress-bar-label"><span>Progress</span><span>${c.progress}%</span></div>
          <div class="progress-bar-track">
            <div class="progress-bar-fill" style="width:${c.progress}%;background:var(--teal)"></div>
          </div>
        </div>
        <div class="course-skills">
          ${c.skills.slice(0,4).map(s=>`<span class="skill-chip">${s}</span>`).join('')}
          ${c.skills.length > 4 ? `<span class="skill-chip">+${c.skills.length-4}</span>` : ''}
        </div>
      </div>
      <div class="course-card-footer">
        <span class="badge badge-teal">${c.category}</span>
        <span style="font-size:12px;color:var(--slate);font-weight:600">${c.assignments.filter(a=>a.status==='pending').length} pending</span>
      </div>
    </div>
  `).join('');
}

function renderContinueLearning() {
  const el = document.getElementById('continue-learning-list');
  const recent = courses.slice(0,3);
  el.innerHTML = recent.map(c => `
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;cursor:pointer" onclick="openCourse(${c.id})">
      <div style="width:40px;height:40px;border-radius:10px;background:${BANNERS[c.banner]};display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0">${c.emoji}</div>
      <div style="flex:1;min-width:0">
        <div style="font-size:13.5px;font-weight:700;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${c.title}</div>
        <div class="progress-bar-wrap" style="margin-bottom:0;margin-top:5px">
          <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${c.progress}%;background:var(--teal)"></div></div>
        </div>
      </div>
      <div style="font-size:12px;font-weight:700;color:var(--teal);flex-shrink:0">${c.progress}%</div>
    </div>
  `).join('');
}

function openCourse(courseId) {
  const c = courses.find(x=>x.id===courseId);
  if (!c) return;
  navTo('course-detail');
  document.getElementById('topbar-title').textContent = c.title;
  renderCourseDetail(c);
}

function renderCourseDetail(c) {
  const el = document.getElementById('course-detail-content');
  el.innerHTML = `
    <div class="card" style="margin-bottom:20px">
      <div style="height:160px;background:${BANNERS[c.banner]};border-radius:var(--radius) var(--radius) 0 0;display:flex;align-items:center;justify-content:center;font-size:72px">${c.emoji}</div>
      <div class="card-body">
        <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:16px;flex-wrap:wrap">
          <div>
            <h2 style="font-family:'Outfit',sans-serif;font-size:24px;font-weight:800">${c.title}</h2>
            <div style="font-size:13px;color:var(--slate);margin-top:4px">${c.teacher} · ${c.institute}</div>
            <p style="font-size:14px;color:var(--slate2);margin-top:10px;max-width:560px;line-height:1.7">${c.desc}</p>
          </div>
          <div style="min-width:160px">
            <div style="font-size:12px;font-weight:700;color:var(--slate);margin-bottom:6px;text-transform:uppercase;letter-spacing:.4px">Your Progress</div>
            <div style="font-family:'Outfit',sans-serif;font-size:36px;font-weight:800;color:var(--teal)">${c.progress}%</div>
            <div class="progress-bar-track" style="margin-top:6px;height:8px">
              <div class="progress-bar-fill" style="width:${c.progress}%;background:var(--teal)"></div>
            </div>
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:16px">
          <span style="font-size:12px;font-weight:700;color:var(--slate);margin-right:4px">Skills:</span>
          ${c.skills.map(s=>`<span class="skill-chip">${s}</span>`).join('')}
        </div>
      </div>
    </div>

    <div class="section-tabs" id="course-tabs-${c.id}">
      <button class="section-tab active" onclick="switchTab(${c.id},'content',this)">📚 Content</button>
      <button class="section-tab" onclick="switchTab(${c.id},'assignments',this)">📝 Assignments</button>
      <button class="section-tab" onclick="switchTab(${c.id},'tests',this)">🧪 Tests</button>
      <button class="section-tab" onclick="switchTab(${c.id},'doubts',this)">💬 Doubts</button>
    </div>

    <!-- Content Tab -->
    <div class="tab-panel active" id="tab-${c.id}-content">
      <div class="card">
        <div class="card-header"><span class="card-title">Course Curriculum</span></div>
        <div class="card-body">
          ${['Introduction & Setup','Core Concepts Deep Dive','Hands-on Projects','Advanced Techniques','Final Project'].map((topic,i)=>`
            <div style="display:flex;align-items:center;gap:14px;padding:12px 0;border-bottom:1px solid var(--border);${i===4?'border-bottom:none':''}">
              <div style="width:32px;height:32px;border-radius:50%;background:${i < Math.ceil(c.progress/20) ? 'var(--teal)' : 'var(--chalk)'};display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:800;color:${i < Math.ceil(c.progress/20) ? 'var(--navy)' : 'var(--slate)'};flex-shrink:0">${i < Math.ceil(c.progress/20) ? '✓' : i+1}</div>
              <div style="flex:1">
                <div style="font-size:14px;font-weight:600;color:${i < Math.ceil(c.progress/20) ? 'var(--slate2)' : 'var(--text)'};${i < Math.ceil(c.progress/20) ? 'text-decoration:line-through' : ''}">${topic}</div>
                <div style="font-size:12px;color:var(--slate);margin-top:2px">${['2 videos, 1 quiz','3 videos, 1 assignment','4 videos, 2 assignments','3 videos, 1 quiz','1 project'][i]}</div>
              </div>
              <span class="badge ${i < Math.ceil(c.progress/20) ? 'badge-teal' : i===Math.ceil(c.progress/20) ? 'badge-amber' : 'badge-navy'}">${i < Math.ceil(c.progress/20) ? 'Done' : i===Math.ceil(c.progress/20) ? 'In Progress' : 'Locked'}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>

    <!-- Assignments Tab -->
    <div class="tab-panel" id="tab-${c.id}-assignments">
      ${c.assignments.length === 0 ? `<div class="empty-state"><div class="empty-state-icon">📭</div><div class="empty-state-title">No assignments yet</div><div class="empty-state-desc">Your teacher hasn't posted any assignments for this course yet.</div></div>` :
      c.assignments.map(a => `
        <div class="assignment-item">
          <div class="assignment-icon"><svg viewBox="0 0 24 24"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg></div>
          <div style="flex:1">
            <div style="font-size:14px;font-weight:700;color:var(--text)">${a.title}</div>
            <div class="assignment-meta">Due: ${a.due}</div>
            ${a.score !== null ? `<div style="margin-top:6px;font-size:13px;font-weight:600;color:var(--teal)">Score: ${a.score}/100 &nbsp;·&nbsp; <span style="color:var(--slate2);font-weight:400">${a.feedback}</span></div>` : ''}
            <div class="assignment-actions">
              ${a.status === 'not-started' ? `<button class="btn btn-primary btn-sm" onclick="toast('Assignment opened!')">Start Assignment</button>` : ''}
              ${a.status === 'pending' ? `<button class="btn btn-amber btn-sm" onclick="toast('Submission uploaded!')">Submit Work</button>` : ''}
              ${a.status === 'submitted' ? `<span class="badge badge-teal">✓ Submitted & Graded</span>` : ''}
            </div>
          </div>
          <span class="badge ${a.status==='submitted'?'badge-teal':a.status==='pending'?'badge-amber':'badge-navy'}">${a.status==='submitted'?'Graded':a.status==='pending'?'Submitted':'Not Started'}</span>
        </div>
      `).join('')}
    </div>

    <!-- Tests Tab -->
    <div class="tab-panel" id="tab-${c.id}-tests">
      ${c.tests.length === 0 ? `<div class="empty-state"><div class="empty-state-icon">🧪</div><div class="empty-state-title">No tests yet</div><div class="empty-state-desc">Tests will appear here once your teacher posts them.</div></div>` :
      c.tests.map(t => `
        <div class="assignment-item">
          <div class="assignment-icon" style="background:rgba(124,111,255,.1)"><svg viewBox="0 0 24 24" fill="#7C6FFF"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg></div>
          <div style="flex:1">
            <div style="font-size:14px;font-weight:700;color:var(--text)">${t.title}</div>
            <div class="assignment-meta">Date: ${t.date}</div>
            ${t.score !== null ? `
              <div style="margin-top:8px">
                <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;margin-bottom:4px"><span>Score</span><span style="color:${t.score>=75?'var(--teal)':'var(--rose)'}">${t.score}/${t.total}</span></div>
                <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${t.score}%;background:${t.score>=75?'var(--teal)':'var(--rose)'}"></div></div>
              </div>` : '<div style="margin-top:6px"><button class="btn btn-primary btn-sm" onclick="toast(\'Test started! Good luck!\')">Take Test</button></div>'}
          </div>
          <span class="badge ${t.score!==null?'badge-teal':'badge-amber'}">${t.score!==null?'Completed':'Upcoming'}</span>
        </div>
      `).join('')}
    </div>

    <!-- Doubts Tab -->
    <div class="tab-panel" id="tab-${c.id}-doubts">
      <div style="display:flex;justify-content:flex-end;margin-bottom:16px">
        <button class="btn btn-primary btn-sm" onclick="document.getElementById('doubt-course-select').value='${c.title}';openModal('ask-doubt-modal')">+ Ask a Doubt</button>
      </div>
      ${c.doubts.length === 0 ? `<div class="empty-state"><div class="empty-state-icon">💬</div><div class="empty-state-title">No doubts yet</div><div class="empty-state-desc">Ask your first question and your teacher will respond shortly.</div></div>` :
      c.doubts.map(d => `
        <div class="doubt-item">
          <div class="doubt-meta">${d.student} asked</div>
          <div class="doubt-q">${d.question}</div>
          ${d.answered ? `<div class="doubt-answer"><div class="doubt-answer-label">Teacher's Answer</div>${d.answer}</div>` : `<span class="badge badge-amber">⏳ Awaiting answer</span>`}
        </div>
      `).join('')}
    </div>
  `;
}

function switchTab(courseId, tab, btn) {
  const container = document.getElementById(`course-tabs-${courseId}`);
  container.querySelectorAll('.section-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll(`[id^="tab-${courseId}-"]`).forEach(p => p.classList.remove('active'));
  document.getElementById(`tab-${courseId}-${tab}`).classList.add('active');
}

// =====================================================
//  STUDENT: DOUBTS
// =====================================================
function renderAllDoubts() {
  const el = document.getElementById('all-doubts-list');
  if (allDoubts.length === 0) {
    el.innerHTML = `<div class="empty-state"><div class="empty-state-icon">💬</div><div class="empty-state-title">No doubts yet</div><div class="empty-state-desc">Ask a question in any course and it will appear here.</div></div>`;
    return;
  }
  el.innerHTML = allDoubts.map(d => `
    <div class="doubt-item">
      <div class="doubt-meta" style="display:flex;gap:8px;align-items:center"><span class="badge badge-purple">${d.course}</span> · You asked</div>
      <div class="doubt-q">${d.question}</div>
      ${d.answered ? `<div class="doubt-answer"><div class="doubt-answer-label">Teacher's Answer</div>${d.answer}</div>` : `<span class="badge badge-amber">⏳ Awaiting answer</span>`}
    </div>
  `).join('');
}

function submitDoubt() {
  const text = document.getElementById('doubt-text').value;
  const course = document.getElementById('doubt-course-select').value;
  if (!text.trim()) { toast('Please write your question.'); return; }
  allDoubts.push({ id: Date.now(), courseId:1, student:'You', question:text, answer:null, answered:false, course });
  renderAllDoubts();
  closeModal('ask-doubt-modal');
  document.getElementById('doubt-text').value = '';
  toast('Doubt submitted! Your teacher will respond soon.');
}
