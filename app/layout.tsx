import './globals.css'

export const metadata = {
  title: 'motorparts',
  description: 'a lazada-like motorcycle parts and hardware e-commerce store with search, cart, checkout, authentication, and admin features.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
