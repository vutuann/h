import { useEffect, useState } from 'react'
import axios from 'axios'

export default function Bai3_News() {
  const [news, setNews] = useState<any[]>([])
  useEffect(() => {
    axios.get('https://api.spaceflightnewsapi.net/v4/articles?limit=10')
      .then(res => setNews(res.data.results))
      .catch(() => alert('Lỗi tải tin tức!'))
  }, [])
  return (
    <div className="container">
      <h1 className="news-title">Tin tức</h1>
      <div className="news-grid">
        {news.map((item, i) => (
          <div key={i} className="news-card">
            {item.image_url && (
              <img src={item.image_url} alt={item.title} className="news-img" />
            )}
            <h3 className="news-headline">{item.title}</h3>
            <p className="news-summary">{item.summary}</p>
            <a href={item.url} target="_blank" rel="noopener noreferrer" className="news-link">
              Đọc thêm tại SpaceNews
            </a>
            <div className="news-date">
              Ngày đăng: {new Date(item.published_at).toLocaleDateString('vi-VN')}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}