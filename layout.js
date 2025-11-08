import './globals.css'

export const metadata = {
  title: 'To-Do List App',
  description: 'A clean and minimal to-do list application',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen">
        {children}
      </body>
    </html>
  )
}
