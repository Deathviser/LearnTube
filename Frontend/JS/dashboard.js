// =====================================================
//  STATE & CONSTANTS
// =====================================================
let currentUser = null;
let currentRole = 'student';
let signupRole = 'student';
let currentPage = '';
let activeDoubtIndex = null;
let activeSubmissionIndex = null;
let activeIssueIndex = null;
let previousPage = '';

const COLORS = {
  student: '#00C9A7', teacher: '#7C6FFF', admin: '#F5A623'
};

const EMOJIS = ['🧠','⚛️','🐍','📊','🎨','🔬','📐','💻','🌐','🤖'];
const BANNERS = [
  'linear-gradient(135deg,#0F2D2A,#0D3B30)',
  'linear-gradient(135deg,#1A1040,#2D1B6E)',
  'linear-gradient(135deg,#2B1A00,#5C3800)',
  'linear-gradient(135deg,#1A0A2E,#3D1A6E)',
  'linear-gradient(135deg,#0D2035,#1A3F5C)',
];

// =====================================================
//  ICONS
// =====================================================
function iconHome() { return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`; }
function iconBook() { return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/></svg>`; }
function iconMsg() { return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>`; }
function iconUser() { return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`; }
function iconCheck() { return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>`; }
function iconAlert() { return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`; }
