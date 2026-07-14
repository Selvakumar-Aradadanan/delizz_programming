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

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Content Management System (Google Sheets)

This website is integrated with Google Sheets to act as a database. You can manage menu items, offers, photo galleries, and general restaurant information directly from a Google spreadsheet.

Refer to the [walkthrough.md](file:///C:/Users/sarad/.gemini/antigravity-ide/brain/9060a885-7222-40a0-a8f1-88d19a8c6e9f/walkthrough.md) for full instructions on setting up your spreadsheet tabs and publishing them to the web as CSV links.

### Environment Variables
Copy `.env.example` to `.env.local` and configure:
* `NEXT_PUBLIC_GOOGLE_SHEETS_MENU_URL`
* `NEXT_PUBLIC_GOOGLE_SHEETS_OFFERS_URL`
* `NEXT_PUBLIC_GOOGLE_SHEETS_GALLERY_URL`
* `NEXT_PUBLIC_GOOGLE_SHEETS_SETTINGS_URL`

If these variables are omitted, the website automatically falls back to local data.
