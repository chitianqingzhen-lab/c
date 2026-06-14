import { MobileShell } from '@/components/layout/mobile-shell';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { announcements } from '@/lib/queries/demo-data';
export default function AnnouncementsPage(){ return <MobileShell title="お知らせ">{announcements.map(a=><Card key={a.id} className={a.importance!=='normal'?'border-amber-200':''}><div className="flex gap-2"><Badge tone={a.importance==='critical'?'critical':a.importance==='important'?'warning':'slate'}>{a.importance}</Badge>{!a.read && <Badge tone="blue">未読</Badge>}</div><h2 className="mt-3 text-lg font-black">{a.title}</h2><p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{a.body}</p></Card>)}</MobileShell> }
