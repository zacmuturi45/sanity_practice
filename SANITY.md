# NEXT | SANITY

## Guideline for using Sanity CMS in a Next.js Project

### SETTING UP YOUR FIRST PROJECT

STEP 1: Install Sanity CLI

- npm i -g @sanity/cli

STEP 2: Create a New Sanity Project

- npm create sanity@latest

You'll be prompted to:

Log in or create a Sanity account
Choose a project name
Select a dataset name (usually "production")
Choose a project template (start with "Blog" for learning)
Confirm the output path

This creates a folder with your Sanity Studio.
Step 3: Explore Your Studio
Navigate into your project folder and start the studio:

- cd your-project-name
- npm run dev

Your studio will open at http://localhost:3333. Explore the interface and try creating some content.

Understanding Schemas
Open the schemas or schemaTypes folder. You'll see files defining your content types. Here's a simple example of a blog post schema:
