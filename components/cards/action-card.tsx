import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { ActionCard as ActionCardType } from '@/types/app';
export function ActionCard({ action }: { action: ActionCardType }) { return <Link href={action.href}><Card className="transition hover:-translate-y-0.5"><div className="flex items-center gap-3"><Badge tone={action.level}>{action.level==='critical'?'危険':action.level==='warning'?'注意':'確認'}</Badge><div className="min-w-0 flex-1"><h3 className="font-black">{action.title}</h3><p className="mt-1 line-clamp-2 text-sm text-slate-600 dark:text-slate-300">{action.body}</p></div><ChevronRight className="h-5 w-5 text-slate-400" /></div></Card></Link>; }
