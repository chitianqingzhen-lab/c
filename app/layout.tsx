import type React from 'react';
import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'スクミエ', description: '通信制高校向け学校生活管理MVP' };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="ja"><body>{children}</body></html>; }
