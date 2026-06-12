export type Role = 'school_admin' | 'teacher' | 'homeroom_teacher' | 'student';
export type RiskLevel = 'critical' | 'warning' | 'ok';
export type AssignmentType = 'report' | 'homework' | 'form';
export type AttendanceStatus = 'present' | 'late' | 'early_leave' | 'absent' | 'excused';
export type QuestionStatus = 'open' | 'answered' | 'closed';
export interface AppUser { id: string; email: string; name: string; role: Role; school_id: string; class_id?: string }
export interface Assignment { id: string; title: string; subject: string; assignment_type: AssignmentType; due_at: string; status: 'not_started' | 'submitted'; class_subject_id: string }
export interface AttendanceRule { min_attendance_rate?: number | null; min_schooling_sessions?: number | null; min_report_submissions?: number | null; late_weight: number; early_leave_weight: number; absence_weight: number; caution_buffer_rate: number }
export interface AttendanceSummary { subject: string; rate: number | null; attendedSchooling: number; submittedReports: number; rule: AttendanceRule; level: RiskLevel; messages: string[] }
export interface ActionCard { id: string; priority: number; level: RiskLevel; title: string; body: string; href: string; kind: 'assignment'|'announcement'|'attendance'|'event'|'reply' }
