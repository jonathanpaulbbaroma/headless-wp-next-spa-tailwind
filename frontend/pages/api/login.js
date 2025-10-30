
import { wpFetch } from '../../lib/serverClient';
import cookie from 'cookie';
export default async function handler(req,res){
  if (req.method !== 'POST') return res.status(405).end();
  const { username, password } = req.body;
  const { status, data } = await wpFetch('/jwt-auth/v1/token', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username, password }) });
  if (status !== 200) return res.status(status).json({ message: data?.message || 'Login failed' });
  const token = data.token;
  res.setHeader('Set-Cookie', cookie.serialize(process.env.JWT_COOKIE_NAME || 'wp_jwt', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 60*60*24*7, sameSite: 'lax' }));
  return res.status(200).json({ user: data.user_display_name });
}
