import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  BookOpen,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  ClipboardCheck,
  CreditCard,
  Download,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  UserRound,
  Users,
  Wallet,
  X,
  Clock3,
  FileText,
  Plus,
  Filter,
  MoreHorizontal,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import "./style.css";

const students = [
  {
    id: "STU2401",
    name: "Aarav Kumar",
    course: "B.Sc Computer Science",
    year: "III Year",
    email: "aarav.k@campus.edu",
    status: "Active",
    attendance: 94,
  },
  {
    id: "STU2402",
    name: "Diya Sharma",
    course: "B.Com",
    year: "II Year",
    email: "diya.s@campus.edu",
    status: "Active",
    attendance: 89,
  },
  {
    id: "STU2403",
    name: "Ishaan Patel",
    course: "BCA",
    year: "III Year",
    email: "ishaan.p@campus.edu",
    status: "Active",
    attendance: 76,
  },
  {
    id: "STU2404",
    name: "Meera Nair",
    course: "B.Sc Mathematics",
    year: "I Year",
    email: "meera.n@campus.edu",
    status: "Active",
    attendance: 97,
  },
  {
    id: "STU2405",
    name: "Rohan Das",
    course: "B.Sc IT",
    year: "II Year",
    email: "rohan.d@campus.edu",
    status: "On leave",
    attendance: 82,
  },
  {
    id: "STU2406",
    name: "Ananya Rao",
    course: "BBA",
    year: "III Year",
    email: "ananya.r@campus.edu",
    status: "Active",
    attendance: 91,
  },
];
const attendanceData = [
  { day: "Mon", present: 88 },
  { day: "Tue", present: 94 },
  { day: "Wed", present: 91 },
  { day: "Thu", present: 86 },
  { day: "Fri", present: 96 },
  { day: "Sat", present: 82 },
];
const performance = [
  { month: "Jan", score: 68 },
  { month: "Feb", score: 72 },
  { month: "Mar", score: 75 },
  { month: "Apr", score: 71 },
  { month: "May", score: 84 },
  { month: "Jun", score: 89 },
];
const initialEvents = [
  {
    date: "18",
    month: "DEC",
    title: "Data Structures – Internal Assessment",
    time: "09:30 AM · Block A",
    tag: "Exam",
    color: "violet",
  },
  {
    date: "19",
    month: "DEC",
    title: "Project Review – Final Year",
    time: "11:00 AM · Lab 3",
    tag: "Academic",
    color: "blue",
  },
  {
    date: "21",
    month: "DEC",
    title: "Winter Cultural Fest",
    time: "02:00 PM · Auditorium",
    tag: "Campus",
    color: "pink",
  },
];
const roleNavigation = {
  Student: [
    {
      label: "MY CAMPUS",
      items: [
        ["Dashboard", LayoutDashboard],
        ["My Profile", UserRound],
        ["My Attendance", ClipboardCheck],
        ["My Timetable", CalendarDays],
        ["My Courses", BookOpen],
        ["Exam Schedule", FileText],
        ["My Results", Activity],
        ["Fee Details", Wallet],
      ],
    },
    {
      label: "STUDENT SERVICES",
      items: [
        ["Assignments", ClipboardCheck],
        ["Leave Requests", FileText],
        ["Study Materials", BookOpen],
        ["Notices", Bell],
        ["Messages", MessageSquare],
      ],
    },
  ],
  Faculty: [
    {
      label: "TEACHING",
      items: [
        ["Dashboard", LayoutDashboard],
        ["My Classes", Users],
        ["Attendance", ClipboardCheck],
        ["Marks Entry", Activity],
        ["Timetable", CalendarDays],
        ["Assignments", FileText],
        ["Study Materials", BookOpen],
      ],
    },
    {
      label: "COMMUNICATION",
      items: [
        ["Leave Requests", ClipboardCheck],
        ["Notices", Bell],
        ["Messages", MessageSquare],
      ],
    },
  ],
  Admin: [
    {
      label: "ADMINISTRATION",
      items: [
        ["Dashboard", LayoutDashboard],
        ["Students", Users],
        ["Faculty", UserRound],
        ["Departments & Courses", BookOpen],
        ["Attendance Reports", ClipboardCheck],
        ["Timetable", CalendarDays],
      ],
    },
    {
      label: "ACADEMIC & FINANCE",
      items: [
        ["Examinations", FileText],
        ["Results", Activity],
        ["Fees & Payments", Wallet],
        ["Notices", Bell],
        ["Reports", FileText],
        ["Messages", MessageSquare],
      ],
    },
  ],
};
function App() {
  const [user, setUser] = useState(() => localStorage.getItem("cf_user") || "");
  const [activeRole, setActiveRole] = useState(
    () => localStorage.getItem("cf_role") || "Student",
  );
  const [page, setPage] = useState("Dashboard");
  const [mobile, setMobile] = useState(false);
  const [query, setQuery] = useState("");
  const [showNotice, setShowNotice] = useState(false);
  const [showSwitchUser, setShowSwitchUser] = useState(false);
  const [events, setEvents] = useState(initialEvents);
  const [studentsList, setStudentsList] = useState(students);
  const [modal, setModal] = useState("");
  const [toast, setToast] = useState("");
  const [loginEmail, setLoginEmail] = useState("student@campus.edu");
  const [password, setPassword] = useState("campus123");
  const [role, setRole] = useState(
    () => localStorage.getItem("cf_role") || "Student",
  );
  const [newStudent, setNewStudent] = useState({
    name: "",
    course: "B.Sc Computer Science",
    email: "",
  });
  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2600);
  };
  const login = (e) => {
    e.preventDefault();
    if (!loginEmail.includes("@") || password.length < 4) {
      notify("Enter a valid email and password.");
      return;
    }
    localStorage.setItem("cf_user", loginEmail);
    localStorage.setItem("cf_role", role);
    setActiveRole(role);
    setUser(loginEmail);
  };
  const switchUser = (nextUser, nextRole) => {
    localStorage.setItem("cf_user", nextUser);
    localStorage.setItem("cf_role", nextRole);
    setUser(nextUser);
    setActiveRole(nextRole);
    setRole(nextRole);
    setPage("Dashboard");
    setQuery("");
    setShowSwitchUser(false);
    setShowNotice(false);
    setMobile(false);
    setModal("");
    notify(`Switched to ${nextRole} demo account.`);
  };
  const logout = () => {
    localStorage.removeItem("cf_user");
    localStorage.removeItem("cf_role");
    setUser("");
    setLoginEmail("");
    setPassword("");
    setActiveRole("Student");
    setRole("Student");
    setPage("Dashboard");
    setQuery("");
    setShowSwitchUser(false);
    setShowNotice(false);
    setMobile(false);
    setModal("");
  };
  const addStudent = (e) => {
    e.preventDefault();
    if (!newStudent.name.trim() || !newStudent.email.includes("@")) return;
    setStudentsList([
      ...studentsList,
      {
        id: "STU" + (2407 + studentsList.length - students.length),
        name: newStudent.name,
        course: newStudent.course,
        year: "I Year",
        email: newStudent.email,
        status: "Active",
        attendance: 100,
      },
    ]);
    setModal("");
    setNewStudent({ name: "", course: "B.Sc Computer Science", email: "" });
    notify("Student added successfully.");
  };
  if (!user)
    return (
      <Login
        login={login}
        email={loginEmail}
        setEmail={setLoginEmail}
        password={password}
        setPassword={setPassword}
        role={role}
        setRole={setRole}
      />
    );
  const current = page;
  const filtered = studentsList.filter((s) =>
    (s.name + s.id + s.course).toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobile ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">
            <GraduationCap size={23} />
          </div>
          <div>
            <b>CampusFlow</b>
            <small>COLLEGE ERP</small>
          </div>
          <button className="mobile-close" onClick={() => setMobile(false)}>
            <X />
          </button>
        </div>
        <div className="campus-chip">
          <div className="campus-avatar">KG</div>
          <div>
            <b>KG College</b>
            <small>Autonomous Campus</small>
          </div>
          <ChevronDown size={15} />
        </div>
        {(roleNavigation[activeRole] || roleNavigation.Student).map((group) => (
          <div className="nav-group" key={group.label}>
            <p>{group.label}</p>
            {group.items.map(([name, Icon]) => (
              <button
                key={name}
                className={`nav-item ${current === name ? "active" : ""}`}
                onClick={() => {
                  setPage(name);
                  setMobile(false);
                }}
              >
                <Icon size={18} />
                <span>{name}</span>
                {name === "Notices" && <i className="nav-dot" />}
              </button>
            ))}
          </div>
        ))}
        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">
              <CircleHelp size={17} />
            </div>
            <b>Need a hand?</b>
            <p>Visit the help centre for quick answers.</p>
            <button
              onClick={() => notify("Help centre will be available soon.")}
            >
              Get support <ChevronRight size={14} />
            </button>
          </div>
          <div className="user-mini">
            <div className="avatar">{user.slice(0, 2).toUpperCase()}</div>
            <div className="user-info">
              <b>{user.split("@")[0]}</b>
              <small>{activeRole} account</small>
            </div>
            <button
              type="button"
              className="sidebar-logout"
              title="Sign out"
              onClick={logout}
            >
              <LogOut size={16} />
              <span>Sign out</span>
            </button>
          </div>
        </div>
      </aside>
      <main className="main-area">
        <header className="topbar">
          <button className="hamburger" onClick={() => setMobile(true)}>
            <Menu />
          </button>
          <div className="breadcrumb">
            Workspace <ChevronRight size={14} /> <b>{page}</b>
          </div>
          <div className="top-actions">
            <div className="searchbox">
              <Search size={17} />
              <input
                placeholder="Search anything..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <kbd>⌘ K</kbd>
            </div>
            <button
              className="icon-btn notification"
              onClick={() => setShowNotice(!showNotice)}
            >
              <Bell size={19} />
              <i />
            </button>
            <div className="top-user-wrap">
              <button
                className="top-user"
                type="button"
                onClick={() => {
                  setShowSwitchUser((v) => !v);
                  setShowNotice(false);
                }}
                aria-expanded={showSwitchUser}
                aria-haspopup="menu"
                title="Switch user"
              >
                <div className="avatar">{user.slice(0, 2).toUpperCase()}</div>
                <div className="top-user-copy">
                  <b>{user.split("@")[0]}</b>
                  <small>{activeRole} · Switch user</small>
                </div>
                <ChevronDown size={15} />
              </button>
              {showSwitchUser && (
                <div className="switch-user-pop" role="menu">
                  <div className="switch-user-heading">
                    <b>Switch demo account</b>
                    <p>Select a role to preview its workspace.</p>
                  </div>
                  {[
                    { name: "Student", email: "student@campus.edu", role: "Student" },
                    { name: "Faculty", email: "faculty@campus.edu", role: "Faculty" },
                    { name: "Administrator", email: "admin@campus.edu", role: "Admin" },
                  ].map((account) => (
                    <button
                      type="button"
                      key={account.role}
                      className={`switch-user-option ${activeRole === account.role ? "selected" : ""}`}
                      onClick={() => switchUser(account.email, account.role)}
                      role="menuitem"
                    >
                      <span className="avatar">{account.name.slice(0, 2).toUpperCase()}</span>
                      <span className="switch-user-label">
                        <b>{account.name}</b>
                        <small>{account.email}</small>
                      </span>
                      {activeRole === account.role && <Check size={16} />}
                    </button>
                  ))}
                  <div className="switch-user-divider" />
                  <button type="button" className="switch-logout" onClick={logout} role="menuitem">
                    <LogOut size={15} /> Sign out
                  </button>
                </div>
              )}
            </div>
          </div>
          {showNotice && (
            <div className="notification-pop">
              <b>Notifications</b>
              <p>
                <span className="notif-dot" /> Your attendance report is ready.
              </p>
              <p>
                <span className="notif-dot" /> New notice: Internal assessment
                schedule.
              </p>
              <button onClick={() => setShowNotice(false)}>Close</button>
            </div>
          )}
        </header>
        <div className="content">
          {page === "Dashboard" && (
            <Dashboard
              user={user}
              role={activeRole}
              setPage={setPage}
              notify={notify}
              events={events}
            />
          )}
          {page === "Students" && activeRole === "Admin" && (
            <Students
              list={filtered}
              setModal={setModal}
              query={query}
              setQuery={setQuery}
            />
          )}
          {page === "Attendance" && <Attendance notify={notify} />}
          {page === "My Attendance" && (
            <PersonalWorkspace
              role={activeRole}
              page={page}
              user={user}
              notify={notify}
            />
          )}
          {page === "My Profile" && (
            <PersonalWorkspace
              role={activeRole}
              page={page}
              user={user}
              notify={notify}
            />
          )}
          {page === "My Timetable" && <Timetable />}
          {page === "Timetable" && <Timetable />}
          {page === "Courses" && <Courses />}
          {page === "My Courses" && <Courses />}
          {page === "Examinations" && <Examinations />}
          {page === "Exam Schedule" && <Examinations />}
          {page === "Results" && <Results />}
          {page === "My Results" && <Results />}
          {page === "Fees & Payments" && <Fees notify={notify} />}
          {page === "Fee Details" && <Fees notify={notify} />}
          {page === "Notices" && (
            <Notices
              events={events}
              setEvents={setEvents}
              notify={notify}
              canManage={activeRole === "Admin"}
            />
          )}
          {page === "Messages" && <Messages notify={notify} />}
          {[
            "Assignments",
            "Leave Requests",
            "Study Materials",
            "My Classes",
            "Marks Entry",
            "Faculty",
            "Departments & Courses",
            "Attendance Reports",
            "Reports",
          ].includes(page) && (
            <RoleWorkspace role={activeRole} page={page} notify={notify} />
          )}
        </div>
        <footer>
          © 2026 CampusFlow ERP{" "}
          <span>
            Built for better campus experiences <Sparkles size={13} />
          </span>
        </footer>
      </main>
      {modal === "student" && (
        <div className="modal-backdrop" onClick={() => setModal("")}>
          <form
            className="modal"
            onSubmit={addStudent}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-head">
              <div>
                <span className="eyebrow">STUDENT DIRECTORY</span>
                <h2>Add new student</h2>
              </div>
              <button type="button" onClick={() => setModal("")}>
                <X />
              </button>
            </div>
            <label>
              Full name
              <input
                required
                value={newStudent.name}
                onChange={(e) =>
                  setNewStudent({ ...newStudent, name: e.target.value })
                }
                placeholder="Enter student name"
              />
            </label>
            <label>
              Email address
              <input
                required
                type="email"
                value={newStudent.email}
                onChange={(e) =>
                  setNewStudent({ ...newStudent, email: e.target.value })
                }
                placeholder="student@campus.edu"
              />
            </label>
            <label>
              Course
              <select
                value={newStudent.course}
                onChange={(e) =>
                  setNewStudent({ ...newStudent, course: e.target.value })
                }
              >
                <option>B.Sc Computer Science</option>
                <option>B.Sc IT</option>
                <option>B.Com</option>
                <option>BCA</option>
                <option>BBA</option>
              </select>
            </label>
            <button className="primary-btn full" type="submit">
              Add student <Plus size={16} />
            </button>
          </form>
        </div>
      )}
      {toast && (
        <div className="toast">
          <Check size={17} />
          {toast}
        </div>
      )}
    </div>
  );
}

