import { DesktopShell } from '@/components/layout/desktop-shell';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
export default function TeacherQuestionPage(){ return <DesktopShell title="質問対応" mode="teacher"><Card><h2 className="text-xl font-black">次回スクーリングの持ち物</h2><p className="mt-3">生徒からの構造化質問です。回答すると status は open から answered になります。</p></Card><div className="mt-4 space-y-3"><Textarea placeholder="先生の回答" /><Button>回答して answered にする</Button></div></DesktopShell> }
