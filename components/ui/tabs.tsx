import { cn } from '@/lib/utils/cn';
export function Tabs({ tabs, active }: { tabs: string[]; active: string }) { return <div className="flex gap-2 overflow-x-auto rounded-2xl bg-slate-100 p-1 dark:bg-slate-900">{tabs.map(t => <button key={t} className={cn('min-h-10 flex-1 rounded-xl px-3 text-sm font-semibold', active===t && 'bg-white shadow-sm dark:bg-slate-800')}>{t}</button>)}</div>; }
