import type { AstroIntegration } from 'astro';
type Web = 'hodinarium' | 'horologie' | 'fotky';
export function jePrepnuto(web: Web, env?: string): boolean;
export function nahradAdresy(text: string, env?: string): string;
export function robotsTxt(web: 'hodinarium' | 'horologie'): string;
export default function webAdresy(web: 'hodinarium' | 'horologie'): AstroIntegration;
