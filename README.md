This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Product catalog

The storefront reads its shared product catalog from PostgreSQL. To run it locally:

1. Create a PostgreSQL database and copy `.env.example` to `.env.local` with `Copy-Item .env.example .env.local`.
2. Set `DATABASE_URL`, `ADMIN_PASSWORD` (at least 12 characters; use a strong unique password), and `ADMIN_SESSION_SECRET` (at least 32 random characters) in `.env.local`. Keep these values private and configure the same variables in your deployment environment.
3. Set `$env:DATABASE_URL` in PowerShell to the same connection string and run the schema. It is safe to rerun when the schema changes:

   ```powershell
   $env:DATABASE_URL = "postgresql://username:password@localhost:5432/rajgharana"
   psql $env:DATABASE_URL -f .\database\schema.sql
   ```

4. Start the app with `npm run dev`. Open **Shop products → Manage products** and sign in with `ADMIN_PASSWORD`.

## Deployment environment variables

Configure these variables in the deployment project settings (for example, Vercel), not only in `.env.local`:

- `DATABASE_URL`: the complete Neon pooled connection string, including `?sslmode=require`.
- `ADMIN_PASSWORD`: the owner sign-in password.
- `ADMIN_SESSION_SECRET`: a private random string of at least 32 characters.

After changing `DATABASE_URL`, redeploy or restart the deployment so the serverless instances receive the new environment.

## Direct product image uploads

The product manager includes an image file picker. Uploads are written to the Neon `product-images` public-read bucket and the public image URL is saved with the product.

1. Apply the Neon configuration:

   ```powershell
   neon deploy
   ```

2. Pull the branch database and object-storage environment variables:

   ```powershell
   neon env pull
   ```

3. Configure these four variables in the deployment provider from the **production branch's** pulled environment:
   - `AWS_ACCESS_KEY_ID`
   - `AWS_SECRET_ACCESS_KEY`
   - `AWS_ENDPOINT_URL_S3`
   - `AWS_REGION`

   Neon does not automatically copy local `.env.local` values into your hosting provider. Set them in its **Production** environment (and **Preview** too, if preview deployments need uploads). Keep the access key and secret private; do not commit them.

4. Redeploy after saving the variables, sign in as the owner, and select an image in the product form. Image files are limited to 5 MB. If the Neon production branch or its storage credentials change, pull that branch's values and update the deployment environment again.

The owner can add, edit, and remove products, set prices, categories, and stock quantities, and optionally provide an image URL. Stock is updated manually and is not decremented when a visitor starts an order through WhatsApp. This does not process payments or reserve stock.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
