
import { useState } from 'react';
export default function PostEditor({ initial = {}, onSaved }){
  const [title, setTitle] = useState(initial.title || '');
  const [content, setContent] = useState(initial.content || '');
  const [status, setStatus] = useState(initial.status || 'draft');
  const [err, setErr] = useState(null);
  async function save(e){ e.preventDefault(); setErr(null);
    const r = await fetch('/api/posts', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title, content, status }) });
    const data = await r.json();
    if (r.ok){ onSaved(data); } else { setErr(data?.message || 'Save failed'); }
  }
  return (
    <form onSubmit={save} className="p-4 border rounded bg-white">
      {err && <div className="text-red-600">{err}</div>}
      <input className="w-full border p-2 mb-2" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
      <textarea className="w-full border p-2 mb-2" placeholder="Content" value={content} onChange={e=>setContent(e.target.value)} />
      <select className="border p-2 mb-2" value={status} onChange={e=>setStatus(e.target.value)}>
        <option value="draft">Draft</option>
        <option value="publish">Publish</option>
      </select>
      <button className="px-4 py-2 bg-indigo-600 text-white rounded" type="submit">Save</button>
    </form>
  );
}
