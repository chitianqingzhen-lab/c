# スクミエ MVP

通信制高校生が「今日やること」と「今の危険度」を3秒で理解するための、生徒中心の学校生活管理アプリMVPです。既存学校システムのコピーではなく、カード型UI・優先順位・補助文言を重視しています。

## 実装範囲

- Next.js App Router / TypeScript / Tailwind CSS
- Supabase SSR クライアント設定
- PostgreSQL migration、RLS、fake seed data
- 生徒: ホーム、課題、予定、お知らせ、質問、マイページ、in-app通知センター
- 先生: 対応が必要な生徒、未回答質問、生徒詳細
- 管理者: 学校サマリー、出席ルール設定、ユーザー管理、お知らせ作成
- PWA将来拡張用 `manifest.ts`（service worker / offline / push は未実装）

## 実装しないもの

AI学習コーチ、ランキング、ポイント、SNS投稿、自由雑談チャット、Web Push、メール通知、外部SaaS連携、ヨリソル連携、ID/パスワード預かり、保護者画面は実装していません。

## Fake data only

このリポジトリのデモデータはすべて架空です。本物の個人情報は入れないでください。外部サービスへのログイン・自動取得・スクレイピングは行いません。

## セットアップ

```bash
npm install
cp .env.example .env.local # 下記の値を設定
npm run dev
```

`.env.local` に必要な値:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key # scripts/seed-demo-users.ts 専用。クライアントに絶対に入れない
```

## Supabase プロジェクト作成と migration

1. Supabase で新規プロジェクトを作成します。
2. SQL Editor または Supabase CLI で `supabase/migrations/0001_sukumie_mvp.sql` を適用します。
3. `supabase/seed.sql` を適用します。
4. ローカル専用で demo auth users を作る場合のみ、環境変数を設定して次を実行します。

```bash
npm run seed:demo-users
```

`SUPABASE_SERVICE_ROLE_KEY` は server-side / local-only の seed script だけで使用します。`NEXT_PUBLIC_` 付きにしないでください。クライアントコードでは service role key を絶対に使いません。

## RLS policy の意図

全 public テーブルで RLS を enable し、default deny を採用しています。主な helper function は以下です。

- `current_school_id()`: ログインユーザーの学校を返す
- `has_role(role_name text, school_id uuid)`: 指定学校に scope したロール保持確認
- `has_role(role_name text)`: ログインユーザーの学校に scope したロール保持確認
- `is_school_admin(school_id uuid)`: 指定学校に scope した学校管理者確認
- `is_school_admin()`: ログインユーザーの学校に scope した学校管理者確認
- `teaches_class_subject(class_subject_id uuid)`: 担当 class_subject 確認
- `is_class_member(class_id uuid)`: 生徒本人のクラス所属確認
- `is_homeroom_teacher(class_id uuid)`: 担任クラス確認

Policy の基本方針:

- student は自分の提出・出席・質問・通知のみ
- teacher は自分の担当 `class_subject` に紐づく生徒関連データのみ
- homeroom_teacher は自分の担任クラス生徒データのみ
- school_admin は同一 school 内を CRUD 可能
- announcements は同一 school への read を許可し、作成は admin / teacher に限定
- attendance_rules と school_settings は admin が管理

## 出席危険度

`attendance_rules` は school default / course / subject / course+subject / class+subject の override を表現できます。解決優先順位は class+subject → course+subject → subject → course → school default です。MVP UI では危険度の補助文言として「現在、必要条件を下回っています」「必要出席まであとN回」「あとN件提出が必要です」を表示し、「単位を落とす」等の断定表現は使いません。

## テスト

```bash
npm run test
npm run build
```

テスト対象:

- weighted_points / attendance_rate 計算
- 出席危険度メッセージ
- home の critical card 優先順位
- migration 内の RLS enabled と helper function 存在確認

RLS の実データアクセス確認は Supabase プロジェクトで demo users を作成後、各 demo user でログインして確認してください。
