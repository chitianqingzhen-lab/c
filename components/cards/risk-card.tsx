import { AlertTriangle, CheckCircle2, ShieldAlert } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { RiskLevel } from '@/types/app';
const label = { critical:'危険', warning:'注意', ok:'OK' };
export function RiskCard({ level, messages }: { level: RiskLevel; messages: string[] }) { const Icon = level==='critical'?ShieldAlert:level==='warning'?AlertTriangle:CheckCircle2; return <Card className={level==='critical'?'border-rose-200 bg-rose-50 dark:bg-rose-950/30':level==='warning'?'border-amber-200 bg-amber-50 dark:bg-amber-950/30':'border-emerald-200 bg-emerald-50 dark:bg-emerald-950/30'}><div className="flex items-start gap-4"><Icon className="mt-1 h-7 w-7" /><div className="flex-1"><Badge tone={level}>{label[level]}</Badge><h2 className="mt-3 text-2xl font-black">今日の総合ステータス</h2><p className="mt-2 text-sm leading-6 text-slate-700 dark:text-slate-200">{messages[0] ?? '大きな確認事項はありません。今日の予定を確認しましょう。'}</p></div></div></Card>; }
