import type React from 'react';
import { cn } from '@/lib/utils/cn';
export function Table(props: React.TableHTMLAttributes<HTMLTableElement>) { return <div className="overflow-x-auto"><table {...props} className={cn('w-full text-left text-sm', props.className)} /></div>; }
export function Th(props: React.ThHTMLAttributes<HTMLTableCellElement>) { return <th {...props} className={cn('border-b border-slate-200 px-3 py-3 font-bold dark:border-slate-800', props.className)} />; }
export function Td(props: React.TdHTMLAttributes<HTMLTableCellElement>) { return <td {...props} className={cn('border-b border-slate-100 px-3 py-3 dark:border-slate-800', props.className)} />; }
