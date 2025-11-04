import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

export default function Bai2_Students() {
  const [students, setStudents] = useState<any[]>([])
  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/users')
      .then(res => setStudents(res.data.slice(0, 10)))
      .catch(() => alert('Lỗi tải dữ liệu!'))
  }, [])
  return (
    <div className="container">
      <div className="card">
        <h1>Danh sách sinh viên</h1>
        <ul className="student-list">
          {students.map(s => (
            <li key={s.id} className="student-item">
              <Link to={`/students/${s.id}`} className="student-name">
                {s.name}
              </Link>
              <span className="student-email"> - {s.email}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}