import { useState } from 'react'
import axios from 'axios'

export default function Bai1_Weather() {
  const [city, setCity] = useState('')
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const search = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!city.trim()) return
    setLoading(true)
    setData(null)
    try {
      const res = await axios.get(`https://wttr.in/${encodeURIComponent(city)}?format=j1`)
      setData(res.data.current_condition[0])
    } catch (err) {
      alert('Không tìm thấy thành phố!')
    } finally {
      setLoading(false)
    }
  }
  return (
    <div className="container">
      <div className="card">
        <h1>Thời tiết</h1>

        <form onSubmit={search} className="form-group">
          <input
            type="text"
            placeholder="Nhập tên thành phố..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            disabled={loading}
          />
          <button type="submit" disabled={loading}>
            Xem
          </button>
        </form>

        {data && (
          <div className="weather-result">
            <div className="weather-city"></div>
            <div className="weather-temp">
              Nhiệt độ: {data.temp_C} °C
            </div>
            <div className="weather-desc">
              {data.weatherDesc[0].value}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}