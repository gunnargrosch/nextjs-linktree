# Next.js Linktree

A clean, personal links page built with Next.js and deployed on Vercel. Features light/dark mode, animated link cards, and a single file to edit for all your links.

![Next.js](https://img.shields.io/badge/Next.js-16-black) ![Vercel](https://img.shields.io/badge/deployed%20on-Vercel-black)

## What to customize

Everything you need to change is in **two files**:

### `app/links.js`

Edit your links and optionally set a profile photo:

```js
// Optional: replace null with a photo URL
export const avatarImage = null

const links = [
  { icon: FaGlobe, label: 'Portfolio', href: 'https://your-site.com', description: 'My projects and work' },
  // add or remove links here
]
```

### `app/page.js`

Update your name, tagline, and bio at the top of the file.

## Deploy to Vercel

1. Fork or clone this repo to your GitHub account
2. Go to [vercel.com](https://vercel.com) and click **Add New Project**
3. Import your GitHub repository
4. Vercel auto-detects Next.js — click **Deploy**

That's it. Every `git push` to `main` will trigger a redeployment automatically.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Tech stack

- [Next.js 16](https://nextjs.org) — React framework
- [react-icons](https://react-icons.github.io/react-icons/) — brand icons
- Deployed on [Vercel](https://vercel.com)

## License

MIT — created by [Gunnar Grosch](https://github.com/gunnargrosch)
