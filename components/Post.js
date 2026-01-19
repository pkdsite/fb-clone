"use client";
import { useState } from "react";

export default function Post({ post }) {
  const [likes, setLikes] = useState(post.likes);

  return (
    <div className="post" style={{ border: "1px solid #ccc", padding: 10, marginBottom: 10 }}>
      <strong>{post.user}</strong>
      <p>{post.content}</p>

      <button className="like-btn" onClick={() => setLikes(likes + 1)}>
        ❤️ Like ({likes})
      </button>
    </div>
  );
}
