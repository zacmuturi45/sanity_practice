import { client } from "@/lib/sanity";
import React from "react";
import {
  createImageUrlBuilder,
  type SanityImageSource,
} from "@sanity/image-url";
import { PortableText } from "next-sanity";
import PortableTextRenderer from "@/app/Components/portableText";

async function getPost(slug: string) {
  return client.fetch(
    `
    *[_type == "post" && slug.current == $slug][0]{
    title,
    body,

    author->{name},

    categories[]->{title}
    }
    `,
    { slug: slug },
  );
}

export default async function post({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const post = await getPost(slug);

  return (
    <main>
      <h1>{post.title}</h1>

      <PortableTextRenderer value={post.body} />
    </main>
  );
}
