import Link from 'next/link'

// 找不到頁面時顯示這裡：網址不存在，或頁面裡呼叫了 notFound()
export default function NotFound() {
  return (
    <>
      <h1>找不到這個頁面</h1>
      <p>
        <Link href="/">回首頁</Link>
      </p>
    </>
  )
}