function Login({
  login,
  email,
  setEmail,
  password,
  setPassword,
  role,
  setRole,
}) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="login-page">
      <div className="login-art">
        <div className="art-glow glow-one" />
        <div className="art-glow glow-two" />
        <div className="art-top">
          <div className="brand-mark">
            <GraduationCap size={23} />
          </div>
          <b>CampusFlow</b>
          <span>COLLEGE ERP</span>
        </div>
        <div className="art-copy">
          <span className="pill-light">
            <Sparkles size={14} /> YOUR CAMPUS, CONNECTED
          </span>
          <h1>
            One campus.
            <br />
            <em>Endless</em> possibilities.
          </h1>
          <p>
            A smarter way to manage academics, connect with your campus
            community, and make every day count.
          </p>
          <div className="art-stats">
            <div>
              <b>4.8k+</b>
              <small>Students</small>
            </div>
            <div>
              <b>120+</b>
              <small>Faculty</small>
            </div>
            <div>
              <b>35+</b>
              <small>Programs</small>
            </div>
          </div>
        </div>
        <div className="art-footer">
          <ShieldCheck size={16} /> A secure, unified campus experience
        </div>
      </div>
      <div className="login-panel">
        <div className="login-form-wrap">
          <div className="mobile-brand">
            <div className="brand-mark">
              <GraduationCap />
            </div>
            <b>CampusFlow</b>
          </div>
          <span className="eyebrow">WELCOME BACK</span>
          <h2>Sign in to your account</h2>
          <p className="muted">
            Enter your details to access your campus workspace.
          </p>
          <form onSubmit={login}>
            <label>
              Email address
              <div className="field-icon">
                <UserRound size={17} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@campus.edu"
                />
              </div>
            </label>
            <label>
              Password
              <div className="field-icon">
                <ShieldCheck size={17} />
                <input
                  required
                  type={visible ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                />
                <button type="button" onClick={() => setVisible(!visible)}>
                  {visible ? "Hide" : "Show"}
                </button>
              </div>
            </label>
            <div className="login-options">
              <label className="remember">
                <input type="checkbox" defaultChecked /> Remember me
              </label>
              <button
                type="button"
                onClick={() =>
                  alert(
                    "Please contact your college administrator to reset your password.",
                  )
                }
              >
                Forgot password?
              </button>
            </div>
            <button className="primary-btn full" type="submit">
              Sign in <ChevronRight size={17} />
            </button>
          </form>
          <div className="role-select">
            <span>Continue as</span>
            <div>
              {["Student", "Faculty", "Admin"].map((r) => (
                <button
                  key={r}
                  className={role === r ? "selected" : ""}
                  onClick={() => setRole(r)}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
          <div className="demo-note">
            <Sparkles size={15} />
            <span>
              Demo access: use the pre-filled credentials or any valid email.
            </span>
          </div>
          <p className="login-terms">
            By continuing, you agree to the campus acceptable use policy.
          </p>
        </div>
      </div>
    </div>
  );
}
function PageHead({ eyebrow, title, desc, action }) {
  return (
    <div className="page-head">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{desc}</p>
      </div>
      {action}
    </div>
  );
}
function Dashboard({ user, role = "Admin", setPage, notify, events }) {
  if (role !== "Admin")
    return (
      <RoleDashboard
        user={user}
        role={role}
        setPage={setPage}
        events={events}
      />
    );
  return (
    <>
      <div className="welcome-banner">
        <div>
          <span className="welcome-tag">
            <Sparkles size={14} /> MONDAY MOTIVATION
          </span>
          <h1>
            Good evening, {user.split("@")[0]} <span>✦</span>
          </h1>
          <p>Your campus at a glance. Here's what's happening today.</p>
        </div>
        <div className="banner-art">
          <div className="orb orb-a" />
          <div className="orb orb-b" />
          <div className="banner-cap">
            <GraduationCap size={58} />
          </div>
          <div className="banner-float">✧ &nbsp; Learn. Grow. Lead.</div>
        </div>
      </div>
      <div className="section-title">
        <div>
          <h2>Your overview</h2>
          <p>Key academic insights for this semester</p>
        </div>
        <span className="date-chip">
          <CalendarDays size={15} /> December 2026
        </span>
      </div>
      <div className="stats-grid">
        <Stat
          title="Total students"
          value="4,820"
          change="+8.2%"
          icon={Users}
          tone="purple"
          note="vs last semester"
        />
        <Stat
          title="Attendance rate"
          value="92.4%"
          change="+2.4%"
          icon={ClipboardCheck}
          tone="green"
          note="vs last month"
        />
        <Stat
          title="Fee collection"
          value="₹82.5L"
          change="+12.8%"
          icon={Wallet}
          tone="orange"
          note="of ₹96L target"
        />
        <Stat
          title="Upcoming exams"
          value="08"
          change="This week"
          icon={FileText}
          tone="blue"
          note="Stay prepared"
        />
      </div>
      <div className="dashboard-grid">
        <div className="panel chart-panel">
          <div className="panel-head">
            <div>
              <h3>Attendance overview</h3>
              <p>Weekly student attendance</p>
            </div>
            <span className="chart-legend">
              <i /> Present
            </span>
          </div>
          <ResponsiveContainer width="100%" height={245}>
            <AreaChart
              data={attendanceData}
              margin={{ top: 10, right: 8, left: -22, bottom: 0 }}
            >
              <defs>
                <linearGradient id="attGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7965ed" stopOpacity={0.22} />
                  <stop offset="100%" stopColor="#7965ed" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 5"
                vertical={false}
                stroke="#edf0f6"
              />
              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#9aa2b4", fontSize: 12 }}
              />
              <YAxis
                domain={[60, 100]}
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#9aa2b4", fontSize: 12 }}
              />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="present"
                stroke="#7965ed"
                strokeWidth={3}
                fill="url(#attGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="panel events-panel">
          <div className="panel-head">
            <div>
              <h3>Upcoming events</h3>
              <p>Mark your calendar</p>
            </div>
            <button className="text-btn" onClick={() => setPage("Timetable")}>
              View all <ChevronRight size={14} />
            </button>
          </div>
          <div className="event-list">
            {events.map((e, i) => (
              <div className="event-row" key={i}>
                <div className={`event-date ${e.color}`}>
                  <b>{e.date}</b>
                  <small>{e.month}</small>
                </div>
                <div className="event-info">
                  <b>{e.title}</b>
                  <small>
                    <Clock3 size={12} /> {e.time}
                  </small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="bottom-grid">
        <div className="panel performance-panel">
          <div className="panel-head">
            <div>
              <h3>Academic performance</h3>
              <p>Average assessment score</p>
            </div>
            <span className="trend-up">
              <ArrowUpRight size={15} /> 8.4%
            </span>
          </div>
          <ResponsiveContainer width="100%" height={190}>
            <BarChart
              data={performance}
              margin={{ top: 10, right: 0, left: -24, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 5"
                vertical={false}
                stroke="#edf0f6"
              />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#9aa2b4", fontSize: 12 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#9aa2b4", fontSize: 12 }}
              />
              <Tooltip />
              <Bar
                dataKey="score"
                fill="#35bda0"
                radius={[6, 6, 0, 0]}
                barSize={23}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="panel quick-panel">
          <div className="panel-head">
            <div>
              <h3>Quick actions</h3>
              <p>Jump right into your work</p>
            </div>
          </div>
          <div className="quick-grid">
            <Quick
              icon={Users}
              label="Student directory"
              onClick={() => setPage("Students")}
            />
            <Quick
              icon={ClipboardCheck}
              label="Mark attendance"
              onClick={() => setPage("Attendance")}
            />
            <Quick
              icon={Wallet}
              label="Pay fees"
              onClick={() => setPage("Fees & Payments")}
            />
            <Quick
              icon={CalendarDays}
              label="View timetable"
              onClick={() => setPage("Timetable")}
            />
          </div>
        </div>
      </div>
    </>
  );
}
function Stat({ title, value, change, icon: Icon, tone, note }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{title}</span>
        <div className={`stat-icon ${tone}`}>
          <Icon size={19} />
        </div>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-foot">
        <span className={change.includes("+") ? "positive" : "neutral"}>
          {change.includes("+") && <ArrowUpRight size={13} />} {change}
        </span>
        <small>{note}</small>
      </div>
    </div>
  );
}
function Quick({ icon: Icon, label, onClick }) {
  return (
    <button className="quick-action" onClick={onClick}>
      <span>
        <Icon size={18} />
      </span>
      <b>{label}</b>
      <ChevronRight size={15} />
    </button>
  );
}
function Students({ list, setModal, query, setQuery }) {
  return (
    <>
      <PageHead
        eyebrow="CAMPUS DIRECTORY"
        title="Student directory"
        desc="Manage student profiles and keep your campus community organised."
        action={
          <button className="primary-btn" onClick={() => setModal("student")}>
            <Plus size={16} /> Add student
          </button>
        }
      />
      <div className="panel table-panel">
        <div className="table-toolbar">
          <div>
            <h3>
              All students <span className="count-pill">{list.length}</span>
            </h3>
            <p>A quick view of registered students</p>
          </div>
          <div className="table-tools">
            <div className="searchbox table-search">
              <Search size={16} />
              <input
                placeholder="Search students..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <button className="outline-btn" onClick={() => setQuery("")}>
              <Filter size={15} /> Clear
            </button>
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>STUDENT</th>
                <th>STUDENT ID</th>
                <th>COURSE</th>
                <th>YEAR</th>
                <th>ATTENDANCE</th>
                <th>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {list.map((s, i) => (
                <tr key={s.id}>
                  <td>
                    <div className="student-cell">
                      <div className={`avatar color-${i % 5}`}>
                        {s.name
                          .split(" ")
                          .map((x) => x[0])
                          .join("")
                          .slice(0, 2)}
                      </div>
                      <div>
                        <b>{s.name}</b>
                        <small>{s.email}</small>
                      </div>
                    </div>
                  </td>
                  <td className="id-cell">{s.id}</td>
                  <td>{s.course}</td>
                  <td>{s.year}</td>
                  <td>
                    <div className="attendance-cell">
                      <div className="mini-progress">
                        <i style={{ width: s.attendance + "%" }} />
                      </div>
                      <b>{s.attendance}%</b>
                    </div>
                  </td>
                  <td>
                    <span
                      className={`status ${s.status === "Active" ? "active-status" : "leave-status"}`}
                    >
                      {s.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!list.length && (
            <div className="empty-state">No students match your search.</div>
          )}
        </div>
        <div className="table-bottom">
          Showing <b>{list.length}</b> student records{" "}
          <button className="text-btn">
            <Download size={14} /> Export list
          </button>
        </div>
      </div>
    </>
  );
}
function Attendance({ notify }) {
  const [marked, setMarked] = useState({});
  return (
    <>
      <PageHead
        eyebrow="ACADEMIC MANAGEMENT"
        title="Attendance"
        desc="Track daily attendance and monitor student participation."
        action={
          <button
            className="primary-btn"
            onClick={() => notify("Attendance saved successfully.")}
          >
            <Check size={16} /> Save attendance
          </button>
        }
      />
      <div className="stats-grid compact-stats">
        <Stat
          title="Present today"
          value="1,248"
          change="+4.5%"
          icon={Users}
          tone="green"
          note="students"
        />
        <Stat
          title="Absent today"
          value="102"
          change="Today"
          icon={UserRound}
          tone="orange"
          note="students"
        />
        <Stat
          title="Overall attendance"
          value="92.4%"
          change="+2.4%"
          icon={Activity}
          tone="purple"
          note="this semester"
        />
      </div>
      <div className="panel table-panel">
        <div className="table-toolbar">
          <div>
            <h3>Today's register</h3>
            <p>December 16, 2026 · B.Sc Computer Science · III Year</p>
          </div>
          <span className="date-chip">
            <CalendarDays size={15} /> Today
          </span>
        </div>
        <div className="attendance-register">
          {students.slice(0, 5).map((s) => (
            <div className="register-row" key={s.id}>
              <div className="student-cell">
                <div className="avatar">
                  {s.name
                    .split(" ")
                    .map((x) => x[0])
                    .join("")}
                </div>
                <div>
                  <b>{s.name}</b>
                  <small>{s.id}</small>
                </div>
              </div>
              <div className="mark-options">
                <button
                  className={
                    marked[s.id] === "Present"
                      ? "mark-present selected"
                      : "mark-present"
                  }
                  onClick={() => setMarked({ ...marked, [s.id]: "Present" })}
                >
                  Present
                </button>
                <button
                  className={
                    marked[s.id] === "Absent"
                      ? "mark-absent selected"
                      : "mark-absent"
                  }
                  onClick={() => setMarked({ ...marked, [s.id]: "Absent" })}
                >
                  Absent
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
function Timetable() {
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const slots = [
    "09:00 – 10:00",
    "10:00 – 11:00",
    "11:15 – 12:15",
    "01:00 – 02:00",
    "02:00 – 03:00",
  ];
  const subjects = [
    [
      "Data Structures",
      "Mathematics",
      "Java Programming",
      "Library",
      "Lab Practice",
    ],
    [
      "Operating Systems",
      "Data Structures",
      "English",
      "Java Programming",
      "Lab Practice",
    ],
    ["Mathematics", "Web Technology", "Data Structures", "Library", "Project"],
    [
      "Java Programming",
      "Operating Systems",
      "Web Technology",
      "Mathematics",
      "Lab Practice",
    ],
    ["Web Technology", "English", "Mathematics", "Project", "Sports"],
  ];
  return (
    <>
      <PageHead
        eyebrow="ACADEMIC PLANNER"
        title="Class timetable"
        desc="Your weekly learning schedule, all in one place."
        action={<span className="date-chip">III Year · Semester V</span>}
      />
      <div className="panel timetable-panel">
        <div className="table-toolbar">
          <div>
            <h3>Weekly schedule</h3>
            <p>Department of Computer Science</p>
          </div>
          <span className="status active-status">Current semester</span>
        </div>
        <div className="timetable-grid">
          <div className="time-head">TIME</div>
          {days.map((d) => (
            <div className="time-head" key={d}>
              {d.toUpperCase()}
            </div>
          ))}
          {slots.map((slot, i) => (
            <React.Fragment key={slot}>
              <div className="time-slot">{slot}</div>
              {days.map((d, j) => (
                <div className={`class-slot slot-${(i + j) % 4}`} key={d + i}>
                  <b>{subjects[j][i]}</b>
                  <small>
                    {i === 3
                      ? "Room 204"
                      : "Block " + ((j % 3) + 1) + " · " + (i + 1) + "01"}
                  </small>
                </div>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>
    </>
  );
}
function Courses() {
  const data = [
    ["B.Sc Computer Science", "Science", "3 years", "240 students", "violet"],
    [
      "B.Sc Information Technology",
      "Science",
      "3 years",
      "180 students",
      "blue",
    ],
    ["Bachelor of Commerce", "Commerce", "3 years", "320 students", "orange"],
    [
      "Bachelor of Computer Applications",
      "Computer",
      "3 years",
      "160 students",
      "green",
    ],
    [
      "Bachelor of Business Administration",
      "Management",
      "3 years",
      "210 students",
      "pink",
    ],
    ["B.Sc Mathematics", "Science", "3 years", "120 students", "blue"],
  ];
  return (
    <>
      <PageHead
        eyebrow="LEARNING & DEVELOPMENT"
        title="Courses"
        desc="Explore programmes, departments and enrolled learners."
      />
      <div className="course-grid">
        {data.map(([name, dept, duration, count, tone], i) => (
          <div className="panel course-card" key={name}>
            <div className={`course-art ${tone}`}>
              <BookOpen size={29} />
              <span>0{i + 1}</span>
            </div>
            <div className="course-body">
              <span className="eyebrow">{dept}</span>
              <h3>{name}</h3>
              <div className="course-meta">
                <span>
                  <Clock3 size={14} />
                  {duration}
                </span>
                <span>
                  <Users size={14} />
                  {count}
                </span>
              </div>
              <button className="text-btn">
                View course <ChevronRight size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
function Examinations() {
  return (
    <>
      <PageHead
        eyebrow="ASSESSMENT CENTRE"
        title="Examinations"
        desc="Stay on top of assessment schedules and important dates."
      />
      <div className="stats-grid compact-stats">
        <Stat
          title="Upcoming exams"
          value="08"
          change="Next 7 days"
          icon={FileText}
          tone="purple"
          note="scheduled"
        />
        <Stat
          title="Completed"
          value="24"
          change="This semester"
          icon={Check}
          tone="green"
          note="assessments"
        />
        <Stat
          title="Results published"
          value="18"
          change="Ready to view"
          icon={Activity}
          tone="blue"
          note="exam results"
        />
      </div>
      <div className="panel simple-list">
        <h3>Upcoming examination schedule</h3>
        {[
          [
            "18 Dec 2026",
            "Data Structures",
            "09:30 AM – 12:30 PM",
            "Block A · Hall 2",
          ],
          [
            "20 Dec 2026",
            "Operating Systems",
            "09:30 AM – 12:30 PM",
            "Block B · Hall 1",
          ],
          [
            "22 Dec 2026",
            "Java Programming",
            "01:30 PM – 04:30 PM",
            "Block A · Hall 3",
          ],
          [
            "24 Dec 2026",
            "Web Technology",
            "09:30 AM – 12:30 PM",
            "Block C · Hall 2",
          ],
        ].map((x) => (
          <div className="simple-row" key={x[1]}>
            <div className="date-square">
              <b>{x[0].split(" ")[0]}</b>
              <small>DEC</small>
            </div>
            <div className="simple-main">
              <b>{x[1]}</b>
              <small>{x[3]}</small>
            </div>
            <span className="simple-time">
              <Clock3 size={14} />
              {x[2]}
            </span>
            <span className="status exam-status">Scheduled</span>
          </div>
        ))}
      </div>
    </>
  );
}
function Results() {
  return (
    <>
      <PageHead
        eyebrow="ACADEMIC RECORDS"
        title="My results"
        desc="Review your academic progress and assessment performance."
      />
      <div className="results-hero">
        <div>
          <span className="eyebrow">CURRENT SEMESTER</span>
          <h2>
            Semester V <span className="status active-status">Published</span>
          </h2>
          <p>Your performance is looking strong. Keep it up!</p>
        </div>
        <div className="cgpa">
          <b>8.42</b>
          <small>SGPA</small>
        </div>
      </div>
      <div className="panel table-panel">
        <div className="table-toolbar">
          <div>
            <h3>Subject-wise performance</h3>
            <p>November 2026 · Semester V</p>
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>SUBJECT</th>
                <th>INTERNAL</th>
                <th>EXTERNAL</th>
                <th>TOTAL</th>
                <th>GRADE</th>
                <th>RESULT</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Data Structures", "26/30", "62/70", "88/100", "A+", "Pass"],
                ["Operating Systems", "25/30", "58/70", "83/100", "A", "Pass"],
                ["Java Programming", "28/30", "64/70", "92/100", "O", "Pass"],
                ["Web Technology", "24/30", "59/70", "83/100", "A", "Pass"],
                ["Mathematics", "27/30", "61/70", "88/100", "A+", "Pass"],
              ].map((r) => (
                <tr key={r[0]}>
                  {r.map((v, i) => (
                    <td key={i}>
                      {i === 4 ? (
                        <b className="grade">{v}</b>
                      ) : i === 5 ? (
                        <span className="status active-status">{v}</span>
                      ) : (
                        v
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
function Fees({ notify }) {
  return (
    <>
      <PageHead
        eyebrow="STUDENT ACCOUNTS"
        title="Fees & payments"
        desc="View fee details, track dues and manage payments securely."
      />
      <div className="fee-banner">
        <div>
          <span className="eyebrow">TOTAL OUTSTANDING</span>
          <h2>₹12,500.00</h2>
          <p>Due date: 28 December 2026</p>
        </div>
        <div className="fee-icon">
          <Wallet size={36} />
        </div>
      </div>
      <div className="panel table-panel">
        <div className="table-toolbar">
          <div>
            <h3>Fee breakdown</h3>
            <p>Academic year 2026–27</p>
          </div>
          <span className="status leave-status">Payment pending</span>
        </div>
        <div className="fee-lines">
          {[
            ["Tuition fee", "₹45,000", "₹40,000", "₹5,000"],
            ["Laboratory fee", "₹8,000", "₹6,000", "₹2,000"],
            ["Library & amenities", "₹5,500", "₹0", "₹5,500"],
          ].map((x) => (
            <div className="fee-line" key={x[0]}>
              <b>{x[0]}</b>
              <span>{x[1]}</span>
              <span className="paid-amount">Paid {x[2]}</span>
              <strong>{x[3]}</strong>
            </div>
          ))}
        </div>
        <div className="pay-footer">
          <span>
            Total due <b>₹12,500</b>
          </span>
          <button
            className="primary-btn"
            onClick={() =>
              notify(
                "Demo payment flow: connect a payment gateway to accept payments.",
              )
            }
          >
            Pay now <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </>
  );
}
function Notices({ events, setEvents, notify, canManage = false }) {
  return (
    <>
      <PageHead
        eyebrow="CAMPUS BULLETIN"
        title="Notices & announcements"
        desc="Important updates and happenings from across your campus."
        action={
          canManage ? (
            <button
              className="primary-btn"
              onClick={() => {
                setEvents([
                  ...events,
                  {
                    date: "23",
                    month: "DEC",
                    title: "New campus announcement",
                    time: "Just posted · Online",
                    tag: "Notice",
                    color: "blue",
                  },
                ]);
                notify("New notice added.");
              }}
            >
              <Plus size={16} /> Add notice
            </button>
          ) : null
        }
      />
      <div className="notice-grid">
        {events.map((e, i) => (
          <div className="panel notice-card" key={i}>
            <div className={`notice-symbol ${e.color}`}>
              <Bell size={20} />
            </div>
            <div className="notice-date">
              {e.date} {e.month} 2026 · {e.tag}
            </div>
            <h3>{e.title}</h3>
            <p>
              Stay informed and make sure you don't miss this important campus
              update.
            </p>
            <div className="notice-bottom">
              <span>
                <Clock3 size={13} /> {e.time}
              </span>
              <button className="text-btn">
                Read details <ChevronRight size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
function Messages({ notify }) {
  const [msg, setMsg] = useState("");
  return (
    <>
      <PageHead
        eyebrow="CAMPUS CONNECT"
        title="Messages"
        desc="Stay connected with your faculty and campus community."
      />
      <div className="panel message-panel">
        <div className="message-person">
          <div className="avatar color-2">PR</div>
          <div>
            <b>Prof. Priya Raman</b>
            <small>Class coordinator · Online</small>
          </div>
          <span className="online-dot" />
        </div>
        <div className="chat-area">
          <div className="chat-date">TODAY · 10:42 AM</div>
          <div className="chat-bubble">
            Hello! Please remember to submit your project documentation before
            Friday.
          </div>
          <div className="chat-bubble mine">
            Sure, ma'am. I'll submit it by Thursday.
          </div>
          <div className="chat-time">10:48 AM</div>
        </div>
        <form
          className="message-compose"
          onSubmit={(e) => {
            e.preventDefault();
            if (msg.trim()) {
              notify("Message sent in demo.");
              setMsg("");
            }
          }}
        >
          <input
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            placeholder="Type your message..."
          />
          <button className="primary-btn" type="submit">
            Send <MessageSquare size={15} />
          </button>
        </form>
      </div>
    </>
  );
}

function RoleDashboard({ user, role, setPage, events }) {
  const student = role === "Student";
  const cards = student
    ? [
        [
          "My attendance",
          "92.4%",
          "Above 75% threshold",
          ClipboardCheck,
          "green",
          "My Attendance",
        ],
        [
          "Current SGPA",
          "8.42",
          "Semester V · sample",
          Activity,
          "purple",
          "My Results",
        ],
        [
          "Fee balance",
          "₹12,500",
          "Due 28 Dec 2026",
          Wallet,
          "orange",
          "Fee Details",
        ],
        [
          "Upcoming exams",
          "4",
          "Next assessment 18 Dec",
          FileText,
          "blue",
          "Exam Schedule",
        ],
      ]
    : [
        [
          "Assigned classes",
          "2",
          "This semester",
          Users,
          "purple",
          "My Classes",
        ],
        [
          "Attendance pending",
          "1",
          "Class register to complete",
          ClipboardCheck,
          "orange",
          "Attendance",
        ],
        [
          "Marks entry",
          "2",
          "Assessments open",
          Activity,
          "blue",
          "Marks Entry",
        ],
        [
          "Assignments",
          "3",
          "Active coursework",
          FileText,
          "green",
          "Assignments",
        ],
      ];
  return (
    <>
      <div className="welcome-banner">
        <div>
          <span className="welcome-tag">
            <Sparkles size={14} />{" "}
            {student ? "STUDENT PORTAL" : "FACULTY PORTAL"}
          </span>
          <h1>
            Good evening, {user.split("@")[0]} <span>✦</span>
          </h1>
          <p>
            {student
              ? "Your academic progress, campus services and upcoming activities."
              : "Your classes, teaching tasks and student support at a glance."}
          </p>
        </div>
        <div className="banner-art">
          <div className="orb orb-a" />
          <div className="orb orb-b" />
          <div className="banner-cap">
            <GraduationCap size={58} />
          </div>
          <div className="banner-float">✧ &nbsp; Learn. Grow. Lead.</div>
        </div>
      </div>
      <div className="section-title">
        <div>
          <h2>{student ? "My academic overview" : "Teaching overview"}</h2>
          <p>
            {student
              ? "Personal academic indicators · demonstration data"
              : "Your assigned teaching responsibilities"}
          </p>
        </div>
        <span className="date-chip">
          <CalendarDays size={15} /> December 2026
        </span>
      </div>
      <div className="stats-grid">
        {cards.map(([title, value, change, Icon, tone, target]) => (
          <button
            key={title}
            className="stat-card role-stat"
            onClick={() => setPage(target)}
          >
            <div className="stat-top">
              <span>{title}</span>
              <span className={`stat-icon ${tone}`}>
                <Icon size={19} />
              </span>
            </div>
            <div className="stat-value">{value}</div>
            <div className="stat-foot">
              <small>{change}</small>
              <ChevronRight size={14} />
            </div>
          </button>
        ))}
      </div>
      <div
        className="panel events-panel"
        style={{ padding: 22, marginTop: 22 }}
      >
        <div className="panel-head">
          <div>
            <h3>Campus announcements</h3>
            <p>Important upcoming events and notices</p>
          </div>
          <button className="text-btn" onClick={() => setPage("Notices")}>
            View notices <ChevronRight size={14} />
          </button>
        </div>
        {events.map((e, i) => (
          <div className="event-row" key={i}>
            <div className={`event-date ${e.color}`}>
              <b>{e.date}</b>
              <small>{e.month}</small>
            </div>
            <div className="event-info">
              <b>{e.title}</b>
              <small>{e.time}</small>
            </div>
          </div>
        ))}
      </div>
      <p className="muted" style={{ marginTop: 14 }}>
        Academic figures shown in this demo are illustrative. Connect the ERP to
        your institution's authenticated database before using real records.
      </p>
    </>
  );
}

function PersonalWorkspace({ role, page, user, notify }) {
  const [profile, setProfile] = useState(
    () =>
      JSON.parse(localStorage.getItem("cf_profile") || "null") || {
        name: user.split("@")[0].replace(/[._]/g, " "),
        register: "22BCS104",
        department: "B.Sc Computer Science",
        semester: "V",
        email: user,
      },
  );
  const save = () => {
    localStorage.setItem("cf_profile", JSON.stringify(profile));
    notify("Your profile was saved on this device.");
  };
  if (page === "My Profile")
    return (
      <>
        <PageHead
          eyebrow="STUDENT ACCOUNT"
          title="My profile"
          desc="Review and update your personal contact details."
        />
        <div className="panel" style={{ padding: 24, maxWidth: 720 }}>
          <div className="student-cell">
            <div className="avatar color-2">
              {profile.name
                .split(" ")
                .map((x) => x[0])
                .join("")
                .slice(0, 2)
                .toUpperCase()}
            </div>
            <div>
              <b>{profile.name}</b>
              <small>
                {profile.register} · {profile.department}
              </small>
            </div>
          </div>
          <div className="profile-fields">
            {[
              ["Full name", "name"],
              ["Register number", "register"],
              ["Department", "department"],
              ["Semester", "semester"],
              ["Email", "email"],
            ].map(([label, key]) => (
              <label key={key} style={{ display: "block", marginTop: 16 }}>
                {label}
                <input
                  value={profile[key]}
                  onChange={(e) =>
                    setProfile({ ...profile, [key]: e.target.value })
                  }
                  disabled={key === "register" || key === "email"}
                />
              </label>
            ))}
          </div>
          <button
            className="primary-btn"
            style={{ marginTop: 20 }}
            onClick={save}
          >
            Save profile
          </button>
        </div>
      </>
    );
  return (
    <>
      <PageHead
        eyebrow="MY ACADEMIC RECORD"
        title="My attendance"
        desc="Your individual attendance summary. Confirm official figures with your department."
      />
      <div className="stats-grid compact-stats">
        <Stat
          title="Overall attendance"
          value="92.4%"
          change="Semester V"
          icon={ClipboardCheck}
          tone="green"
          note="sample academic data"
        />
        <Stat
          title="Classes attended"
          value="77 / 83"
          change="This semester"
          icon={CalendarDays}
          tone="blue"
          note="sample record"
        />
        <Stat
          title="Shortage warning"
          value="None"
          change="Above 75%"
          icon={Check}
          tone="purple"
          note="minimum threshold"
        />
      </div>
      <div className="panel" style={{ padding: 22 }}>
        <h3>Attendance by subject</h3>
        {[
          ["Data Structures", 95],
          ["Operating Systems", 91],
          ["Java Programming", 94],
          ["Web Technology", 88],
          ["Mathematics", 94],
        ].map(([subject, pct]) => (
          <div
            key={subject}
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 3fr 55px",
              gap: 16,
              alignItems: "center",
              padding: "15px 0",
              borderBottom: "1px solid #334155",
            }}
          >
            <b>{subject}</b>
            <div className="mini-progress">
              <i style={{ width: pct + "%" }} />
            </div>
            <strong>{pct}%</strong>
          </div>
        ))}
        <p className="muted" style={{ marginTop: 14 }}>
          Illustrative student account data. Official attendance must be
          supplied by faculty/admin through the connected database.
        </p>
      </div>
    </>
  );
}
function RoleWorkspace({ role, page, notify }) {
  const configs = {
    Assignments: {
      eyebrow: "LEARNING TASKS",
      title: "Assignments",
      desc: "Track coursework, deadlines and submission progress.",
      items: [
        ["Data Structures case study", "Due 20 Dec 2026", "In progress"],
        ["Java mini project", "Due 23 Dec 2026", "Not submitted"],
        ["Web Technology lab record", "Due 26 Dec 2026", "Submitted"],
      ],
    },
    "Leave Requests": {
      eyebrow: "STUDENT SERVICES",
      title: "Leave requests",
      desc: "Submit a leave request and track its approval status.",
      items: [
        ["Medical leave · 12 Dec", "12 Dec 2026", "Approved"],
        ["Personal leave · 19 Dec", "19 Dec 2026", "Pending"],
      ],
    },
    "Study Materials": {
      eyebrow: "LEARNING RESOURCES",
      title: "Study materials",
      desc: "Access course notes and learning resources shared by faculty.",
      items: [
        ["Data Structures – Unit 3 notes", "PDF · 2.4 MB", "Available"],
        ["Operating Systems – Revision", "PDF · 1.8 MB", "Available"],
        ["Java Programming – Lab guide", "PDF · 980 KB", "Available"],
      ],
    },
    "My Classes": {
      eyebrow: "FACULTY WORKSPACE",
      title: "My assigned classes",
      desc: "Review teaching assignments and class rosters.",
      items: [
        [
          "B.Sc Computer Science · III Year",
          "Data Structures · Mon/Wed",
          "Assigned",
        ],
        [
          "B.Sc Computer Science · II Year",
          "Java Programming · Tue/Thu",
          "Assigned",
        ],
      ],
    },
    "Marks Entry": {
      eyebrow: "ASSESSMENT MANAGEMENT",
      title: "Marks entry",
      desc: "Record internal assessment marks for assigned classes.",
      items: [
        ["Data Structures · III Year", "Internal 2 · Out of 30", "Open"],
        ["Java Programming · II Year", "Internal 2 · Out of 30", "Open"],
      ],
    },
    Faculty: {
      eyebrow: "PEOPLE MANAGEMENT",
      title: "Faculty directory",
      desc: "Review faculty directory records. Account provisioning requires administrator approval.",
      items: [
        ["Prof. Priya Raman", "Computer Science", "Active"],
        ["Dr. Karthik S", "Information Technology", "Active"],
      ],
    },
    "Departments & Courses": {
      eyebrow: "ACADEMIC SETUP",
      title: "Departments & courses",
      desc: "Review academic programmes and their departments.",
      items: [
        ["Computer Science", "B.Sc CS · BCA", "Active"],
        ["Commerce", "B.Com", "Active"],
        ["Management", "BBA", "Active"],
      ],
    },
    "Attendance Reports": {
      eyebrow: "ACADEMIC REPORTING",
      title: "Attendance reports",
      desc: "Review attendance summaries for academic monitoring.",
      items: [
        ["B.Sc CS · III Year", "92.4% average", "On track"],
        ["BCA · III Year", "88.1% average", "On track"],
        ["B.Com · II Year", "74.8% average", "Review needed"],
      ],
    },
    Reports: {
      eyebrow: "INSTITUTION ANALYTICS",
      title: "Reports & analytics",
      desc: "Review high-level academic and administrative indicators.",
      items: [
        ["Student enrolment", "1,248 active records", "Current year"],
        ["Attendance", "92.4% average", "Current semester"],
        ["Fee collection", "78% collected", "Illustrative data"],
      ],
    },
  };
  const cfg = configs[page] || configs.Assignments;
  const [items, setItems] = useState(cfg.items);
  const [text, setText] = useState("");
  const add = () => {
    if (!text.trim()) return;
    setItems([...items, [text.trim(), "Added just now", "New"]]);
    setText("");
    notify("New item added to this local demo workspace.");
  };
  return (
    <>
      <PageHead eyebrow={cfg.eyebrow} title={cfg.title} desc={cfg.desc} />
      <div className="panel" style={{ padding: 22 }}>
        <div className="table-toolbar">
          <div>
            <h3>{role} workspace</h3>
            <p>
              Records shown here are demonstration data until a secure backend
              is connected.
            </p>
          </div>
        </div>
        {page === "Assignments" ||
        page === "Leave Requests" ||
        page === "Marks Entry" ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              add();
            }}
            style={{ display: "flex", gap: 10, margin: "18px 0" }}
          >
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={
                page === "Leave Requests"
                  ? "Describe leave request..."
                  : page === "Marks Entry"
                    ? "Student register number and marks..."
                    : "Add a task or submission note..."
              }
            />
            <button className="primary-btn" type="submit">
              {page === "Leave Requests" ? "Submit request" : "Add"}
            </button>
          </form>
        ) : null}
        {items.map((item, i) => (
          <div className="simple-row" key={i}>
            <div className="simple-main">
              <b>{item[0]}</b>
              <small>{item[1]}</small>
            </div>
            <span className="status active-status">{item[2]}</span>
            {(page === "Assignments" || page === "Leave Requests") && (
              <button
                className="text-btn"
                onClick={() =>
                  notify(
                    "Status update requested. A backend approval workflow is needed for official changes.",
                  )
                }
              >
                Update
              </button>
            )}
          </div>
        ))}
        {page === "Study Materials" && (
          <p className="muted" style={{ marginTop: 16 }}>
            Download links will become available when faculty upload files to
            the connected server.
          </p>
        )}
      </div>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
