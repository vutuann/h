import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'

export default function Bai2_Detail() {
  const { id } = useParams()
  const [student, setStudent] = useState<any>(null)
  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/users')
      .then(res => {
        const found = res.data.find((s: any) => s.id === Number(id))
        setStudent(found)
      })
  }, [id])
  if (!student) return <div className="container"><p>Đang tải...</p></div>
  return (
    <div className="container">
      <div className="card">
        <h1>Chi tiết sinh viên</h1>
        <p><strong>Tên:</strong> {student.name}</p>
        <p><strong>Email:</strong> {student.email}</p>
        <p><strong>Điện thoại:</strong> {student.phone}</p>
        <p><strong>Website:</strong> {student.website}</p>
        <Link to="/students" className="back-link">← Quay lại danh sách</Link>
      </div>
    </div>
  )
}