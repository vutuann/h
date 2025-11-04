import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const { pathname } = useLocation()
  const isActive = (paths: string[]) => paths.some(p => pathname.startsWith(p)) ? 'active' : ''

  return (
    <div className="container">
      <div className="tab-buttons">
        <Link to="/" className={`tab-btn ${isActive(['/', '/weather'])}`}>Bài 1</Link>
        <Link to="/students" className={`tab-btn ${isActive(['/students'])}`}>Bài 2</Link>
        <Link to="/news" className={`tab-btn ${isActive(['/news'])}`}>Bài 3</Link>
      </div>
    </div>
  )
}