
import fetch from 'node-fetch';
const WP_URL = process.env.NEXT_PUBLIC_WP_URL;
const API_KEY = process.env.NEXT_PUBLIC_API_KEY;
export async function wpFetch(path, opts = {}){
  const url = `${WP_URL}/wp-json${path.startsWith('/') ? path : '/' + path}`;
  const headers = opts.headers || {};
  if (API_KEY) headers['x-api-key'] = API_KEY;
  const res = await fetch(url, { ...opts, headers });
  const text = await res.text();
  try { return { status: res.status, data: JSON.parse(text) } } catch(e){ return { status: res.status, data: text } }
}
