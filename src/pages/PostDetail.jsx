import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";

export default function PostDetail() {
  const { postId } = useParams();
  const [post, setPost] = useState(null);
  const [comment, setComment] = useState("");

  const fetchPost = async () => {
    const res = await API.get(`/posts/${postId}`);
    setPost(res.data);
  };

  useEffect(() => {
    fetchPost();
  }, [postId]);

  const likePost = async () => {
    await API.post(`/posts/like/${postId}`);
    fetchPost();
  };

  const unlikePost = async () => {
    await API.post(`/posts/unlike/${postId}`);
    fetchPost();
  };

  const addComment = async () => {
    if (!comment) return;
    await API.post(`/posts/comment/${postId}`, { text: comment });
    setComment("");
    fetchPost();
  };

  if (!post) return <p>Loading...</p>;

  return (
    <div>
      <h3>{post.user.username}</h3>

      <img src={post.imageUrl} width="400" alt="post" />

      <p>{post.caption}</p>

      <p>❤️ {post.likes.length} likes</p>

      <button onClick={likePost}>Like</button>
      <button onClick={unlikePost}>Unlike</button>

      <hr />

      <h4>Comments</h4>
      {post.comments.map((c) => (
        <p key={c._id}>
          <b>{c.user.username}:</b> {c.text}
        </p>
      ))}

      <input
        placeholder="Add comment"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />
      <button onClick={addComment}>Post</button>
    </div>
  );
}
