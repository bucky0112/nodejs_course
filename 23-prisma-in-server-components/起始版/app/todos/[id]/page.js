// /todos/1、/todos/2……：這個單元要改成用 id 查資料庫，找不到回 404
export default async function TodoPage({ params }) {
  const { id } = await params // Next.js 16 的 params 是 Promise，要先 await

  return (
    <>
      <h1>第 {id} 筆 todo</h1>
      <p>還沒接上資料庫。</p>
    </>
  )
}
