import { useState } from "react";
import API from "../api/axios";
import { Link } from "react-router-dom";

<Link to={`/post/${post._id}`}>
  <img src={post.imageUrl} width="300" />
</Link>

export default function PostCard({ post, refreshFeed }) {
  const [commentText, setCommentText] = useState("");

  const handleLike = async () => {
    await API.post(`/posts/like/${post._id}`);
    refreshFeed();
  };

  const handleUnlike = async () => {
    await API.post(`/posts/unlike/${post._id}`);
    refreshFeed();
  };

  const addComment = async () => {
    if (!commentText) return;
    await API.post(`/posts/comment/${post._id}`, {
      text: commentText
    });
    setCommentText("");
    refreshFeed();
  };

  return (
    <div style={{ border: "1px solid gray", margin: 20, padding: 10 }}>
      <h4>{post.user.username}</h4>

      <img
        src={post.imageUrl}
        alt="post"
        width="300"
        style={{ display: "block" }}
      />

      <p><b>Caption:</b> {post.caption}</p>

      <p>❤️ {post.likes.length} likes</p>

      <button onClick={handleLike}>Like</button>
      <button onClick={handleUnlike}>Unlike</button>

      <hr />

      <h5>Comments</h5>
      {post.comments.map((c) => (
        <p key={c._id}>
          <b>{c.user.username}:</b> {c.text}
        </p>
      ))}

      <input
        placeholder="Add a comment"
        value={commentText}
        onChange={(e) => setCommentText(e.target.value)}
      />
      <button onClick={addComment}>Post</button>
    </div>
  );
}
