
import { useRouter } from 'next/router';
import useSWR from 'swr';
const fetcher = url => fetch(url).then(r => r.json());
export default function PostDetail(){
  const router = useRouter();
  const { slug } = router.query;
  const { data: posts } = useSWR(slug ? `${process.env.NEXT_PUBLIC_WP_URL}/wp-json/wp/v2/posts?slug=${slug}&_embed` : null, fetcher);
  const post = posts?.[0];
  if (!post) return <div className="p-6">Loading...</div>;
  return (
    <article className="p-6">
      <h1 className="text-3xl">{post.title.rendered}</h1>
      <div className="mt-4 text-gray-800" dangerouslySetInnerHTML={{ __html: post.content.rendered }} />
    </article>
  );
}
