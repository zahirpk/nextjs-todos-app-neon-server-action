import PostsList from "../components/PostsList";
import { getPosts } from "./action/useraction";
export default async function Page() {
  // Fetch posts from server
  const posts = await getPosts();

  return (
    <div className="p-6">
      {/* Pass posts as prop to client component */}
      <PostsList posts={posts} />
    </div>
  );
}
