import { useState, useEffect } from "react";

// ─── Design tokens ───────────────────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --ink: #0d0d0d;
    --paper: #f5f0e8;
    --cream: #ede8dc;
    --accent: #e8500a;
    --accent2: #2563d4;
    --muted: #7a7570;
    --border: #d4cfc6;
    --success: #1a7a4a;
    --warning: #b87800;
    --radius: 4px;
    --font-head: 'Syne', sans-serif;
    --font-body: 'DM Sans', sans-serif;
  }

  html { font-size: 16px; }

  body {
    background: var(--paper);
    color: var(--ink);
    font-family: var(--font-body);
    font-weight: 400;
    line-height: 1.6;
    min-height: 100vh;
  }

  /* ─── Layout ─── */
  .app { display: flex; min-height: 100vh; }

  .sidebar {
    width: 240px;
    min-height: 100vh;
    background: var(--ink);
    color: var(--paper);
    display: flex;
    flex-direction: column;
    position: fixed;
    left: 0; top: 0; bottom: 0;
    z-index: 100;
    border-right: 2px solid var(--accent);
  }

  .sidebar-logo {
    padding: 28px 24px 20px;
    border-bottom: 1px solid #2a2a2a;
  }

  .logo-mark {
    font-family: var(--font-head);
    font-size: 1.7rem;
    font-weight: 800;
    letter-spacing: -1px;
    color: var(--paper);
  }

  .logo-mark span { color: var(--accent); }

  .logo-sub {
    font-size: 0.65rem;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: var(--muted);
    margin-top: 2px;
  }

  .sidebar-role {
    margin: 16px 16px 0;
    background: #1e1e1e;
    border: 1px solid #2a2a2a;
    border-radius: var(--radius);
    padding: 10px 14px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .role-dot {
    width: 8px; height: 8px;
    border-radius: 50%;
    background: var(--accent);
    flex-shrink: 0;
  }

  .role-text {
    font-size: 0.72rem;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: #aaa;
  }

  .sidebar-nav {
    flex: 1;
    padding: 20px 0;
    overflow-y: auto;
  }

  .nav-section-label {
    font-size: 0.6rem;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: #444;
    padding: 12px 24px 6px;
  }

  .nav-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 24px;
    cursor: pointer;
    font-size: 0.88rem;
    color: #888;
    border-left: 2px solid transparent;
    transition: all 0.15s;
    font-weight: 400;
  }

  .nav-item:hover { color: var(--paper); background: #1a1a1a; }
  .nav-item.active { color: var(--paper); border-left-color: var(--accent); background: #1a1a1a; font-weight: 500; }

  .nav-icon { font-size: 1rem; width: 20px; text-align: center; flex-shrink: 0; }

  .sidebar-footer {
    padding: 16px;
    border-top: 1px solid #1a1a1a;
  }

  .logout-btn {
    width: 100%;
    padding: 9px 14px;
    background: transparent;
    border: 1px solid #2a2a2a;
    border-radius: var(--radius);
    color: #666;
    font-family: var(--font-body);
    font-size: 0.8rem;
    cursor: pointer;
    transition: all 0.15s;
    letter-spacing: 0.5px;
    text-align: left;
    display: flex; align-items: center; gap: 8px;
  }

  .logout-btn:hover { background: #1a1a1a; color: #999; }

  /* ─── Main ─── */
  .main {
    margin-left: 240px;
    flex: 1;
    min-height: 100vh;
  }

  .topbar {
    background: var(--paper);
    border-bottom: 1px solid var(--border);
    padding: 0 40px;
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: sticky;
    top: 0;
    z-index: 50;
  }

  .topbar-title {
    font-family: var(--font-head);
    font-size: 1rem;
    font-weight: 700;
    letter-spacing: -0.3px;
  }

  .topbar-right {
    display: flex;
    align-items: center;
    gap: 20px;
  }

  .avatar {
    width: 34px; height: 34px;
    border-radius: 50%;
    background: var(--ink);
    color: var(--paper);
    display: flex; align-items: center; justify-content: center;
    font-size: 0.75rem;
    font-family: var(--font-head);
    font-weight: 700;
    cursor: pointer;
  }

  .content { padding: 36px 40px; max-width: 1100px; }

  /* ─── Auth Pages ─── */
  .auth-wrap {
    min-height: 100vh;
    display: grid;
    grid-template-columns: 1fr 1fr;
    background: var(--ink);
  }

  .auth-left {
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 60px 56px;
    background: var(--ink);
    position: relative;
    overflow: hidden;
  }

  .auth-left::before {
    content: '';
    position: absolute;
    width: 420px; height: 420px;
    border-radius: 50%;
    border: 1px solid #1e1e1e;
    top: -100px; right: -100px;
  }

  .auth-left::after {
    content: '';
    position: absolute;
    width: 280px; height: 280px;
    border-radius: 50%;
    border: 1px solid #1e1e1e;
    bottom: -60px; left: -60px;
  }

  .auth-brand {
    font-family: var(--font-head);
    font-size: 3rem;
    font-weight: 800;
    color: var(--paper);
    letter-spacing: -2px;
    line-height: 1;
    margin-bottom: 16px;
    position: relative; z-index: 1;
  }

  .auth-brand span { color: var(--accent); }

  .auth-tagline {
    color: #555;
    font-size: 1rem;
    line-height: 1.7;
    position: relative; z-index: 1;
    max-width: 300px;
  }

  .auth-stats {
    margin-top: 48px;
    display: flex;
    gap: 32px;
    position: relative; z-index: 1;
  }

  .auth-stat-num {
    font-family: var(--font-head);
    font-size: 1.6rem;
    font-weight: 800;
    color: var(--paper);
  }

  .auth-stat-label { font-size: 0.72rem; color: #444; letter-spacing: 1px; text-transform: uppercase; margin-top: 2px; }

  .auth-right {
    background: var(--paper);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 60px 56px;
  }

  .auth-form-wrap { width: 100%; max-width: 380px; }

  .auth-form-title {
    font-family: var(--font-head);
    font-size: 1.6rem;
    font-weight: 800;
    letter-spacing: -0.5px;
    margin-bottom: 6px;
  }

  .auth-form-sub { color: var(--muted); font-size: 0.88rem; margin-bottom: 32px; }

  /* ─── Form elements ─── */
  .form-group { margin-bottom: 18px; }

  .form-label {
    display: block;
    font-size: 0.72rem;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 6px;
    font-weight: 500;
  }

  .form-input, .form-select, .form-textarea {
    width: 100%;
    padding: 11px 14px;
    background: var(--cream);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    font-family: var(--font-body);
    font-size: 0.92rem;
    color: var(--ink);
    transition: border-color 0.15s, box-shadow 0.15s;
    outline: none;
    appearance: none;
  }

  .form-input:focus, .form-select:focus, .form-textarea:focus {
    border-color: var(--ink);
    box-shadow: 0 0 0 3px rgba(13,13,13,0.06);
  }

  .form-textarea { resize: vertical; min-height: 100px; }

  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }

  /* ─── Buttons ─── */
  .btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 10px 20px;
    border-radius: var(--radius);
    font-family: var(--font-body);
    font-size: 0.88rem;
    font-weight: 500;
    cursor: pointer;
    border: none;
    transition: all 0.15s;
    letter-spacing: 0.2px;
    white-space: nowrap;
  }

  .btn-primary {
    background: var(--ink);
    color: var(--paper);
  }
  .btn-primary:hover { background: #222; }

  .btn-accent {
    background: var(--accent);
    color: #fff;
  }
  .btn-accent:hover { background: #c43c00; }

  .btn-ghost {
    background: transparent;
    color: var(--ink);
    border: 1px solid var(--border);
  }
  .btn-ghost:hover { background: var(--cream); }

  .btn-full { width: 100%; justify-content: center; }

  .btn-lg { padding: 12px 24px; font-size: 0.95rem; }

  .btn-sm { padding: 6px 12px; font-size: 0.78rem; }

  /* ─── Cards ─── */
  .card {
    background: #fff;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 24px;
    transition: box-shadow 0.15s;
  }
  .card:hover { box-shadow: 0 4px 20px rgba(0,0,0,0.06); }

  .card-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 16px; }

  .card-title {
    font-family: var(--font-head);
    font-size: 1.05rem;
    font-weight: 700;
    letter-spacing: -0.2px;
    margin-bottom: 6px;
  }

  .card-meta { display: flex; gap: 14px; align-items: center; margin-bottom: 12px; flex-wrap: wrap; }

  .meta-chip {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 0.75rem;
    color: var(--muted);
    background: var(--cream);
    padding: 3px 10px;
    border-radius: 20px;
    border: 1px solid var(--border);
  }

  .card-desc {
    font-size: 0.87rem;
    color: var(--muted);
    line-height: 1.7;
    margin-bottom: 16px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .card-footer { display: flex; justify-content: space-between; align-items: center; }

  /* ─── Status Badges ─── */
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 3px 10px;
    border-radius: 20px;
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.5px;
    text-transform: uppercase;
  }

  .badge::before { content: ''; width: 5px; height: 5px; border-radius: 50%; background: currentColor; }

  .badge-applied { background: #dbeafe; color: #1d4ed8; }
  .badge-shortlisted { background: #fef3c7; color: #92400e; }
  .badge-interview { background: #fed7aa; color: #9a3412; }
  .badge-hired { background: #d1fae5; color: #065f46; }
  .badge-rejected { background: #fee2e2; color: #991b1b; }
  .badge-open { background: #d1fae5; color: #065f46; }
  .badge-closed { background: #f3f4f6; color: #6b7280; }
  .badge-scheduled { background: #e0e7ff; color: #3730a3; }
  .badge-completed { background: #d1fae5; color: #065f46; }
  .badge-cancelled { background: #fee2e2; color: #991b1b; }

  /* ─── Page header ─── */
  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 28px;
  }

  .page-title {
    font-family: var(--font-head);
    font-size: 1.75rem;
    font-weight: 800;
    letter-spacing: -0.8px;
    line-height: 1.1;
  }

  .page-sub { color: var(--muted); font-size: 0.88rem; margin-top: 4px; }

  /* ─── Filters bar ─── */
  .filter-bar {
    display: flex;
    gap: 12px;
    margin-bottom: 24px;
    flex-wrap: wrap;
  }

  .filter-input {
    flex: 1;
    min-width: 180px;
    padding: 9px 14px;
    background: #fff;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    font-family: var(--font-body);
    font-size: 0.88rem;
    color: var(--ink);
    outline: none;
  }

  .filter-input:focus { border-color: var(--ink); }

  /* ─── Table ─── */
  .table-wrap {
    background: #fff;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    overflow: hidden;
  }

  table { width: 100%; border-collapse: collapse; }

  th {
    background: var(--cream);
    font-size: 0.68rem;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: var(--muted);
    font-weight: 600;
    padding: 12px 16px;
    text-align: left;
    border-bottom: 1px solid var(--border);
  }

  td {
    padding: 13px 16px;
    font-size: 0.88rem;
    border-bottom: 1px solid var(--border);
    vertical-align: middle;
  }

  tr:last-child td { border-bottom: none; }
  tr:hover td { background: var(--cream); }

  /* ─── Stat cards ─── */
  .stats-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 28px; }

  .stat-card {
    background: #fff;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 20px 24px;
  }

  .stat-label { font-size: 0.7rem; letter-spacing: 2px; text-transform: uppercase; color: var(--muted); margin-bottom: 8px; }

  .stat-value {
    font-family: var(--font-head);
    font-size: 2rem;
    font-weight: 800;
    letter-spacing: -1px;
    color: var(--ink);
    line-height: 1;
  }

  .stat-sub { font-size: 0.78rem; color: var(--muted); margin-top: 4px; }

  /* ─── Modal ─── */
  .modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.5);
    z-index: 200;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
  }

  .modal {
    background: var(--paper);
    border-radius: var(--radius);
    padding: 32px;
    width: 100%;
    max-width: 520px;
    max-height: 90vh;
    overflow-y: auto;
    border: 1px solid var(--border);
  }

  .modal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }

  .modal-title {
    font-family: var(--font-head);
    font-size: 1.2rem;
    font-weight: 800;
    letter-spacing: -0.3px;
  }

  .modal-close {
    width: 32px; height: 32px;
    display: flex; align-items: center; justify-content: center;
    background: var(--cream);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    cursor: pointer;
    font-size: 1rem;
    color: var(--muted);
  }

  .modal-close:hover { background: var(--border); color: var(--ink); }

  /* ─── Empty state ─── */
  .empty {
    text-align: center;
    padding: 60px 20px;
    color: var(--muted);
  }

  .empty-icon { font-size: 2.5rem; margin-bottom: 12px; }
  .empty-title { font-family: var(--font-head); font-size: 1.1rem; font-weight: 700; color: var(--ink); margin-bottom: 6px; }
  .empty-sub { font-size: 0.87rem; }

  /* ─── Tab pills ─── */
  .tabs { display: flex; gap: 4px; margin-bottom: 24px; background: var(--cream); border: 1px solid var(--border); border-radius: var(--radius); padding: 4px; width: fit-content; }

  .tab {
    padding: 7px 16px;
    font-size: 0.82rem;
    font-weight: 500;
    cursor: pointer;
    border-radius: 2px;
    border: none;
    background: transparent;
    color: var(--muted);
    font-family: var(--font-body);
    transition: all 0.12s;
  }

  .tab.active { background: var(--ink); color: var(--paper); }

  /* ─── Auth toggle ─── */
  .auth-toggle { text-align: center; margin-top: 20px; font-size: 0.85rem; color: var(--muted); }
  .auth-toggle a { color: var(--accent); cursor: pointer; text-decoration: none; font-weight: 500; }
  .auth-toggle a:hover { text-decoration: underline; }

  /* ─── Divider ─── */
  .divider { border: none; border-top: 1px solid var(--border); margin: 20px 0; }

  /* ─── Saved heart ─── */
  .heart-btn {
    background: none;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    width: 34px; height: 34px;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer;
    font-size: 1rem;
    transition: all 0.15s;
    color: var(--muted);
    flex-shrink: 0;
  }

  .heart-btn:hover { background: #fee2e2; border-color: #fca5a5; color: #ef4444; }
  .heart-btn.saved { background: #fee2e2; border-color: #fca5a5; color: #ef4444; }

  /* ─── Alert/toast ─── */
  .toast {
    position: fixed;
    bottom: 24px; right: 24px;
    background: var(--ink);
    color: var(--paper);
    padding: 12px 20px;
    border-radius: var(--radius);
    font-size: 0.88rem;
    z-index: 300;
    border-left: 3px solid var(--accent);
    animation: slideIn 0.2s ease;
    max-width: 320px;
  }

  @keyframes slideIn { from { transform: translateX(40px); opacity: 0; } to { transform: none; opacity: 1; } }

  /* ─── Select status dropdown ─── */
  .status-select {
    padding: 4px 8px;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    font-family: var(--font-body);
    font-size: 0.78rem;
    background: var(--cream);
    cursor: pointer;
    outline: none;
    color: var(--ink);
  }

  /* ─── Chip group ─── */
  .chip-group { display: flex; gap: 8px; flex-wrap: wrap; }
  .chip {
    padding: 5px 12px;
    border-radius: 20px;
    border: 1px solid var(--border);
    font-size: 0.75rem;
    cursor: pointer;
    background: #fff;
    color: var(--muted);
    transition: all 0.12s;
  }
  .chip:hover, .chip.active { background: var(--ink); color: var(--paper); border-color: var(--ink); }

  /* ─── Responsive ─── */
  @media (max-width: 900px) {
    .sidebar { transform: translateX(-100%); }
    .main { margin-left: 0; }
    .stats-row { grid-template-columns: 1fr 1fr; }
  }

  @media (max-width: 600px) {
    .auth-wrap { grid-template-columns: 1fr; }
    .auth-left { display: none; }
    .content { padding: 24px 20px; }
    .stats-row { grid-template-columns: 1fr 1fr; }
  }
`;

// ─── Mock Data ─────────────────────────────────────────────────────────────
const MOCK_JOBS = [
  { id: 1, title: "Senior React Developer", description: "Join our product team to build modern web applications using React, TypeScript and GraphQL. You'll work closely with design and backend teams.", location: "Bangalore, IN", salaryRange: "₹18–25 LPA", status: "OPEN", employer: "TechCorp Pvt Ltd", postedDate: "2 days ago" },
  { id: 2, title: "Backend Engineer – Spring Boot", description: "Design and build scalable microservices. Experience with Spring Boot, Kafka, and PostgreSQL required. Remote-friendly role.", location: "Hyderabad, IN", salaryRange: "₹15–22 LPA", status: "OPEN", employer: "Infosys Digital", postedDate: "5 days ago" },
  { id: 3, title: "UI/UX Designer", description: "Create beautiful, user-centric designs for our SaaS platform. Figma expert with a strong portfolio required.", location: "Remote", salaryRange: "₹10–16 LPA", status: "OPEN", employer: "DesignHub", postedDate: "1 week ago" },
  { id: 4, title: "DevOps Engineer", description: "Manage CI/CD pipelines, cloud infrastructure (AWS), and container orchestration with Kubernetes.", location: "Mumbai, IN", salaryRange: "₹20–28 LPA", status: "OPEN", employer: "CloudBase Inc", postedDate: "3 days ago" },
  { id: 5, title: "Data Scientist", description: "Build ML models to power our recommendation engine. Python, PyTorch and experience with large datasets essential.", location: "Pune, IN", salaryRange: "₹22–32 LPA", status: "CLOSED", employer: "DataDriven Co", postedDate: "2 weeks ago" },
  { id: 6, title: "Product Manager", description: "Own the roadmap for our enterprise product suite. 4+ years of PM experience, strong analytical skills needed.", location: "Delhi, IN", salaryRange: "₹25–35 LPA", status: "OPEN", employer: "StartupX", postedDate: "1 day ago" },
];

const MOCK_APPLICATIONS = [
  { id: 1, candidate: "Arjun Mehta", job: "Senior React Developer", applyDate: "Mar 07, 2026", status: "SHORTLISTED", coverLetter: "I have 5 years of React experience and have led several large-scale applications..." },
  { id: 2, candidate: "Priya Sharma", job: "Backend Engineer – Spring Boot", applyDate: "Mar 06, 2026", status: "APPLIED", coverLetter: "Spring Boot has been my primary framework for the past 3 years, working on microservices..." },
  { id: 3, candidate: "Rahul Verma", job: "Senior React Developer", applyDate: "Mar 05, 2026", status: "INTERVIEW", coverLetter: "Full stack developer with strong frontend skills and a passion for clean code..." },
  { id: 4, candidate: "Sneha Nair", job: "UI/UX Designer", applyDate: "Mar 04, 2026", status: "HIRED", coverLetter: "4 years designing at product companies, Figma expert with a focus on accessibility..." },
  { id: 5, candidate: "Vivek Kumar", job: "DevOps Engineer", applyDate: "Mar 03, 2026", status: "REJECTED", coverLetter: "AWS certified with extensive Kubernetes experience across three production environments..." },
];

const MOCK_INTERVIEWS = [
  { id: 1, candidate: "Arjun Mehta", job: "Senior React Developer", scheduledDate: "Mar 12, 2026 · 10:00 AM", location: "Google Meet", status: "SCHEDULED" },
  { id: 2, candidate: "Rahul Verma", job: "Senior React Developer", scheduledDate: "Mar 10, 2026 · 2:00 PM", location: "Zoom", status: "COMPLETED" },
];

// ─── Helpers ────────────────────────────────────────────────────────────────
const getBadgeClass = (status) => {
  const map = {
    APPLIED: "badge-applied", SHORTLISTED: "badge-shortlisted",
    INTERVIEW: "badge-interview", HIRED: "badge-hired", REJECTED: "badge-rejected",
    OPEN: "badge-open", CLOSED: "badge-closed",
    SCHEDULED: "badge-scheduled", COMPLETED: "badge-completed", CANCELLED: "badge-cancelled",
  };
  return `badge ${map[status] || "badge-applied"}`;
};

// ─── Toast ───────────────────────────────────────────────────────────────────
function Toast({ msg, onClose }) {
  useEffect(() => { const t = setTimeout(onClose, 2800); return () => clearTimeout(t); }, []);
  if (!msg) return null;
  return <div className="toast">{msg}</div>;
}

// ─── Auth Pages ──────────────────────────────────────────────────────────────
function AuthPage({ onLogin }) {
  const [mode, setMode] = useState("login"); // login | register
  const [role, setRole] = useState("CANDIDATE");
  const [form, setForm] = useState({ username: "", password: "", email: "", confirmPassword: "" });

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handleSubmit = () => {
    if (!form.username || !form.password) return;
    onLogin({ username: form.username || "Demo User", role });
  };

  return (
    <div className="auth-wrap">
      <div className="auth-left">
        <div className="auth-brand">Hire<span>Me</span></div>
        <p className="auth-tagline">The modern recruitment platform built for speed, clarity, and results.</p>
        <div className="auth-stats">
          <div>
            <div className="auth-stat-num">2.4K</div>
            <div className="auth-stat-label">Open Roles</div>
          </div>
          <div>
            <div className="auth-stat-num">840</div>
            <div className="auth-stat-label">Companies</div>
          </div>
          <div>
            <div className="auth-stat-num">12K</div>
            <div className="auth-stat-label">Hired</div>
          </div>
        </div>
      </div>
      <div className="auth-right">
        <div className="auth-form-wrap">
          <div className="auth-form-title">{mode === "login" ? "Welcome back" : "Create account"}</div>
          <p className="auth-form-sub">{mode === "login" ? "Sign in to your account" : "Join HireMe today"}</p>

          <div className="form-group">
            <label className="form-label">Role</label>
            <div className="chip-group">
              {["CANDIDATE", "EMPLOYER", "RECRUITER"].map(r => (
                <button key={r} className={`chip ${role === r ? "active" : ""}`} onClick={() => setRole(r)}>{r}</button>
              ))}
            </div>
          </div>

          {mode === "register" && (
            <div className="form-group">
              <label className="form-label">Email</label>
              <input className="form-input" type="email" placeholder="you@email.com" value={form.email} onChange={set("email")} />
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Username</label>
            <input className="form-input" type="text" placeholder="Enter your username" value={form.username} onChange={set("username")} />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input className="form-input" type="password" placeholder="••••••••" value={form.password} onChange={set("password")} />
          </div>

          {mode === "register" && (
            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <input className="form-input" type="password" placeholder="••••••••" value={form.confirmPassword} onChange={set("confirmPassword")} />
            </div>
          )}

          <button className="btn btn-accent btn-full btn-lg" style={{ marginTop: 8 }} onClick={handleSubmit}>
            {mode === "login" ? "Sign In →" : "Create Account →"}
          </button>

          <div className="auth-toggle">
            {mode === "login" ? <>Don't have an account? <a onClick={() => setMode("register")}>Register</a></> : <>Already have an account? <a onClick={() => setMode("login")}>Sign In</a></>}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Candidate: Job Board ────────────────────────────────────────────────────
function JobListPage({ onApply, savedJobs, onToggleSave }) {
  const [titleFilter, setTitleFilter] = useState("");
  const [locFilter, setLocFilter] = useState("");

  const filtered = MOCK_JOBS.filter(j =>
    j.status === "OPEN" &&
    j.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
    j.location.toLowerCase().includes(locFilter.toLowerCase())
  );

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">Job Board</div>
          <div className="page-sub">{filtered.length} open positions available</div>
        </div>
      </div>

      <div className="filter-bar">
        <input className="filter-input" placeholder="🔍  Search by title…" value={titleFilter} onChange={e => setTitleFilter(e.target.value)} />
        <input className="filter-input" placeholder="📍  Filter by location…" value={locFilter} onChange={e => setLocFilter(e.target.value)} />
      </div>

      {filtered.length === 0 ? (
        <div className="empty"><div className="empty-icon">🔍</div><div className="empty-title">No jobs found</div><div className="empty-sub">Try adjusting your filters.</div></div>
      ) : (
        <div className="card-grid">
          {filtered.map(job => (
            <div className="card" key={job.id}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                <div className="card-title">{job.title}</div>
                <button className={`heart-btn ${savedJobs.includes(job.id) ? "saved" : ""}`} onClick={() => onToggleSave(job.id)}>
                  {savedJobs.includes(job.id) ? "♥" : "♡"}
                </button>
              </div>
              <div className="card-meta">
                <span className="meta-chip">🏢 {job.employer}</span>
                <span className="meta-chip">📍 {job.location}</span>
                <span className="meta-chip">💰 {job.salaryRange}</span>
              </div>
              <p className="card-desc">{job.description}</p>
              <div className="card-footer">
                <span style={{ fontSize: "0.75rem", color: "var(--muted)" }}>{job.postedDate}</span>
                <button className="btn btn-primary btn-sm" onClick={() => onApply(job)}>Apply →</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Candidate: Apply Modal ──────────────────────────────────────────────────
function ApplyModal({ job, onClose, onSubmit }) {
  const [cover, setCover] = useState("");
  if (!job) return null;

  return (
    <div className="modal-overlay" onClick={(e) => e.target.className === "modal-overlay" && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <div className="modal-title">Apply · {job.title}</div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div style={{ background: "var(--cream)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: "14px 16px", marginBottom: 20 }}>
          <div style={{ fontWeight: 600, fontSize: "0.92rem", marginBottom: 4 }}>{job.title}</div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <span className="meta-chip">🏢 {job.employer}</span>
            <span className="meta-chip">📍 {job.location}</span>
            <span className="meta-chip">💰 {job.salaryRange}</span>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Cover Letter</label>
          <textarea className="form-textarea" placeholder="Introduce yourself and explain why you're a great fit for this role…" value={cover} onChange={e => setCover(e.target.value)} style={{ minHeight: 160 }} />
        </div>

        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-accent" onClick={() => { onSubmit(job, cover); onClose(); }}>Submit Application →</button>
        </div>
      </div>
    </div>
  );
}

// ─── Candidate: My Applications ─────────────────────────────────────────────
function MyApplicationsPage({ applications }) {
  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">My Applications</div>
          <div className="page-sub">Track your application pipeline</div>
        </div>
      </div>

      {applications.length === 0 ? (
        <div className="empty"><div className="empty-icon">📋</div><div className="empty-title">No applications yet</div><div className="empty-sub">Browse jobs and apply to get started.</div></div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Job</th><th>Employer</th><th>Applied</th><th>Status</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 500 }}>{app.jobTitle}</td>
                  <td style={{ color: "var(--muted)" }}>{app.employer}</td>
                  <td style={{ color: "var(--muted)" }}>{app.date}</td>
                  <td><span className={getBadgeClass(app.status)}>{app.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// ─── Candidate: Saved Jobs ───────────────────────────────────────────────────
function SavedJobsPage({ savedIds, onToggleSave, onApply }) {
  const saved = MOCK_JOBS.filter(j => savedIds.includes(j.id));

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">Saved Jobs</div>
          <div className="page-sub">{saved.length} saved position{saved.length !== 1 ? "s" : ""}</div>
        </div>
      </div>

      {saved.length === 0 ? (
        <div className="empty"><div className="empty-icon">♡</div><div className="empty-title">No saved jobs</div><div className="empty-sub">Click the heart on a job listing to save it for later.</div></div>
      ) : (
        <div className="card-grid">
          {saved.map(job => (
            <div className="card" key={job.id}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                <div className="card-title">{job.title}</div>
                <button className="heart-btn saved" onClick={() => onToggleSave(job.id)}>♥</button>
              </div>
              <div className="card-meta">
                <span className="meta-chip">🏢 {job.employer}</span>
                <span className="meta-chip">📍 {job.location}</span>
              </div>
              <p className="card-desc">{job.description}</p>
              <div className="card-footer">
                <span className={getBadgeClass(job.status)}>{job.status}</span>
                <button className="btn btn-primary btn-sm" onClick={() => onApply(job)}>Apply →</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Employer: Post Job ──────────────────────────────────────────────────────
function PostJobPage({ onPost }) {
  const [form, setForm] = useState({ title: "", description: "", location: "", salaryRange: "" });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handleSubmit = () => {
    if (!form.title || !form.description) return;
    onPost(form);
    setForm({ title: "", description: "", location: "", salaryRange: "" });
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">Post a Job</div>
          <div className="page-sub">New listings default to OPEN status</div>
        </div>
      </div>

      <div className="card" style={{ maxWidth: 640 }}>
        <div className="form-group">
          <label className="form-label">Job Title *</label>
          <input className="form-input" placeholder="e.g. Senior React Developer" value={form.title} onChange={set("title")} />
        </div>
        <div className="form-group">
          <label className="form-label">Job Description *</label>
          <textarea className="form-textarea" placeholder="Describe the role, responsibilities, and requirements…" value={form.description} onChange={set("description")} style={{ minHeight: 140 }} />
        </div>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Location</label>
            <input className="form-input" placeholder="e.g. Bangalore, IN" value={form.location} onChange={set("location")} />
          </div>
          <div className="form-group">
            <label className="form-label">Salary Range</label>
            <input className="form-input" placeholder="e.g. ₹15–22 LPA" value={form.salaryRange} onChange={set("salaryRange")} />
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 8 }}>
          <button className="btn btn-accent btn-lg" onClick={handleSubmit}>Publish Job →</button>
        </div>
      </div>
    </div>
  );
}

// ─── Employer: My Postings ───────────────────────────────────────────────────
function EmployerPostingsPage({ extraJobs }) {
  const all = [...MOCK_JOBS.filter(j => j.employer === "TechCorp Pvt Ltd"), ...extraJobs];

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">My Postings</div>
          <div className="page-sub">{all.length} job listing{all.length !== 1 ? "s" : ""}</div>
        </div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Title</th><th>Location</th><th>Salary</th><th>Status</th><th>Posted</th></tr>
          </thead>
          <tbody>
            {all.map((j, i) => (
              <tr key={i}>
                <td style={{ fontWeight: 500 }}>{j.title}</td>
                <td style={{ color: "var(--muted)" }}>{j.location || "—"}</td>
                <td style={{ color: "var(--muted)" }}>{j.salaryRange || "—"}</td>
                <td><span className={getBadgeClass(j.status || "OPEN")}>{j.status || "OPEN"}</span></td>
                <td style={{ color: "var(--muted)" }}>{j.postedDate || "Just now"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Employer: Application Inbox ─────────────────────────────────────────────
function EmployerInboxPage() {
  const apps = MOCK_APPLICATIONS.filter(a => a.job === "Senior React Developer");

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">Application Inbox</div>
          <div className="page-sub">Senior React Developer · {apps.length} applicants</div>
        </div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Candidate</th><th>Applied</th><th>Status</th><th>Cover Letter</th></tr>
          </thead>
          <tbody>
            {apps.map(app => (
              <tr key={app.id}>
                <td style={{ fontWeight: 500 }}>{app.candidate}</td>
                <td style={{ color: "var(--muted)" }}>{app.applyDate}</td>
                <td><span className={getBadgeClass(app.status)}>{app.status}</span></td>
                <td style={{ color: "var(--muted)", maxWidth: 260, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{app.coverLetter}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Recruiter: Dashboard ────────────────────────────────────────────────────
const STATUS_FLOW = ["APPLIED", "SHORTLISTED", "INTERVIEW", "HIRED", "REJECTED"];

function RecruiterDashboard({ onSchedule }) {
  const [apps, setApps] = useState(MOCK_APPLICATIONS);

  const updateStatus = (id, newStatus) => {
    setApps(apps.map(a => a.id === id ? { ...a, status: newStatus } : a));
  };

  return (
    <div>
      <div className="stats-row">
        {[
          { label: "Total Applications", value: apps.length, sub: "across all jobs" },
          { label: "Shortlisted", value: apps.filter(a => a.status === "SHORTLISTED").length, sub: "ready for interview" },
          { label: "Interviews", value: apps.filter(a => a.status === "INTERVIEW").length, sub: "in progress" },
          { label: "Hired", value: apps.filter(a => a.status === "HIRED").length, sub: "this cycle" },
        ].map((s, i) => (
          <div className="stat-card" key={i}>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-sub">{s.sub}</div>
          </div>
        ))}
      </div>

      <div className="page-header">
        <div className="page-title">Recruiter Pipeline</div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Candidate</th><th>Job</th><th>Applied</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {apps.map(app => (
              <tr key={app.id}>
                <td style={{ fontWeight: 500 }}>{app.candidate}</td>
                <td style={{ color: "var(--muted)" }}>{app.job}</td>
                <td style={{ color: "var(--muted)" }}>{app.applyDate}</td>
                <td><span className={getBadgeClass(app.status)}>{app.status}</span></td>
                <td>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <select className="status-select" value={app.status} onChange={e => updateStatus(app.id, e.target.value)}>
                      {STATUS_FLOW.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    {(app.status === "SHORTLISTED" || app.status === "INTERVIEW") && (
                      <button className="btn btn-ghost btn-sm" onClick={() => onSchedule(app)}>📅 Schedule</button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Recruiter: Interview Schedule ────────────────────────────────────────────
function InterviewSchedulePage({ interviews, pendingApp, onScheduled, onClear }) {
  const [form, setForm] = useState({ date: "", location: "Google Meet" });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handleSchedule = () => {
    if (!form.date) return;
    onScheduled({ candidate: pendingApp.candidate, job: pendingApp.job, scheduledDate: form.date, location: form.location, status: "SCHEDULED" });
    setForm({ date: "", location: "Google Meet" });
    onClear();
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">Interviews</div>
          <div className="page-sub">Schedule and track interview sessions</div>
        </div>
      </div>

      {pendingApp && (
        <div className="card" style={{ maxWidth: 500, marginBottom: 28, borderLeft: "3px solid var(--accent2)" }}>
          <div className="modal-header" style={{ marginBottom: 16 }}>
            <div className="modal-title" style={{ fontSize: "1rem" }}>Schedule Interview · {pendingApp.candidate}</div>
            <button className="modal-close" onClick={onClear}>✕</button>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Date & Time</label>
              <input className="form-input" type="datetime-local" value={form.date} onChange={set("date")} />
            </div>
            <div className="form-group">
              <label className="form-label">Location</label>
              <input className="form-input" value={form.location} onChange={set("location")} />
            </div>
          </div>
          <button className="btn btn-accent" onClick={handleSchedule}>Confirm Schedule →</button>
        </div>
      )}

      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Candidate</th><th>Job</th><th>Date & Time</th><th>Location</th><th>Status</th></tr>
          </thead>
          <tbody>
            {interviews.map((iv, i) => (
              <tr key={i}>
                <td style={{ fontWeight: 500 }}>{iv.candidate}</td>
                <td style={{ color: "var(--muted)" }}>{iv.job}</td>
                <td>{iv.scheduledDate}</td>
                <td style={{ color: "var(--muted)" }}>{iv.location}</td>
                <td><span className={getBadgeClass(iv.status)}>{iv.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Sidebar Nav Config ───────────────────────────────────────────────────────
const NAV = {
  CANDIDATE: [
    { id: "jobs", label: "Browse Jobs", icon: "🔍" },
    { id: "my-apps", label: "My Applications", icon: "📋" },
    { id: "saved", label: "Saved Jobs", icon: "♡" },
  ],
  EMPLOYER: [
    { id: "post-job", label: "Post a Job", icon: "✏️" },
    { id: "my-postings", label: "My Postings", icon: "📌" },
    { id: "inbox", label: "Application Inbox", icon: "📥" },
  ],
  RECRUITER: [
    { id: "pipeline", label: "Pipeline", icon: "📊" },
    { id: "interviews", label: "Interviews", icon: "📅" },
  ],
};

// ─── App Shell ────────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState(null);
  const [applyTarget, setApplyTarget] = useState(null);
  const [myApps, setMyApps] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);
  const [employerJobs, setEmployerJobs] = useState([]);
  const [interviews, setInterviews] = useState(MOCK_INTERVIEWS);
  const [pendingInterview, setPendingInterview] = useState(null);
  const [toast, setToast] = useState("");

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(""), 3000); };

  const handleLogin = (u) => {
    setUser(u);
    const defaultPages = { CANDIDATE: "jobs", EMPLOYER: "post-job", RECRUITER: "pipeline" };
    setPage(defaultPages[u.role]);
  };

  const handleLogout = () => { setUser(null); setPage(null); };

  const handleApply = (job, cover) => {
    setMyApps([...myApps, { jobTitle: job.title, employer: job.employer, date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }), status: "APPLIED" }]);
    showToast(`✓ Applied to ${job.title}`);
  };

  const handleToggleSave = (id) => {
    setSavedJobs(savedJobs.includes(id) ? savedJobs.filter(x => x !== id) : [...savedJobs, id]);
    showToast(savedJobs.includes(id) ? "Removed from saved" : "✓ Job saved");
  };

  const handlePostJob = (form) => {
    setEmployerJobs([...employerJobs, { ...form, status: "OPEN", postedDate: "Just now" }]);
    showToast("✓ Job posted successfully");
    setPage("my-postings");
  };

  if (!user) return (
    <>
      <style>{css}</style>
      <AuthPage onLogin={handleLogin} />
    </>
  );

  const navItems = NAV[user.role] || [];
  const currentPage = page || navItems[0]?.id;

  const renderPage = () => {
    switch (currentPage) {
      case "jobs": return <JobListPage onApply={setApplyTarget} savedJobs={savedJobs} onToggleSave={handleToggleSave} />;
      case "my-apps": return <MyApplicationsPage applications={myApps} />;
      case "saved": return <SavedJobsPage savedIds={savedJobs} onToggleSave={handleToggleSave} onApply={setApplyTarget} />;
      case "post-job": return <PostJobPage onPost={handlePostJob} />;
      case "my-postings": return <EmployerPostingsPage extraJobs={employerJobs} />;
      case "inbox": return <EmployerInboxPage />;
      case "pipeline": return <RecruiterDashboard onSchedule={(app) => { setPendingInterview(app); setPage("interviews"); }} />;
      case "interviews": return <InterviewSchedulePage interviews={interviews} pendingApp={pendingInterview} onScheduled={(iv) => { setInterviews([...interviews, iv]); showToast("✓ Interview scheduled"); }} onClear={() => setPendingInterview(null)} />;
      default: return null;
    }
  };

  const pageTitles = { jobs: "Browse Jobs", "my-apps": "My Applications", saved: "Saved Jobs", "post-job": "Post a Job", "my-postings": "My Postings", inbox: "Application Inbox", pipeline: "Recruiter Pipeline", interviews: "Interview Schedule" };

  return (
    <>
      <style>{css}</style>
      <div className="app">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="sidebar-logo">
            <div className="logo-mark">Hire<span>Me</span></div>
            <div className="logo-sub">Job Portal</div>
          </div>

          <div className="sidebar-role">
            <div className="role-dot"></div>
            <div className="role-text">{user.role}</div>
          </div>

          <nav className="sidebar-nav">
            <div className="nav-section-label">Menu</div>
            {navItems.map(item => (
              <div key={item.id} className={`nav-item ${currentPage === item.id ? "active" : ""}`} onClick={() => setPage(item.id)}>
                <span className="nav-icon">{item.icon}</span>
                {item.label}
              </div>
            ))}
          </nav>

          <div className="sidebar-footer">
            <button className="logout-btn" onClick={handleLogout}>
              <span>↩</span> Sign out
            </button>
          </div>
        </aside>

        {/* Main */}
        <main className="main">
          <div className="topbar">
            <div className="topbar-title">{pageTitles[currentPage]}</div>
            <div className="topbar-right">
              <span style={{ fontSize: "0.82rem", color: "var(--muted)" }}>{user.username}</span>
              <div className="avatar">{user.username.slice(0, 2).toUpperCase()}</div>
            </div>
          </div>
          <div className="content">{renderPage()}</div>
        </main>
      </div>

      {applyTarget && <ApplyModal job={applyTarget} onClose={() => setApplyTarget(null)} onSubmit={handleApply} />}
      {toast && <Toast msg={toast} onClose={() => setToast("")} />}
    </>
  );
}
