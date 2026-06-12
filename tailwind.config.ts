import type { Config } from 'tailwindcss';
const config: Config = { darkMode: 'class', content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'], theme: { extend: { colors: { brand: {50:'#eef8ff',100:'#d9efff',500:'#2388d9',600:'#176eb5',900:'#12385c'} }, boxShadow: { soft: '0 16px 50px rgba(15, 23, 42, .08)' } } }, plugins: [] };
export default config;
