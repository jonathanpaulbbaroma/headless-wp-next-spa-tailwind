
import PostEditor from '../../components/posts/PostEditor';
import { useRouter } from 'next/router';
export default function NewPost(){
  const router = useRouter();
  return (
    <div className="p-6">
      <h1 className="text-2xl mb-4">Create Post</h1>
      <PostEditor onSaved={(data)=>{ router.push(`/post/${data.slug}`); }} />
    </div>
  );
}
