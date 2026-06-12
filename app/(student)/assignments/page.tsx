import { MobileShell } from '@/components/layout/mobile-shell';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Tabs } from '@/components/ui/tabs';
import { assignments } from '@/lib/queries/demo-data';
import { dueLabel } from '@/lib/utils/date';
export default function AssignmentsPage() { return <MobileShell title="課題"><Tabs tabs={['未提出','提出済み','期限切れ']} active="未提出" /><div className="flex gap-2 overflow-x-auto">{['すべて','数学','英語','国語','理科'].map(s=><Badge key={s}>{s}</Badge>)}</div>{assignments.map(a=>{ const overdue = a.status!=='submitted' && new Date(a.due_at)<new Date(); return <Card key={a.id} className={overdue?'border-rose-200':''}><div className="flex items-start justify-between gap-3"><div><Badge tone={a.status==='submitted'?'ok':overdue?'critical':'warning'}>{a.status==='submitted'?'提出済み':overdue?'期限切れ':'未提出'}</Badge><h2 className="mt-3 text-lg font-black">{a.title}</h2><p className="text-sm text-slate-500">{a.subject}・{a.assignment_type}</p></div><Badge tone={overdue?'critical':'slate'}>{dueLabel(a.due_at)}</Badge></div></Card>})}</MobileShell>; }
