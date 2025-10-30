
import useSWR from 'swr';
import PostList from '../components/posts/PostList';
const fetcher = url => fetch(url).then(r => r.json());
export default function Home(){
  const { data, error } = useSWR(`${process.env.NEXT_PUBLIC_WP_URL}/wp-json/wp/v2/posts?per_page=10&_embed`, fetcher);
  if (error) return <div className="p-6">Error loading posts</div>;
  if (!data) return <div className="p-6">Loading...</div>;
  return (
    <main className="p-6">
      <h1 className="text-2xl mb-4">Posts</h1>
      <PostList posts={data} />
    </main>
  );
}
