import { Providers } from './Providers';
import '../../styles/globals.css';
import { Inter } from '@next/font/google'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter'
})

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.className}>
      
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}