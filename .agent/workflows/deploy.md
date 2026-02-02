---
description: How to deploy the application to Cloudflare
---

# Deploying to Cloudflare

Your project is already pre-configured for Cloudflare Pages/Workers! Here is how to deploy it.

## Prerequisites

- You need a Cloudflare account.
- You need to be logged in to Wrangler CLI.

## Deployment Steps

1. **Login to Cloudflare** (first time only)

   ```bash
   npx wrangler login
   ```

   This will open your browser to authenticate.

2. **Build the Application**

   ```bash
   // turbo
   npm run build
   ```

   This compiles your SvelteKit app into a Cloudflare Worker compatible format in `.svelte-kit/cloudflare`.

3. **Deploy**
   ```bash
   npx wrangler deploy
   ```
   This uploads your worker and assets to Cloudflare.

## Troubleshooting

- If you see errors about `compatibility_date`, you can update it in `wrangler.jsonc`.
- You can preview locally before deploying with:
  ```bash
  npm run preview
  ```
