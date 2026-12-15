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
        <main>{children}</main>
      </body>
    </html>
  )
}
