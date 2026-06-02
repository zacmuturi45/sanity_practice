# NEXT.js + SANITY CMS

## Guideline for Using Sanity CMS in a Next.js Project

---

# Setting Up Your First Project

## Step 1: Install Sanity CLI

```bash
npm i -g @sanity/cli
```

## Step 2: Create a New Sanity Project

### What You Created

You created **Sanity Studio**, which is:

- ✅ A React application specifically for content management
- ✅ Your admin panel / CMS backend
- ✅ Where you (or content editors) create and manage content
- ❌ Not your actual website that visitors see

Create the project:

```bash
pnpm create sanity@latest
```

You'll be prompted to:

1. Log in or create a Sanity account
2. Choose a project name
3. Select a dataset name (usually `production`)
4. Choose a project template

> For our projects, select an **empty template** so we can define our own schemas.

5. Confirm the output path

This creates a folder containing your Sanity Studio.

---

## Step 3: Explore Your Studio

Navigate into your project folder:

```bash
cd your-project-name
```

Start the development server:

```bash
pnpm dev
```

Your studio will open at:

```text
http://localhost:3333
```

Explore the interface and try creating some content.

---

# Connecting Sanity to Next.js

## Step 1: Set Up Your Next.js Project

Create your Next.js project if you haven't already.

---

## Step 2: Install the Sanity Client

```bash
npm install next-sanity @sanity/image-url
```

---

## Step 3: Configure the Client

Create:

```text
lib/sanity.ts
```

or

```text
lib/sanity.js
```

```javascript
import { createClient } from "next-sanity";

export const client = createClient({
  projectId: "your-project-id",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: true,
});
```

### Configuration Breakdown

| Property   | Description                                    |
| ---------- | ---------------------------------------------- |
| projectId  | Found in your Sanity project settings          |
| dataset    | Usually `production`                           |
| apiVersion | Current date in YYYY-MM-DD format              |
| useCdn     | `true` for cached data, `false` for fresh data |

---

# What is the Sanity MCP Server?

MCP stands for **Model Context Protocol**.

It allows AI assistants such as Claude and GitHub Copilot to directly understand your Sanity project.

---

## What is MCP?

Think of MCP as a bridge between:

- Your AI coding assistant
- Your Sanity project

It gives the assistant access to project context so it can provide more accurate suggestions.

---

## What Does the Sanity MCP Server Do?

When enabled, the AI assistant can:

- Understand your schemas
- Help write GROQ queries
- Generate schema code
- Answer project-specific Sanity questions
- Debug configuration issues

---

## How to Use It

### Step 1: Install the MCP Extension

Open VS Code.

Go to:

```text
Extensions (Ctrl + Shift + X)
```

Search for:

- Claude
- MCP-compatible assistants

The Sanity CLI may already have configured this for you.

---

### Step 2: Restart VS Code

Restart VS Code after installation.

---

# Understanding Sanity Schema Syntax

A schema acts as a blueprint describing:

- What content types exist
- What fields they contain
- What data types those fields accept
- How content is displayed and validated

---

## Basic Schema Structure

```javascript
import { defineType, defineField } from "sanity";

export const post = defineType({
  name: "post",
  title: "Blog Post",
  type: "document",
  fields: [],
});
```

### Breakdown

| Property | Purpose                       |
| -------- | ----------------------------- |
| name     | Internal identifier           |
| title    | Display name in Studio        |
| type     | Document, object, array, etc. |
| fields   | Array of field definitions    |

---

## defineType() vs defineField()

### defineType()

Creates a complete schema.

```javascript
defineType({
  name: "post",
  type: "document",
});
```

### defineField()

Creates a single field inside a schema.

```javascript
defineField({
  name: "title",
  type: "string",
});
```

Both provide:

- TypeScript autocomplete
- Validation
- Better developer experience

---

# Understanding Fields

## Simple Text Field

```javascript
defineField({
  name: "title",
  title: "Title",
  type: "string",
  validation: (Rule) => Rule.required(),
});
```

### Field Breakdown

| Property   | Purpose             |
| ---------- | ------------------- |
| name       | Used in queries     |
| title      | Label in Studio     |
| type       | Data type           |
| validation | Rules for the field |

---

## Common Field Types

| Type      | Description              |
| --------- | ------------------------ |
| string    | Single-line text         |
| text      | Multi-line text          |
| number    | Numeric value            |
| boolean   | True/False               |
| datetime  | Date and time            |
| image     | Images                   |
| array     | Lists                    |
| object    | Nested data              |
| reference | Links to other documents |

---

## Slug Field

```javascript
defineField({
  name: "slug",
  title: "Slug",
  type: "slug",
  options: {
    source: "title",
    maxLength: 96,
  },
  validation: (Rule) => Rule.required(),
});
```

### Why Use Slugs?

Used in URLs:

```text
myblog.com/posts/my-first-post
```

Example conversion:

```text
My Blog Post
↓
my-blog-post
```

