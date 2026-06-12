import type { MetadataRoute } from 'next';
export default function manifest(): MetadataRoute.Manifest { return { name: 'スクミエ', short_name: 'スクミエ', description: '今日やることと危険度を3秒で確認', start_url: '/home', display: 'standalone', background_color: '#f8fafc', theme_color: '#2388d9', icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }] }; }
