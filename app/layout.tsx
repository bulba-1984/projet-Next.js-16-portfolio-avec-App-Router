import './globals.css'

export const metadata = {
  title: 'Mon Portfolio',
  description: 'Mon site web de portfolio',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='fr'>
      <body>{children}</body>
    </html>
  )
}
