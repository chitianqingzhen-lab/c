import { DesktopShell } from '@/components/layout/desktop-shell';
import { Card } from '@/components/ui/card';
import { Input, Textarea } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
export default function NewAnnouncementPage(){ return <DesktopShell title="お知らせ作成" mode="admin"><Card className="max-w-2xl space-y-4"><Input placeholder="タイトル" /><Textarea placeholder="本文" /><div className="grid gap-4 md:grid-cols-3"><Input placeholder="importance" defaultValue="important" /><Input placeholder="category" defaultValue="general" /><Input placeholder="target_scope" defaultValue="school" /></div><Button>作成する</Button></Card></DesktopShell> }
