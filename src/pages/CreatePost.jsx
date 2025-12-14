import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function CreatePost() {
  const [imageUrl, setImageUrl] = useState("");
  const [caption, setCaption] = useState("");
  const navigate = useNavigate();

  const handleCreatePost = async (e) => {
    e.preventDefault();

    try {
      await API.post("/posts", {
        imageUrl,
        caption
      });

      // after successful post → go to feed
      navigate("/feed");
    } catch (error) {
      alert("Failed to create post");
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleCreatePost}>
      <h2>Create New Post</h2>

      <input
        type="text"
        placeholder="Image URL"
        value={imageUrl}
        onChange={(e) => setImageUrl(e.target.value)}
        required
      />

      <br />

      <input
        type="text"
        placeholder="Caption"
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
        required
      />

      <br />

      <button type="submit">Post</button>
    </form>
  );
}
