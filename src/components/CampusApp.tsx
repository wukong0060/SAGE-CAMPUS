"use client";

import { useEffect, useMemo, useState } from "react";
import type { ElementType, ReactNode } from "react";
import {
  Activity, ArrowRight, BookOpen, BookMarked, BrainCircuit,
  CalendarDays, Check, CheckCircle2, ClipboardList,
  FlaskConical, GraduationCap, Library, Menu, MessageSquareText,
  Microscope, Plus, Search, Settings2, ShieldCheck, Sparkles,
  Target, X,
} from "lucide-react";
import { initialCourses, initialRecoveryItems, statusLabel, type RecoveryItem } from "@/lib/academic";
import { downloadRecoveryBackup, loadRecoveryItems, saveRecoveryItems } from "@/lib/local-state";

type Section = "overview" | "courses" | "faculty" | "library" | "assignments" | "planner" | "research" | "labs" | "records";

const navGroups = [
  { label: "CAMPUS", items: [
    { id: "overview", label: "Overview", icon: Activity },
    { id: "courses", label: "My courses", icon: BookOpen },
    { id: "faculty", label: "AI faculty", icon: BrainCircuit, tag: "BUILDING" },
    { id: "library", label: "Digital library", icon: Library },
  ]},
  { label: "ACADEMIC TOOLS", items: [
    { id: "assignments", label: "Assignments", icon: ClipboardList },
    { id: "planner", label: "Planner", icon: CalendarDays },
    { id: "research", label: "Research centre", icon: Microscope, tag: "BUILDING" },
    { id: "labs", label: "Laboratories", icon: FlaskConical, tag: "BUILDING" },
  ]},
  { label: "PROGRESS", items: [
    { id: "records", label: "Academic records", icon: GraduationCap },
  ]},
] as const;

const sectionCopy: Record<Section, { title: string; subtitle: string }> = {
  overview: { title: "Your campus", subtitle: "A clear view of your academic work and what needs attention." },
  courses: { title: "My courses", subtitle: "Your course list and registration state. Confirm official details against your university portal." },
  faculty: { title: "AI faculty", subtitle: "Your course-aware professors and teaching assistants. The live AI connection is a future milestone." },
  library: { title: "Digital library", subtitle: "Your notes, manuals, textbooks and course resources in one place." },
  assignments: { title: "Assignments", subtitle: "Practice work, real coursework and assessment deadlines, kept clearly separate." },
  planner: { title: "Academic planner", subtitle: "Organise lectures, revision, practical sessions and deadlines." },
  research: { title: "Research centre", subtitle: "Course-aware research, source evaluation and project work." },
  labs: { title: "Practical laboratories", subtitle: "Prepare for experiments and record real practical observations." },
  records: { title: "Academic records", subtitle: "Track official results separately from estimates and practice scores." },
};

function IconMark() {
  return <div className="brand-mark"><GraduationCap size={21} strokeWidth={1.9}/></div>;
}

function StatusPill({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "warning" | "success" | "info" }) {
  return <span className={`status-pill ${tone}`}><span className="status-dot"/>{children}</span>;
}

function MetricCard({ label, value, caption, icon: Icon, accent = "navy" }: { label: string; value: string; caption: string; icon: ElementType; accent?: string }) {
  return <div className="metric-card">
    <div className={`metric-icon ${accent}`}><Icon size={18}/></div>
    <div className="metric-label">{label}</div>
    <div className="metric-value">{value}</div>
    <div className="metric-caption">{caption}</div>
  </div>;
}

