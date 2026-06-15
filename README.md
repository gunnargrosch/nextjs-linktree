# Next.js Linktree

A clean, personal links page built with Next.js. Features light/dark mode, animated link cards, and a single file to edit for all your links.

![Next.js](https://img.shields.io/badge/Next.js-16-black)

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

## Deploy

Connect your GitHub repository to either platform — they both auto-detect Next.js and redeploy on every `git push` to `main`.

### Vercel

1. Fork or clone this repo to your GitHub account
2. Go to [vercel.com](https://vercel.com) and click **Add New Project**
3. Import your repository and click **Deploy**

### AWS Amplify

1. Fork or clone this repo to your GitHub account
2. Go to the [AWS Amplify Console](https://console.aws.amazon.com/amplify) and click **Create new app**
3. Connect your repository, select the `main` branch, and click **Save and deploy**

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Tech stack

- [Next.js 16](https://nextjs.org) — React framework
- [react-icons](https://react-icons.github.io/react-icons/) — brand icons

## License

MIT — created by [Gunnar Grosch](https://github.com/gunnargrosch)
