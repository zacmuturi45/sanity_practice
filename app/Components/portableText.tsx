import { client } from "@/lib/sanity";
import { createImageUrlBuilder, SanityImageSource } from "@sanity/image-url";
import { PortableText } from "next-sanity";
import Image from "next/image";

const builder = createImageUrlBuilder(client);
function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

const components = {
  types: {
    image: ({ value }: any) => {
      return (
        <Image
          src={urlFor(value).width(800).url()}
          alt={value.alt || "Image"}
          style={{ margin: "20px 0", borderRadius: "8px", width: "auto" }}
          width={800}
          height={400}
        />
      );
    },
  },

  block: {
    h1: ({ children }: any) => (
      <h1 className="text-5xl font-bold mb-6">{children}</h1>
    ),
    h2: ({ children }: any) => <h2>{children}</h2>,
    h3: ({ children }: any) => <h3>{children}</h3>,

    normal: ({ children }: any) => <p>{children}</p>,
  },

  list: {
    bullet: ({ children }: any) => <ul>{children}</ul>,

    number: ({ children }: any) => <ol>{children}</ol>,
  },

  listItem: {
    bullet: ({ children }: any) => <li>{children}</li>,

    number: ({ children }: any) => <li>{children}</li>,
  },
};

export default function PortableTextRenderer({ value }: any) {
  return <PortableText value={value} components={components} />;
}
