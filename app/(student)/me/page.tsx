import { MobileShell } from '@/components/layout/mobile-shell';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { notifications } from '@/lib/queries/demo-data';
export default function MePage(){ return <MobileShell title="マイページ"><Card><h2 className="text-xl font-black">佐藤 あおい</h2><p className="text-sm text-slate-500">Demo通信高校 / 2年A / student1@example.com</p></Card><section id="notifications" className="space-y-3"><h2 className="font-black">通知センター</h2>{notifications.map(n=><Card key={n.id}><Badge tone={n.read_at?'slate':'blue'}>{n.type}</Badge><h3 className="mt-3 font-black">{n.title}</h3><p className="text-sm text-slate-600 dark:text-slate-300">{n.body}</p></Card>)}</section></MobileShell> }
