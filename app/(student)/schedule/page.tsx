import { MobileShell } from '@/components/layout/mobile-shell';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { assignments, events } from '@/lib/queries/demo-data';
import { formatJaDate } from '@/lib/utils/date';
export default function SchedulePage(){ const items=[...events.map(e=>({...e,kind:'予定',date:e.starts_at})),...assignments.map(a=>({id:a.id,title:`締切：${a.title}`,kind:'課題',date:a.due_at}))].sort((a,b)=>+new Date(a.date)-+new Date(b.date)); return <MobileShell title="予定">{items.map(i=><Card key={`${i.kind}-${i.id}`}><Badge tone={i.kind==='課題'?'amber':'blue'}>{i.kind}</Badge><h2 className="mt-3 font-black">{i.title}</h2><p className="text-sm text-slate-500">{formatJaDate(i.date)}</p></Card>)}</MobileShell> }
