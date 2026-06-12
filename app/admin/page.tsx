import { DesktopShell } from '@/components/layout/desktop-shell';
import { Card, CardTitle } from '@/components/ui/card';
export default function AdminPage(){ return <DesktopShell title="学校サマリー" mode="admin"><div className="grid gap-4 lg:grid-cols-4">{[['在籍生徒','128名'],['平均出席率','82%'],['未提出課題','34件'],['重要未読','18名']].map(([k,v])=><Card key={k}><CardTitle>{k}</CardTitle><p className="text-3xl font-black">{v}</p></Card>)}</div><Card className="mt-6"><CardTitle>Demo通信高校</CardTitle><p className="leading-7">学校ごとの出席率・必要回数・レポート条件・通知基準・権限を設定できます。デモデータはすべて架空です。</p></Card></DesktopShell> }
