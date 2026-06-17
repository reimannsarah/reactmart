import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { CartProvider } from '@/context/CartContext'
import Header from '@/components/Header'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'ReactMart — Practice Ecommerce',
  description: 'A React/Next.js ecommerce practice project',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <CartProvider>
          <Header />
          <main className="min-h-screen pt-16">{children}</main>
          <footer className="border-t border-gray-100 bg-white mt-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-sm text-gray-400">
              ReactMart — Practice Project © {new Date().getFullYear()}
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  )
}
