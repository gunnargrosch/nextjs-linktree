import './globals.css'

export const metadata = {
  title: 'Alex Johnson',
  description: 'Links — Alex Johnson',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          (function() {
            var t = localStorage.getItem('theme');
            if (t) document.documentElement.setAttribute('data-theme', t);
          })();
        `}} />
      </head>
      <body>{children}</body>
    </html>
  )
}
