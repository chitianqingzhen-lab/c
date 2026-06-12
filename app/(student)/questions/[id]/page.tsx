import { MobileShell } from '@/components/layout/mobile-shell';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
export default async function QuestionDetailPage({ params }: { params: Promise<{ id: string }> }){ const { id } = await params; return <MobileShell title="質問詳細"><Card><p className="text-xs text-slate-500">質問ID: {id}</p><h2 className="mt-2 text-xl font-black">数学レポートの問3について</h2><p className="mt-3 leading-7">問3の途中式の書き方を確認したいです。</p></Card><Card><p className="font-bold">先生からの返信</p><p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">式の変形過程を1行ずつ書けば大丈夫です。次回提出前にもう一度確認してください。</p></Card><Textarea placeholder="追加で確認したい内容" /><Button>返信する</Button></MobileShell> }
