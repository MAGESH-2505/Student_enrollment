// ─── Student Model ────────────────────────────────────────────────────────────
export interface Student {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  department: string;
  year: number;
  gpa: number;
  status: StudentStatus;
  enrolledDate: string;
  avatar: string;
  enrolledCourses: number[];
}

export type StudentStatus = 'Active' | 'Inactive' | 'Probation';

// ─── Course Model ─────────────────────────────────────────────────────────────
export interface Course {
  id: number;
  code: string;
  title: string;
  department: string;
  instructor: string;
  credits: number;
  totalSeats: number;
  enrolledCount: number;
  schedule: string;
  room: string;
  semester: string;
  fee: number;
  description: string;
  status: CourseStatus;
  startDate: string;
  endDate: string;
}

export type CourseStatus = 'Open' | 'Limited' | 'Full' | 'Closed';

// ─── Enrollment Model ─────────────────────────────────────────────────────────
export interface Enrollment {
  id: number;
  studentId: number;
  courseId: number;
  enrolledDate: string;
  grade: string | null;
  status: EnrollmentStatus;
}

export type EnrollmentStatus = 'Active' | 'Dropped' | 'Completed' | 'Pending';

// ─── Enriched types used across views ────────────────────────────────────────
export interface EnrollmentDetail extends Enrollment {
  student?: Student;
  course?: Course;
}

// ─── New Student form model ───────────────────────────────────────────────────
export class NewStudent {
  constructor(
    public firstName: string = '',
    public lastName: string = '',
    public email: string = '',
    public phone: string = '',
    public department: string = '',
    public year: number = 1,
    public gpa: number = 0
  ) {}
}

// ─── Enroll form model ────────────────────────────────────────────────────────
export class EnrollRequest {
  constructor(
    public studentId: number | null = null,
    public courseId: number | null = null,
    public notes: string = ''
  ) {}
}

// ─── Department list ──────────────────────────────────────────────────────────
export const DEPARTMENTS = [
  'Computer Science',
  'Mathematics',
  'Physics',
  'Engineering',
  'Business',
  'Biology',
  'Chemistry',
  'History',
  'Arts',
  'Psychology'
];

// ─── Dashboard stats ──────────────────────────────────────────────────────────
export interface DashboardStats {
  totalStudents: number;
  activeStudents: number;
  totalCourses: number;
  openCourses: number;
  totalEnrollments: number;
  activeEnrollments: number;
  avgGpa: number;
}
