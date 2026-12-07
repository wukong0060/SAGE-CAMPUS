export type AcademicStatus = "verified" | "submitted_unverified" | "not_registered" | "not_started" | "not_applicable" | "in_progress" | "completed";

export type RecoveryItem = {
  id: string;
  title: string;
  detail: string;
  status: "open" | "in_progress" | "resolved";
  priority: "high" | "normal";
  owner: string;
};

export type CourseRecord = {
  id: string;
  code: string;
  title: string;
  credits: number | null;
  theoryStatus: AcademicStatus;
  practicalStatus?: AcademicStatus;
  note: string;
};

// The public starter intentionally contains no personal institution, programme,
// registration, attendance or result data. Configure those details in the app.
export const initialCourses: CourseRecord[] = [];

export const initialRecoveryItems: RecoveryItem[] = [
  {
    id: "academic-profile",
    title: "Configure your academic profile",
    detail: "Add your institution, programme and level. Keep new values marked as student-provided until verified.",
    status: "open",
    priority: "normal",
    owner: "You",
  },
  {
    id: "course-registration",
    title: "Add your registered courses",
    detail: "Use your current registration evidence. Do not treat submitted or pending details as officially confirmed.",
    status: "open",
    priority: "normal",
    owner: "You",
  },
  {
    id: "course-materials",
    title: "Collect course materials",
    detail: "Add course outlines, lecture notes and practical manuals with their source information.",
    status: "open",
    priority: "normal",
    owner: "You",
  },
];

export function statusLabel(status: AcademicStatus): string {
  const labels: Record<AcademicStatus, string> = {
    verified: "Verified",
    submitted_unverified: "Submitted · not verified",
    not_registered: "Not registered",
    not_started: "Not started",
    not_applicable: "Not applicable",
    in_progress: "In progress",
    completed: "Completed",
  };
  return labels[status];
}