---

## Image Field

```javascript
defineField({
  name: "mainImage",
  title: "Main Image",
  type: "image",

  options: {
    hotspot: true,
  },

  fields: [
    {
      name: "alt",
      title: "Alt Text",
      type: "string",
    },
  ],
});
```

### How Images Work

1. User uploads image
2. Sanity stores it on its CDN
3. A reference is returned
4. `@sanity/image-url` generates optimized URLs

---

## Text Area Field

```javascript
defineField({
  name: "excerpt",
  title: "Excerpt",
  type: "text",
  rows: 4,
  description: "Short description of the post",
});
```

---

## Rich Text (Portable Text)

```javascript
defineField({
  name: "body",
  title: "Body",
  type: "array",

  of: [
    { type: "block" },

    {
      type: "image",

      options: {
        hotspot: true,
      },

      fields: [
        {
          name: "alt",
          title: "Alt Text",
          type: "string",
        },
      ],
    },
  ],
});
```

### What is Portable Text?

Portable Text is Sanity's rich text format.

It supports:

- Paragraphs
- Headings
- Lists
- Images
- Custom blocks

Stored as structured JSON rather than HTML.

---

## DateTime Field

```javascript
defineField({
  name: "publishedAt",
  title: "Published At",
  type: "datetime",

  initialValue: () => new Date().toISOString(),
});
```

---

## Reference Field

```javascript
defineField({
  name: "author",
  title: "Author",
  type: "reference",

  to: [{ type: "author" }],
});
```

### Stored Data

```javascript
{
  title: "My Post",
  author: {
    _ref: "author-123",
    _type: "reference"
  }
}
```

### Expanding References with GROQ

```groq
*[_type == "post"]{
  title,
  author->
}
```

Result:

```javascript
{
  title: "My Post",
  author: {
    name: "John Doe",
    bio: "..."
  }
}
```

---

## Array of References

```javascript
defineField({
  name: "categories",
  title: "Categories",
  type: "array",

  of: [
    {
      type: "reference",
      to: {
        type: "category",
      },
    },
  ],
});
```

---

## Object Fields

```javascript
defineField({
  name: "social",
  title: "Social Links",
  type: "object",

  fields: [
    {
      name: "twitter",
      title: "Twitter",
      type: "url",
    },
    {
      name: "github",
      title: "GitHub",
      type: "url",
    },
    {
      name: "linkedin",
      title: "LinkedIn",
      type: "url",
    },
  ],
});
```

Result:

```javascript
{
  social: {
    twitter: "...",
    github: "...",
    linkedin: "..."
  }
}
```

---

# Validation Rules

### Required

```javascript
validation: (Rule) => Rule.required();
```

### String Length

```javascript
validation: (Rule) => Rule.required().min(10).max(200);
```

### Number Range

```javascript
validation: (Rule) => Rule.required().min(0).max(100);
```

### URL Validation

```javascript
validation: (Rule) =>
  Rule.required().uri({
    scheme: ["http", "https"],
  });
```

---

# Complete Example Schema

```javascript
import { defineType, defineField } from "sanity";

export const post = defineType({
  name: "post",
  title: "Blog Post",
  type: "document",

  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "slug",
      type: "slug",
      options: {
        source: "title",
      },
    }),

    defineField({
      name: "mainImage",
      type: "image",
      options: {
        hotspot: true,
      },
    }),

    defineField({
      name: "body",
      type: "array",
      of: [{ type: "block" }, { type: "image" }],
    }),

    defineField({
      name: "author",
      type: "reference",
      to: [{ type: "author" }],
    }),
  ],

  preview: {
    select: {
      title: "title",
      media: "mainImage",
    },
  },
});
```

---

# GROQ Queries

## Example Query in a Next.js Component

```javascript
import { client } from "@/lib/sanity";

export default async function HomePage() {
  const posts = await client.fetch(`
    *[_type == "post"] | order(publishedAt desc) {
      title,
      slug,
      publishedAt
    }
  `);

  return (
    <div>
      <h1>Blog Posts</h1>

      {posts.map((post) => (
        <article key={post.slug.current}>
          <h2>{post.title}</h2>

          <p>{new Date(post.publishedAt).toLocaleDateString()}</p>
        </article>
      ))}
    </div>
  );
}
```

---

## Understanding the Query

```groq
*[_type == "post"] | order(publishedAt desc) {
  title,
  slug,
  publishedAt
}
```

### Breakdown

| Syntax                    | Meaning              |
| ------------------------- | -------------------- |
| `*`                       | Get all documents    |
| `[_type == "post"]`       | Filter to posts only |
| `order(publishedAt desc)` | Sort newest first    |
| `{}`                      | Projection           |
| `title`                   | Return title         |
| `slug`                    | Return slug          |
| `publishedAt`             | Return publish date  |

Equivalent SQL:

```sql
SELECT title, slug, publishedAt
FROM posts
ORDER BY publishedAt DESC;
```
