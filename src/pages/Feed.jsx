import { useEffect, useState } from "react";
import API from "../api/axios";
import PostCard from "../components/PostCard";

export default function Feed() {
  const [posts, setPosts] = useState([]);

  const fetchFeed = async () => {
    try {
      const res = await API.get("/posts/feed");
      setPosts(res.data);
    } catch (error) {
      alert("Failed to load feed");
    }
  };

  useEffect(() => {
    fetchFeed();
  }, []);

  return (
    <div>
      <h2>Home Feed</h2>

      {posts.length === 0 && <p>No posts to show</p>}

      {posts.map((post) => (
        <PostCard key={post._id} post={post} refreshFeed={fetchFeed} />
      ))}
    </div>
  );
}
