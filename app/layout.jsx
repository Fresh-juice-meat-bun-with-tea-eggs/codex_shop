import '../src/styles.css'

export const metadata = {
  metadataBase: new URL('https://mure-restaurant-shenzhen.zysmizy123.chatgpt.site'),
  title: 'MÛRE 木禾｜当代东方料理',
  description: 'MÛRE 木禾，当代东方料理。以山海入味，用四季作序。',
  openGraph: {
    title: 'MÛRE 木禾｜一席山海，四季入味',
    description: '当代东方料理 · 深圳。以本地风物与现代技法，重述熟悉的中国味道。',
    images: ['/og.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MÛRE 木禾｜一席山海，四季入味',
    description: '当代东方料理 · 深圳',
    images: ['/og.png'],
  },
}

export default function RootLayout({ children }) {
  return <html lang="zh-CN"><body>{children}</body></html>
}
