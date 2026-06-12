import { describe, expect, it } from 'vitest';
import { attendanceRate, resolveRisk, weightedPoints } from '@/lib/calculators/attendance';
const rule = { min_attendance_rate: 70, min_schooling_sessions: 2, min_report_submissions: 2, late_weight: .5, early_leave_weight: .5, absence_weight: 0, caution_buffer_rate: 5 };
describe('attendance calculator', () => {
  it('calculates weighted points by status', () => { expect(weightedPoints('present', rule)).toBe(1); expect(weightedPoints('late', rule)).toBe(.5); expect(weightedPoints('absent', rule)).toBe(0); expect(weightedPoints('excused', rule)).toBeNull(); });
  it('excludes excused records and returns null for zero counted records', () => { expect(attendanceRate([{ status:'excused', weighted_points:null }])).toBeNull(); expect(attendanceRate([{ status:'present', weighted_points:1 }, { status:'late', weighted_points:.5 }, { status:'excused', weighted_points:null }])).toBe(.75); });
  it('does not use final judgement wording and combines warning messages', () => { const result = resolveRisk({ overdueAssignments:0, dueSoonAssignments:0, rate:.5, attendedSchooling:1, submittedReports:1, rule }); expect(result.level).toBe('critical'); expect(result.messages).toContain('現在、必要条件を下回っています。次回以降の出席を確認してください'); expect(result.messages).toContain('必要出席まであと1回'); expect(result.messages).toContain('あと1件提出が必要です'); });
});
