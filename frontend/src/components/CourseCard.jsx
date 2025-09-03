import React from 'react'

export default function CourseCard({ course }) {
  const defaultImage =
    "https://images.unsplash.com/photo-1581091012184-5c4c93022f42?auto=format&fit=crop&w=800&q=80"

  return (
    <div className="course-card">
      <img src={course.image || defaultImage} alt={course.title} />
      <div className="course-content">
        <h3>{course.title}</h3>
        <p>{course.description}</p>
        <p>Duration: {course.duration}</p>
        <p className="course-price">₹{course.price}</p>
      </div>
    </div>
  )
}
