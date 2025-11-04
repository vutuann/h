import { Routes, Route } from 'react-router-dom'
import Navbar from './Navbar'
import Bai1_Weather from './Bai1_Weather'
import Bai2_Students from './Bai2_Students'
import Bai2_Detail from './Bai2_Detail'
import Bai3_News from './Bai3_News'

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Bai1_Weather />} />
        <Route path="/students" element={<Bai2_Students />} />
        <Route path="/students/:id" element={<Bai2_Detail />} />
        <Route path="/news" element={<Bai3_News />} />
      </Routes>
    </>
  )
}