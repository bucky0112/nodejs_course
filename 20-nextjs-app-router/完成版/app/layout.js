import Link from 'next/link'
import './globals.css'

// 每一頁的 <title>
export const metadata = {
  title: 'Todo App',
}

// 根 layout：所有頁面都包在這裡面，<html> 和 <body> 只寫在這一個檔案
export default function RootLayout({ children }) {
  return (
    <html lang="zh-Hant" suppressHydrationWarning>
      <body>
        {/* 寫在 layout 的導覽列，每一頁都看得到；換頁時 layout 不會重新渲染 */}
        <nav>
          <Link href="/">首頁</Link>
          <Link href="/todos">待辦清單</Link>
          <Link href="/about">關於</Link>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  )
}