export default function CampusApp() {
  const [section, setSection] = useState<Section>("overview");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [recovery, setRecovery] = useState<RecoveryItem[]>(initialRecoveryItems);
  const [query, setQuery] = useState("");
  const [showAddTask, setShowAddTask] = useState(false);
  const [newTask, setNewTask] = useState("");
  const [storageStatus, setStorageStatus] = useState<"loading" | "ready" | "migrated" | "recovery_needed" | "unavailable">("loading");
  const [storageMessage, setStorageMessage] = useState<string | null>(null);
  const [preservedData, setPreservedData] = useState<string | null>(null);

  useEffect(() => {
    // Defer browser storage hydration until after the first paint so the server
    // render and the initial client render remain identical.
    const hydrationTimer = window.setTimeout(() => {
      const saved = loadRecoveryItems();
      setRecovery(saved.items);
      setStorageStatus(saved.status);
      setStorageMessage(saved.message ?? null);
      setPreservedData(saved.rawData ?? null);
    }, 0);

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    }

    return () => window.clearTimeout(hydrationTimer);
  }, []);

  function commitRecovery(nextItems: RecoveryItem[]) {
    setRecovery(nextItems);
    // Unsupported or unreadable data is preserved until the student explicitly
    // backs it up and chooses to replace it with the starter board.
    if (storageStatus === "loading" || storageStatus === "recovery_needed") return;

    const result = saveRecoveryItems(nextItems);
    if (!result.ok) {
      setStorageStatus("unavailable");
      setStorageMessage(result.message ?? "Recovery data could not be saved.");
    } else {
      setStorageStatus("ready");
      setStorageMessage(null);
    }
  }

  const openItems = useMemo(() => recovery.filter((item) => item.status !== "resolved"), [recovery]);
  const doneCount = recovery.length - openItems.length;
  const filteredRecovery = recovery.filter((item) => `${item.title} ${item.detail}`.toLowerCase().includes(query.toLowerCase()));

  function cycleStatus(item: RecoveryItem) {
    const next = item.status === "open" ? "in_progress" : item.status === "in_progress" ? "resolved" : "open";
    commitRecovery(recovery.map((entry) => entry.id === item.id ? { ...entry, status: next } : entry));
  }

  function addTask() {
    const title = newTask.trim();
    if (!title) return;
    commitRecovery([{ id: crypto.randomUUID(), title, detail: "Add details and an owner when you are ready.", status: "open", priority: "normal", owner: "You" }, ...recovery]);
    setNewTask("");
    setShowAddTask(false);
  }

  const currentCopy = sectionCopy[section];

  function startWithDefaultRecoveryBoard() {
    if (preservedData) downloadRecoveryBackup(preservedData);
    const result = saveRecoveryItems(initialRecoveryItems);
    setRecovery(initialRecoveryItems);
    setPreservedData(null);
    if (!result.ok) {
      setStorageStatus("unavailable");
      setStorageMessage(result.message ?? "The starter board could not be saved.");
      return;
    }
    setStorageStatus("ready");
    setStorageMessage("A backup of the unsupported saved data was downloaded before the starter board replaced it.");
  }

  return <div className="campus-app">
    {mobileNavOpen && <button className="mobile-backdrop" aria-label="Close navigation" onClick={() => setMobileNavOpen(false)} type="button"/>}
    <aside className={`sidebar ${mobileNavOpen ? "open" : ""}`} aria-label="Campus navigation">
      <div className="brand-lockup">
        <IconMark/>
        <div><div className="brand-name">SAGE <span>CAMPUS</span></div><div className="brand-caption">PERSONAL UNIVERSITY</div></div>
        <button className="mobile-close icon-button" onClick={() => setMobileNavOpen(false)} aria-label="Close menu"><X size={18}/></button>
      </div>
      <div className="institution-card" aria-label="Student institution and programme">
        <div className="institution-avatar">BU</div>
        <div className="institution-copy"><strong>Your university</strong><span>Programme and level to configure</span></div>
      </div>
      <nav className="main-nav" aria-label="Main navigation">
        {navGroups.map((group) => <div className="nav-group" key={group.label}>
          <div className="nav-label">{group.label}</div>
          {group.items.map((item) => {
            const Icon = item.icon;
            return <button key={item.id} type="button" className={`nav-item ${section === item.id ? "active" : ""}`} aria-current={section === item.id ? "page" : undefined} onClick={() => { setSection(item.id as Section); setMobileNavOpen(false); }}>
              <Icon size={17} strokeWidth={1.9}/><span>{item.label}</span>{"tag" in item && <small>{item.tag}</small>}
            </button>;
          })}
        </div>)}
      </nav>
      <div className="sidebar-bottom">
        <div className="sync-card"><div className="sync-icon"><ShieldCheck size={16}/></div><div><strong>Personal workspace</strong><span>{storageStatus === "ready" || storageStatus === "migrated" ? "Saved on this device" : storageStatus === "recovery_needed" ? "Saved data preserved" : "Local preview · sync unavailable"}</span></div></div>
        <button className="nav-item settings-item" type="button" onClick={() => setSection("records")}><GraduationCap size={17}/><span>Academic records</span></button>
        <div className="profile-row"><div className="profile-avatar">S</div><div className="profile-copy"><strong>Student profile</strong><span>Academic profile to configure</span></div></div>
      </div>
    </aside>

    <main className="main-area">
      <header className="topbar">
        <div className="topbar-left"><button className="mobile-menu icon-button" onClick={() => setMobileNavOpen(true)} aria-label="Open menu"><Menu size={20}/></button><div className="breadcrumb">Campus <span>/</span> <strong>{currentCopy.title}</strong></div></div>
        <div className="topbar-actions"><div className="session-chip"><span className="session-dot"/> Academic session · to confirm</div></div>
      </header>

      <div className="page-content">
        <div className="page-heading"><div><div className="eyebrow">YOUR ACADEMIC SPACE</div><h1>{currentCopy.title}</h1><p>{currentCopy.subtitle}</p></div></div>

        {storageMessage && <section className={`storage-notice ${storageStatus === "recovery_needed" ? "warning" : "info"}`} role="status">
          <div><strong>{storageStatus === "recovery_needed" ? "Saved data needs attention" : storageStatus === "unavailable" ? "Local saving is unavailable" : "Local data status"}</strong><span>{storageMessage}</span></div>
          {preservedData && <div className="storage-actions"><button className="secondary-button" type="button" onClick={() => downloadRecoveryBackup(preservedData)}>Download preserved data</button><button className="secondary-button" type="button" onClick={startWithDefaultRecoveryBoard}>Back up and replace with starter tasks</button></div>}
        </section>}

        {section === "overview" && <>
          <div className="welcome-banner"><div className="welcome-copy"><span className="welcome-kicker"><Sparkles size={13}/> YOUR PERSONAL ACADEMIC OPERATING SYSTEM</span><h2>Build understanding.<br/><em>Earn your progress.</em></h2><p>Your courses, teaching, practical preparation and academic plans belong in one organised place.</p><button className="primary-button" onClick={() => setSection("courses")}>Explore my courses <ArrowRight size={16}/></button></div><div className="welcome-art"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-core"><GraduationCap size={42}/></div><div className="art-float float-a"><BookOpen size={17}/></div><div className="art-float float-b"><BrainCircuit size={17}/></div><div className="art-float float-c"><Target size={17}/></div></div></div>
          <div className="metrics-grid">
            <MetricCard label="COURSES TRACKED" value={String(initialCourses.length).padStart(2, "0")} caption="Configured course records" icon={BookMarked} accent="blue"/>
            <MetricCard label="OPEN PRIORITIES" value={String(openItems.length).padStart(2,"0")} caption="Academic recovery items" icon={Target} accent="amber"/>
            <MetricCard label="RESOLVED" value={String(doneCount).padStart(2,"0")} caption="Tasks marked complete" icon={CheckCircle2} accent="green"/>
            <MetricCard label="CGPA" value="—" caption="Awaiting official results" icon={GraduationCap} accent="violet"/>
          </div>
          <div className="dashboard-grid">
            <section className="panel recovery-panel">
              <div className="panel-heading"><div><div className="panel-kicker">STAY IN CONTROL</div><h3>Academic recovery</h3><p>Resolve the highest-risk admin items first.</p></div><button className="text-button" onClick={() => setSection("planner")}>View planner <ArrowRight size={14}/></button></div>
              <div className="recovery-list">{openItems.slice(0,4).map((item) => <div className="recovery-row" key={item.id}><button className={`task-check ${item.status === "resolved" ? "checked" : ""}`} onClick={() => cycleStatus(item)} aria-label={`Update ${item.title}`}>{item.status === "resolved" ? <Check size={14}/> : item.status === "in_progress" ? <span className="half-check"/> : null}</button><div className="recovery-copy"><strong>{item.title}</strong><span>{item.detail}</span></div><StatusPill tone={item.priority === "high" ? "warning" : "neutral"}>{item.status === "in_progress" ? "In progress" : item.priority === "high" ? "Priority" : "Open"}</StatusPill></div>)}{openItems.length === 0 && <div className="empty-state"><CheckCircle2 size={22}/>All current recovery items are marked resolved.</div>}</div>
              <button className="panel-footer-button" onClick={() => setSection("planner")}>Open recovery board <ArrowRight size={15}/></button>
            </section>
            <section className="panel faculty-panel">
              <div className="panel-heading"><div><div className="panel-kicker">YOUR LEARNING TEAM</div><h3>AI faculty</h3><p>Specialist teaching roles, built around your courses.</p></div><div className="faculty-symbol"><BrainCircuit size={21}/></div></div>
              <div className="faculty-preview"><div className="faculty-avatar professor"><GraduationCap size={19}/></div><div><strong>Subject Professor</strong><span>Structured lectures and explanations</span></div><StatusPill tone="info">Planned</StatusPill></div>
              <div className="faculty-preview"><div className="faculty-avatar examiner"><ClipboardList size={18}/></div><div><strong>Examiner</strong><span>Practice tests and feedback</span></div><StatusPill tone="info">Planned</StatusPill></div>
              <div className="faculty-preview"><div className="faculty-avatar researcher"><Microscope size={18}/></div><div><strong>Research Supervisor</strong><span>Source-based academic research</span></div><StatusPill tone="info">Planned</StatusPill></div>
              <button className="panel-footer-button" onClick={() => setSection("faculty")}>Explore faculty roles <ArrowRight size={15}/></button>
            </section>
          </div>
          <section className="panel course-strip"><div className="panel-heading"><div><div className="panel-kicker">ACADEMIC REGISTRY</div><h3>Course overview</h3><p>Your course records will appear here once configured.</p></div><button className="text-button" onClick={() => setSection("courses")}>All courses <ArrowRight size={14}/></button></div><div className="course-cards">{initialCourses.length === 0 ? <div className="empty-state">No courses have been configured yet.</div> : initialCourses.map((course) => <div className="course-card" key={course.id}><div className="course-card-top"><span className="course-code">{course.code}</span><span className="course-symbol"><BookOpen size={17}/></span></div><h4>{course.title}</h4><p>{course.note}</p><div className="course-card-bottom"><span>Credits: {course.credits ?? "To confirm"}</span><StatusPill tone={course.practicalStatus === "not_registered" ? "warning" : "info"}>{course.practicalStatus ? statusLabel(course.practicalStatus) : statusLabel(course.theoryStatus)}</StatusPill></div></div>)}</div></section>
          <div className="disclaimer-line"><ShieldCheck size={14}/> Initial records are based on what you reported. They are not official university records and must be verified.</div>
        </>}

        {section === "courses" && <section className="panel content-panel"><div className="panel-heading"><div><div className="panel-kicker">YOUR PROGRAMME</div><h3>Course registry</h3><p>Course codes, credit units and registration states must come from your own verified academic records.</p></div><StatusPill tone="info">Not configured</StatusPill></div><div className="table-wrap"><table><thead><tr><th>Course</th><th>Credit units</th><th>Theory</th><th>Practical</th></tr></thead><tbody>{initialCourses.map(c=><tr key={c.id}><td><strong>{c.title}</strong><small>{c.code}</small></td><td>{c.credits ?? "TBC"}</td><td><StatusPill tone="warning">{statusLabel(c.theoryStatus)}</StatusPill></td><td>{c.practicalStatus ? <StatusPill tone={c.practicalStatus === "not_registered" ? "warning" : "info"}>{statusLabel(c.practicalStatus)}</StatusPill> : "—"}</td></tr>)}</tbody></table>{initialCourses.length === 0 && <div className="empty-state">No course records yet. Add them after reviewing your registration evidence.</div>}</div><div className="callout"><ShieldCheck size={17}/><div><strong>Academic data integrity</strong><span>Only mark information as verified when you have reliable official evidence.</span></div></div></section>}

        {section === "planner" && <section className="panel content-panel"><div className="panel-heading"><div><div className="panel-kicker">NEXT ACTIONS</div><h3>Academic recovery board</h3><p>Mark progress only after the action has actually happened.</p></div><button className="primary-button compact" onClick={() => setShowAddTask(true)}><Plus size={15}/> Add task</button></div><div className="toolbar"><label className="search-box"><Search size={16}/><input aria-label="Search recovery items" type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search recovery items"/></label><span className="muted-text">{openItems.length} open · {doneCount} resolved</span></div><div className="recovery-list expanded">{filteredRecovery.map(item=><div className="recovery-row" key={item.id}><button className={`task-check ${item.status === "resolved" ? "checked" : ""}`} onClick={()=>cycleStatus(item)} aria-label={`Update ${item.title}`}>{item.status === "resolved" ? <Check size={14}/> : item.status === "in_progress" ? <span className="half-check"/> : null}</button><div className="recovery-copy"><strong>{item.title}</strong><span>{item.detail}</span><small>Owner: {item.owner}</small></div><StatusPill tone={item.status === "resolved" ? "success" : item.priority === "high" ? "warning" : "neutral"}>{item.status.replace("_"," ")}</StatusPill></div>)}{filteredRecovery.length === 0 && <div className="empty-state">No recovery tasks match this search.</div>}</div>{showAddTask && <div className="modal-backdrop" onKeyDown={(event) => { if (event.key === "Escape") setShowAddTask(false); }}><div className="modal-card" role="dialog" aria-modal="true" aria-labelledby="new-task-title"><div className="modal-heading"><div><h3 id="new-task-title">New recovery task</h3><p>Add a concrete next action.</p></div><button className="icon-button" type="button" onClick={()=>setShowAddTask(false)} aria-label="Close"><X size={18}/></button></div><input className="modal-input" value={newTask} onChange={e=>setNewTask(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addTask()} placeholder="e.g. Ask coordinator for make-up schedule" autoFocus/><div className="modal-actions"><button className="secondary-button" type="button" onClick={()=>setShowAddTask(false)}>Cancel</button><button className="primary-button compact" type="button" onClick={addTask} disabled={!newTask.trim()}>Add task</button></div></div></div>}</section>}

        {section !== "overview" && section !== "courses" && section !== "planner" && <section className="feature-grid">{getFeatureCards(section).map((card) => <div className="panel feature-card" key={card.title}><div className={`feature-icon ${card.color}`}><card.icon size={21}/></div><h3>{card.title}</h3><p>{card.description}</p><StatusPill tone="info">Planned milestone</StatusPill></div>)}</section>}

        <footer className="page-footer"><span>SAGE CAMPUS <b>·</b> FOUNDATION 0.1.0</span><span>Personal academic workspace <b>·</b> Local preview</span></footer>
      </div>
    </main>
  </div>;
}

