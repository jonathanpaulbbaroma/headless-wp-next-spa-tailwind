
import { useState } from 'react';
export default function LoginForm(){
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [err, setErr] = useState(null);
  async function submit(e){ e.preventDefault(); setErr(null);
    const r = await fetch('/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username: user, password: pass }) });
    if (r.ok){ window.location.href = '/'; } else { const data = await r.json(); setErr(data?.message || 'Login failed'); }
  }
  return (
    <form onSubmit={submit} className="p-4 border rounded max-w-md bg-white">
      {err && <div className="text-red-600">{err}</div>}
      <label className="block mb-2">Username<input className="w-full border p-2" value={user} onChange={e=>setUser(e.target.value)} /></label>
      <label className="block mb-2">Password<input type="password" className="w-full border p-2" value={pass} onChange={e=>setPass(e.target.value)} /></label>
      <button className="px-4 py-2 bg-indigo-600 text-white rounded" type="submit">Login</button>
    </form>
  );
}
