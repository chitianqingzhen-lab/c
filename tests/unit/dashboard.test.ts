import { describe, expect, it } from 'vitest';
import { addDays, subDays } from 'date-fns';
import { buildActionCards } from '@/lib/calculators/dashboard';
describe('student home priority', () => {
  it('orders critical cards by MVP priority', () => { const cards = buildActionCards({ assignments:[{id:'over',title:'期限切れ',subject:'数学',assignment_type:'report',due_at:subDays(new Date(),1).toISOString(),status:'not_started',class_subject_id:'cs1'},{id:'soon',title:'明日',subject:'英語',assignment_type:'homework',due_at:addDays(new Date(),1).toISOString(),status:'not_started',class_subject_id:'cs2'}], unreadImportantAnnouncements:[{id:'ann',title:'重要',expires_at:addDays(new Date(),2).toISOString()}], attendance:[{subject:'数学',rate:.5,attendedSchooling:1,submittedReports:1,rule:{min_attendance_rate:70,min_schooling_sessions:2,min_report_submissions:2,late_weight:.5,early_leave_weight:.5,absence_weight:0,caution_buffer_rate:5},level:'critical',messages:['現在、必要条件を下回っています']}], upcomingEvents:[{id:'e',title:'スクーリング',starts_at:addDays(new Date(),3).toISOString()}], unreadReplies:[{id:'q',title:'返信'}] }); expect(cards.map(c=>c.priority)).toEqual([1,2,3,4,5,6]); });
});