function getFeatureCards(section: Section) {
  const cards: Record<Exclude<Section,"overview"|"courses"|"planner">, { title: string; description: string; icon: ElementType; color: string }[]> = {
    faculty: [
      { title: "Subject Professor", description: "Deliver syllabus-aligned lectures with worked examples, visual explanations and checks for understanding.", icon: GraduationCap, color: "blue" },
      { title: "Teaching Assistant", description: "Break difficult concepts into smaller steps and help repair prerequisite knowledge gaps.", icon: MessageSquareText, color: "violet" },
      { title: "Examiner", description: "Build timed practice assessments and return rubric-based feedback after submission.", icon: ClipboardList, color: "amber" },
      { title: "Academic Adviser", description: "Monitor course progress, registration tasks, deadlines and progression requirements.", icon: ShieldCheck, color: "green" },
    ],
    library: [
      { title: "Course documents", description: "Store lecture notes, manuals, handouts and approved reading material by course.", icon: Library, color: "blue" },
      { title: "Source-aware search", description: "Find relevant passages and preserve document titles and page references.", icon: Search, color: "violet" },
      { title: "Study transformations", description: "Turn selected material into lesson outlines, revision notes and flashcards.", icon: BookMarked, color: "amber" },
    ],
    assignments: [
      { title: "Practice assignments", description: "Generate extra work tied to a course objective. Clearly labelled as practice, not lecturer-issued work.", icon: ClipboardList, color: "blue" },
      { title: "Submission workspace", description: "Keep instructions, drafts, due dates and feedback together.", icon: CheckCircle2, color: "green" },
      { title: "Marking rubrics", description: "Evaluate practice submissions against transparent criteria and explain gaps.", icon: Target, color: "amber" },
    ],
    research: [
      { title: "Academic discovery", description: "Find relevant papers and credible sources for a defined course topic.", icon: Search, color: "blue" },
      { title: "Literature review", description: "Compare claims, methods, findings and limitations with traceable citations.", icon: BookOpen, color: "violet" },
      { title: "Project workspace", description: "Organise research questions, notes, datasets, code and references.", icon: Microscope, color: "green" },
    ],
    labs: [
      { title: "Physics laboratory", description: "Prepare for experiments, understand apparatus and record observations from real sessions.", icon: FlaskConical, color: "blue" },
      { title: "Hardware laboratory", description: "Study components and systems using your course manual and instructor requirements.", icon: Settings2, color: "amber" },
      { title: "Data Science lab", description: "Build programming, statistics and data analysis exercises in a controlled workspace.", icon: Activity, color: "violet" },
    ],
    records: [
      { title: "Official academic record", description: "Store confirmed course results and credit units with their source and verification date.", icon: GraduationCap, color: "blue" },
      { title: "GPA and CGPA", description: "Calculate results using your department's verified grading scale, not an assumed scale.", icon: Activity, color: "green" },
      { title: "Academic goals", description: "Track your First-Class target separately from official university classifications.", icon: Target, color: "amber" },
    ],
  };
  return cards[section as keyof typeof cards] ?? [];
}
