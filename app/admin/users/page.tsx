import { DesktopShell } from '@/components/layout/desktop-shell';
import { Card } from '@/components/ui/card';
import { Table, Td, Th } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { demoUsers } from '@/lib/queries/demo-data';
export default function UsersPage(){ return <DesktopShell title="ユーザー管理" mode="admin"><Card><Table><thead><tr><Th>氏名</Th><Th>Email</Th><Th>Role</Th><Th>Class</Th></tr></thead><tbody>{demoUsers.map(u=><tr key={u.id}><Td>{u.name}</Td><Td>{u.email}</Td><Td><Badge>{u.role}</Badge></Td><Td>{u.class_id ?? '-'}</Td></tr>)}</tbody></Table></Card></DesktopShell> }
