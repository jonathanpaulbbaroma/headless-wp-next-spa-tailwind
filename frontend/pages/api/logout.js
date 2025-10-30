
import cookie from 'cookie';
export default function handler(req,res){
  res.setHeader('Set-Cookie', cookie.serialize(process.env.JWT_COOKIE_NAME || 'wp_jwt', '', { httpOnly: true, secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 0, sameSite: 'lax' }));
  res.status(200).json({ ok: true });
}
