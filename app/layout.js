export const metadata = {
  title: 'Cold Email Generator - Hasnain Hafiz',
  description: 'Generate personalized cold emails for content writing outreach',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
