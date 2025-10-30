
import useSWR from 'swr';

export default function PostCard({ post }){
  const fetcher = url => fetch(url).then(r => r.json());
  const { data: likes } = useSWR(`/api/proxy?action=likes&postId=${post.id}`, fetcher);

  async function toggleLike(){
    await fetch(`/api/proxy?action=toggle-like`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ postId: post.id }) });
    window.location.reload();
  }

  return (
    <article className="mb-6 p-4 border rounded bg-white">
      <h2 className="text-xl font-semibold"><a href={`/post/${post.slug}`}>{post.title.rendered}</a></h2>
      <div className="text-sm text-gray-700 mt-2" dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }} />
      <div className="mt-3">
        <button className="px-3 py-1 rounded bg-indigo-500 text-white" onClick={toggleLike}>Like ({likes ? likes.likes_count : '—'})</button>
      </div>
    </article>
  );
}
