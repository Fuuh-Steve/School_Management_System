export type UserRole = 'student' | 'lecturer' | 'admin';

export interface AuthAccount {
  id: string;
  role: UserRole;
  name: string;
  email: string;
  password: string;
  institutionalId: string;
  titleOrProgram: string;
  department: string;
  avatarKey: 'student' | 'lecturer' | 'admin';
  yearLevel?: number;
  status?: 'Active' | 'Deactivated';
}

export interface StudentProfile {
  studentId: string;
  institutionalId: string;
  fullName: string;
  email: string;
  phone: string;
  address: string;
  emergencyContact: string;
  department: string;
  program: string;
  yearLevel: number;
  advisor: string;
}

export interface LecturerProfile {
  lecturerId: string;
  staffId: string;
  fullName: string;
  email: string;
  phone: string;
  officeLocation: string;
  department: string;
  academicRank: string;
  specialization: string;
}

export interface Course {
  id: string;
  code: string;
  title: string;
  department: string;
  credits: number;
  lecturerId: string;
  lecturerName: string;
  schedule: string;
  room: string;
  enrolled: number;
  capacity: number;
  term: string;
  level?: string;
  description: string;
  minYear?: number;
  eligibilityNote?: string;
}

export interface ExamSlot {
  id: string;
  courseId: string;
  courseCode: string;
  courseTitle: string;
  date: string;
  time: string;
  venue: string;
  seatRange: string;
  updatedAt: string;
}

export interface CourseMaterial {
  id: string;
  courseId: string;
  courseCode: string;
  title: string;
  type: 'Lecture Notes' | 'Lab Guide' | 'Reference Pack';
  fileName: string;
  size: string;
  uploadedAt: string;
  contentPreview: string;
}

export interface Assignment {
  id: string;
  courseId: string;
  courseCode: string;
  courseTitle: string;
  studentId: string;
  studentName: string;
  title: string;
  description?: string;
  dueDate: string;
  weight: string;
  status: 'Due Soon' | 'Submitted' | 'Graded';
  isLate?: boolean;
  submissionNote?: string;
  submittedAt?: string;
  score?: number;
  letterGrade?: string;
  feedback?: string;
}

export interface GradeRecord {
  id: string;
  courseCode: string;
  courseTitle: string;
  credits: number;
  term: string;
  midterm: number;
  coursework: number;
  finalExam: number | null;
  currentPercent: number;
  letterGrade: string;
  gradePoints: number;
}

export type CourseResultStatus = 'Draft' | 'Submitted' | 'Approved';

export interface CourseMarkRecord {
  id: string;
  courseId: string;
  courseCode: string;
  studentId: string;
  studentName: string;
  institutionalId: string;
  caScore: number | null;
  examScore: number | null;
  totalScore: number | null;
  letterGrade: string | null;
  gradePoints: number | null;
}

export interface LecturerMessage {
  id: string;
  courseId: string;
  courseCode: string;
  studentId: string;
  studentName: string;
  lecturerId: string;
  lecturerName: string;
  subject: string;
  body: string;
  sentAt: string;
  replyText?: string;
  repliedAt?: string;
}

export type AttendanceStatus = 'Present' | 'Late' | 'Excused' | 'Absent';

export interface AttendanceEntry {
  studentId: string;
  studentName: string;
  institutionalId: string;
  courseId: string;
  date: string;
  status: AttendanceStatus;
}

export interface DirectoryMember {
  id: string;
  institutionalId: string;
  name: string;
  email: string;
  role: 'Student' | 'Lecturer';
  department: string;
  programOrTitle: string;
  status: 'Active' | 'On Leave' | 'Academic Review' | 'Deactivated';
  yearOrTenure: string;
}

export interface TuitionRecord {
  id: string;
  studentId: string;
  studentName: string;
  department: string;
  term: string;
  amountDue: number;
  amountPaid: number;
  dueDate: string;
  status: 'Paid' | 'Pending' | 'Overdue';
}

export interface PaymentTransaction {
  id: string;
  receiptNo: string;
  studentId: string;
  studentName: string;
  amount: number;
  method: 'MTN Mobile Money' | 'Orange Money' | 'Bank Transfer / Card';
  reference: string;
  date: string;
  status: 'Confirmed' | 'Failed' | 'Cancelled';
}

export interface EnrollmentRequest {
  id: string;
  studentId: string;
  studentName: string;
  courseCode: string;
  courseTitle: string;
  requestType: 'Add Course' | 'Drop Course';
  submittedDate: string;
  reason: string;
  status: 'Pending' | 'Approved' | 'Declined' | 'Registered';
}

export interface TranscriptRequest {
  id: string;
  studentId: string;
  studentName: string;
  deliveryMethod: 'Official PDF' | 'Sealed Campus Pickup';
  recipient: string;
  purpose: string;
  submittedDate: string;
  status: 'Submitted' | 'Processing' | 'Ready';
}

export interface Announcement {
  id: string;
  title: string;
  body: string;
  authorName: string;
  authorRole: string;
  audience: 'All Campus' | 'Students' | 'Faculty' | string;
  category: 'Academic' | 'Deadline' | 'Campus';
  date: string;
}

export interface NotificationItem {
  id: string;
  studentId: string;
  title: string;
  message: string;
  category: 'Academic' | 'Finance' | 'System';
  date: string;
  read: boolean;
}

export interface AcademicSettings {
  registrationOpen: boolean;
  examTimetablePublished: boolean;
  resultsPublished: boolean;
  maxCourseLoadCredits: number;
  maxUploadSizeMb: number;
  passMarkPercent: number;
  defaultTuitionFcfa: number;
  academicEmailDomain: string;
}

export interface DepartmentRecord {
  id: string;
  code: string;
  name: string;
  headOfDepartment: string;
  building: string;
}

export interface AcademicLevelRecord {
  id: string;
  code: string;
  label: string;
  minCredits: number;
}

export interface AcademicSessionRecord {
  id: string;
  name: string;
  semester: 'Semester 1' | 'Semester 2';
  startDate: string;
  endDate: string;
  isActive: boolean;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actorName: string;
  actorRole: UserRole | 'system';
  action: string;
  target: string;
  details: string;
  immutable: true;
}
