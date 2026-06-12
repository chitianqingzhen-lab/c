import Link from 'next/link';
import { MobileShell } from '@/components/layout/mobile-shell';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { questions } from '@/lib/queries/demo-data';
export default function QuestionsPage(){ return <MobileShell title="質問"><Button className="w-full">構造化フォームで質問する</Button>{questions.map(q=><Link key={q.id} href={`/questions/${q.id}`}><Card><Badge tone={q.status==='answered'?'green':q.status==='open'?'amber':'slate'}>{q.status}</Badge><h2 className="mt-3 font-black">{q.title}</h2><p className="text-sm text-slate-500">自由雑談ではなく、先生に紐づく質問スレッドです</p></Card></Link>)}</MobileShell> }
