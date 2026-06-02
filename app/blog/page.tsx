import { client } from "@/lib/sanity";
import { Post } from "@/types/post";
import Link from "next/link";
import React from "react";

async function getPosts() {
  return client.fetch(`
        *[_type == "post"] {
        title,
        slug,
        excerpt,
        author->{name},
        categories[]->{title},
        publishedAt
        }
        `);
}

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <main>
      <h1>Blog Posts</h1>

      {posts.map((post: any) => (
        <article key={post.slug.current}>
          <h2>{post.title}</h2>
          <p>{post.excerpt}</p>
          <p>By {post.author.name}</p>
          <div>
            {post.categories.map((category: Post) => (
              <span key={category.title} className="pr-1">
                {category.title}
              </span>
            ))}
          </div>

          <small>
            Published at: {new Date(post.publishedAt).toLocaleDateString()}
          </small>
          <Link href={`/blog/${post.slug.current}`}>Link</Link>
        </article>
      ))}
    </main>
  );
}
