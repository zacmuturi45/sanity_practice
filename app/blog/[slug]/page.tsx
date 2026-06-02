import { client } from "@/lib/sanity";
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

// The parameter object: ({ params })

/* 
##function post({ params })
## Next.js automatically passes an object(prop) into your page component
That object looks like:
 {
    params: { slug: "how-i-built-gamebug"}
 }

** So you're using object destructuring: { params } instead of props.params

Typescript: params: Promise<{ slug: string }>;

It tells TypeScript: "params is an object, and inside it there is a Promise that resolves to { slug: string }"

Why is params a Promise here? 
In newer Next.js versions (especially App Router updates), params can be treated as async, depending on:
* server streaming behavior
*dynamic route resolution
*React Server Components improvements

So instead of params: { slug: string } you sometimes see: params: Promise<{ slug: string}>
*/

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
