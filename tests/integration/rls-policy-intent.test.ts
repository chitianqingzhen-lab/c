import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
describe('RLS migration intent', () => {
  const sql = readFileSync('supabase/migrations/0001_sukumie_mvp.sql','utf8');
  it('enables RLS for core private tables', () => { for (const table of ['assignment_submissions','attendance_records','questions','notifications']) expect(sql).toContain(`alter table ${table} enable row level security`); });
  it('contains relationship helper functions', () => { for (const fn of ['current_school_id','has_role','is_school_admin','teaches_class_subject','is_class_member','is_homeroom_teacher']) expect(sql).toContain(`function ${fn}`); });
});
