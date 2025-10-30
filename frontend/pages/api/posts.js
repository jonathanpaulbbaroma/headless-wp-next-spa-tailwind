
import cookie from 'cookie';
import fetch from 'node-fetch';
export default async function handler(req,res){
  if (req.method !== 'POST') return res.status(405).end();
  const cookies = cookie.parse(req.headers.cookie || '');
  const token = cookies[process.env.JWT_COOKIE_NAME || 'wp_jwt'];
  if (!token) return res.status(401).json({ message: 'Not authenticated' });
  const r = await fetch(`${process.env.NEXT_PUBLIC_WP_URL}/wp-json/wp/v2/posts`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }, body: JSON.stringify(req.body) });
  const text = await r.text();
  try { return res.status(r.status).json(JSON.parse(text)); } catch(e) { return res.status(r.status).send(text); }
}
