import { pagine, reparti } from '../data/dati';
import { u } from '../lib';

export const GET = ({ site }: { site: URL }) => {
  const p = ['/', ...pagine.map(([h]) => h), ...reparti.map((r) => `/${r.id}/`), '/contatti/'].map((h) => `<url><loc>${new URL(u(h), site).href}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${p}</urlset>`, { headers: { 'Content-Type': 'application/xml' } });
};
