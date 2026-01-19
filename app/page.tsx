"use client";
import { useState } from "react";
import { posts as initialPosts } from "../data/posts";
import Post from "../components/Post";
import PostForm from "../components/PostForm";

export default function Home() {
  const [posts, setPosts] = useState(initialPosts);

  function addPost(text: any) {
    const newPost = {
      id: Date.now(),
      user: "You",
      content: text,
      likes: 0,
    };
    setPosts([newPost, ...posts]);
  }

  return (
    <main className="container" style={{ padding: 20 }}>
      <header className="header">Facebook</header>

      <PostForm onAddPost={addPost} /> 

      {posts.map((post) => (
        <Post key={post.id} post={post} />
      ))}
    </main>
  );
}
