import React, { useEffect, useState } from 'react'
import { fetchCourses } from '../api/api'
import CourseCard from '../components/CourseCard'
import './Courses.css'

export default function Courses() {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCourses()
      .then(data => {
        const withImages = data.map((c, i) => ({
          ...c,
          image: [
            "https://images.unsplash.com/photo-1508921912186-1d1a45ebb3c1?auto=format&fit=crop&w=800&q=80", // Web Dev
            "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=800&q=80", // DSA
            "https://images.unsplash.com/photo-1581093588401-5a4c27b84d99?auto=format&fit=crop&w=800&q=80"  // Python
          ][i % 3]
        }))
        setCourses(withImages)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  if (loading) return <div className="text-center py-10">Loading...</div>

  return (
    <div className="courses-container">
      <h1>Our Courses</h1>
      <div className="courses-grid">
        {courses.map(c => (
          <CourseCard key={c._id} course={c} />
        ))}
      </div>
    </div>
  )
}
