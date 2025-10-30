
import cookie from 'cookie';
import fetch from 'node-fetch';
export default async function handler(req,res){
  const { method } = req;
  if (method === 'GET' && req.query.action === 'likes'){
    const postId = req.query.postId;
    const r = await fetch(`${process.env.NEXT_PUBLIC_WP_URL}/wp-json/headless/v1/post/${postId}/likes`);
    const data = await r.json();
    return res.status(r.status).json(data);
  }
  if (method === 'POST' && req.query.action === 'toggle-like'){
    const cookies = cookie.parse(req.headers.cookie || '');
    const token = cookies[process.env.JWT_COOKIE_NAME || 'wp_jwt'];
    if (!token) return res.status(401).json({ message: 'Not authenticated' });
    const { postId } = req.body;
    const r = await fetch(`${process.env.NEXT_PUBLIC_WP_URL}/wp-json/headless/v1/post/${postId}/like`, { method: 'POST', headers: { Authorization: `Bearer ${token}` } });
    const data = await r.json();
    return res.status(r.status).json(data);
  }
  return res.status(400).json({ message: 'Bad request' });
}
