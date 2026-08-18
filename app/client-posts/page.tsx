"use client";

import { useEffect, useState } from "react";

export default function ClientPosts() {
  const [posts, setPosts] = useState<any[]>([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => response.json())
      .then((data) => setPosts(data));
  }, []);

  return (
    <main className="min-h-screen bg-blue-50 p-6">
      <h1 className="mb-6 text-center text-3xl font-bold">
        CSR Posts
      </h1>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {posts.slice(0, 6).map((post) => (
          <div
            key={post.id}
            className="rounded-lg bg-white p-5 shadow-md"
          >
            <h2 className="mb-3 text-xl font-bold capitalize">
              {post.title}
            </h2>

            <p className="text-gray-600">
              {post.body}
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}