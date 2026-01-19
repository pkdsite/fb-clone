"use client";
import { useState } from "react";

export default function PostForm({ onAddPost }) {
  const [text, setText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!text) return;

    onAddPost(text);
    setText("");
  }

  return (
    <form onSubmit={handleSubmit} className="post-form">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What's on your mind?"
      />
      <br />
      <button type="submit">Post</button>
    </form>
  );
}
