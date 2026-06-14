import { demoUsers } from '@/lib/queries/demo-data';
import type { Role } from '@/types/app';
export async function getCurrentUser(preferred?: Role) { return demoUsers.find(u => u.role === preferred) ?? demoUsers[3]; }
export function roleHome(role: Role) { if (role === 'school_admin') return '/admin'; if (role === 'teacher' || role === 'homeroom_teacher') return '/teacher'; return '/home'; }
