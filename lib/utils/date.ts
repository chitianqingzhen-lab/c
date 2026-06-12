import { differenceInCalendarDays, format, isToday, isTomorrow, parseISO } from 'date-fns';
import { ja } from 'date-fns/locale';
export function formatJaDate(value: string) { const d = parseISO(value); return format(d, 'M月d日(E) HH:mm', { locale: ja }); }
export function dueLabel(value: string) { const days = differenceInCalendarDays(parseISO(value), new Date()); if (days < 0) return `${Math.abs(days)}日超過`; if (isToday(parseISO(value))) return '今日締切'; if (isTomorrow(parseISO(value))) return '明日締切'; return `あと${days}日`; }
