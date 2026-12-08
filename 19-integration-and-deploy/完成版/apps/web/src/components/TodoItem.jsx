import { useState } from 'react'
import { api } from '../api.js'

export function TodoItem({ todo, onUploaded, onError }) {
  const [file, setFile] = useState(null)

  async function handleUpload() {
    onError('')
    try {
      if (!file) throw new Error('請先選一張圖片')
      // 檔案要用 FormData 包起來送，欄位名稱 image 要和後端 upload.single('image') 一樣
      const form = new FormData()
      form.append('image', file)
      await api(`/todos/${todo.id}/image`, { method: 'POST', body: form })
      await onUploaded()
    } catch (err) {
      onError(err.message)
    }
  }

  return (
    <li>
      {/* React 會把文字當成文字顯示，使用者輸入的內容不會被當成 HTML 執行 */}
      {todo.title}
      {todo.imageUrl && <img src={todo.imageUrl} alt={`${todo.title} 的圖片`} />}
      <br />
      <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setFile(e.target.files[0])} />
      <button type="button" onClick={handleUpload}>上傳圖片</button>
    </li>
  )
}
