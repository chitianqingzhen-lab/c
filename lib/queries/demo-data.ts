import { addDays, addHours, subDays } from 'date-fns';
import type { AppUser, Assignment, AttendanceSummary } from '@/types/app';
const iso = (d: Date) => d.toISOString();
export const demoUsers: AppUser[] = [
 { id:'admin', email:'admin@example.com', name:'管理者 花子', role:'school_admin', school_id:'school-demo' },
 { id:'teacher', email:'teacher@example.com', name:'数学 太郎', role:'teacher', school_id:'school-demo' },
 { id:'homeroom', email:'homeroom@example.com', name:'担任 みどり', role:'homeroom_teacher', school_id:'school-demo', class_id:'class-2a' },
 { id:'student1', email:'student1@example.com', name:'佐藤 あおい', role:'student', school_id:'school-demo', class_id:'class-2a' },
 { id:'student2', email:'student2@example.com', name:'鈴木 ひなた', role:'student', school_id:'school-demo', class_id:'class-2a' },
 { id:'student3', email:'student3@example.com', name:'田中 そら', role:'student', school_id:'school-demo', class_id:'class-2b' }
];
export const assignments: Assignment[] = [
 { id:'a1', title:'二次関数レポート1', subject:'数学', assignment_type:'report', due_at:iso(subDays(new Date(), 1)), status:'not_started', class_subject_id:'cs-math-2a' },
 { id:'a2', title:'英文法チェック', subject:'英語', assignment_type:'homework', due_at:iso(new Date()), status:'not_started', class_subject_id:'cs-eng-2a' },
 { id:'a3', title:'古典フォーム', subject:'国語', assignment_type:'form', due_at:iso(addDays(new Date(), 1)), status:'not_started', class_subject_id:'cs-jp-2a' },
 { id:'a4', title:'化学基礎レポート', subject:'理科', assignment_type:'report', due_at:iso(addDays(new Date(), 4)), status:'not_started', class_subject_id:'cs-sci-2a' },
 { id:'a5', title:'読解ワーク', subject:'英語', assignment_type:'report', due_at:iso(addDays(new Date(), 9)), status:'submitted', class_subject_id:'cs-eng-2a' },
 { id:'a6', title:'漢字小テスト', subject:'国語', assignment_type:'homework', due_at:iso(subDays(new Date(), 5)), status:'submitted', class_subject_id:'cs-jp-2a' },
 { id:'a7', title:'数学確認フォーム', subject:'数学', assignment_type:'form', due_at:iso(addDays(new Date(), 14)), status:'not_started', class_subject_id:'cs-math-2a' },
 { id:'a8', title:'実験動画感想', subject:'理科', assignment_type:'homework', due_at:iso(addDays(new Date(), 2)), status:'not_started', class_subject_id:'cs-sci-2a' }
];
export const attendance: AttendanceSummary[] = [
 { subject:'数学', rate:.55, attendedSchooling:1, submittedReports:1, rule:{ min_attendance_rate:60, min_schooling_sessions:2, min_report_submissions:2, late_weight:.5, early_leave_weight:.5, absence_weight:0, caution_buffer_rate:5 }, level:'critical', messages:['現在、必要条件を下回っています。次回以降の出席を確認してください','必要出席まであと1回','あと1件提出が必要です'] },
 { subject:'英語', rate:.82, attendedSchooling:1, submittedReports:1, rule:{ min_attendance_rate:70, min_schooling_sessions:2, min_report_submissions:1, late_weight:.5, early_leave_weight:.5, absence_weight:0, caution_buffer_rate:5 }, level:'warning', messages:['必要出席まであと1回'] },
 { subject:'国語', rate:.95, attendedSchooling:2, submittedReports:2, rule:{ min_attendance_rate:70, min_schooling_sessions:2, min_report_submissions:2, late_weight:.5, early_leave_weight:.5, absence_weight:0, caution_buffer_rate:5 }, level:'ok', messages:[] }
];
export const events = [ { id:'e1', title:'数学スクーリング', starts_at:iso(addDays(new Date(), 3)), event_type:'schooling' }, { id:'e2', title:'進路面談', starts_at:iso(addDays(new Date(), 6)), event_type:'career' }, { id:'e3', title:'理科試験関連説明', starts_at:iso(addDays(new Date(), 12)), event_type:'meeting' } ];
export const announcements = [ { id:'n1', title:'提出期限前の確認週間です', body:'必要な提出物を確認してください。', importance:'critical', category:'assignment', expires_at:iso(addDays(new Date(), 2)), read:false }, { id:'n2', title:'スクーリング教室変更', body:'数学の教室が変更になりました。', importance:'important', category:'event', expires_at:iso(addDays(new Date(), 5)), read:false }, { id:'n3', title:'進路ガイダンス案内', body:'希望者はフォームを確認してください。', importance:'normal', category:'career', expires_at:null, read:true }, { id:'n4', title:'文化行事のお知らせ', body:'詳細は後日案内します。', importance:'normal', category:'event', expires_at:null, read:false }, { id:'n5', title:'面談予約のお願い', body:'担任からの日程候補を確認してください。', importance:'important', category:'general', expires_at:iso(addDays(new Date(), 7)), read:false } ];
export const questions = [ { id:'q1', title:'数学レポートの問3について', category:'assignment', status:'answered', last_replied_at:iso(addHours(new Date(), -2)), unreadReply:true }, { id:'q2', title:'次回スクーリングの持ち物', category:'schooling', status:'open', last_replied_at:null, unreadReply:false }, { id:'q3', title:'進路面談の日程相談', category:'career', status:'closed', last_replied_at:iso(subDays(new Date(), 3)), unreadReply:false } ];
export const notifications = [ { id:'not1', type:'assignment_overdue', title:'期限切れの課題があります', body:'二次関数レポート1の提出状況を確認してください', created_at:iso(new Date()), read_at:null }, { id:'not2', type:'attendance_warning', title:'数学の条件を確認してください', body:'現在、必要条件を下回っています。先生に確認してください', created_at:iso(new Date()), read_at:null }, { id:'not3', type:'teacher_reply', title:'先生から返信があります', body:'数学レポートの問3について', created_at:iso(new Date()), read_at:null } ];
