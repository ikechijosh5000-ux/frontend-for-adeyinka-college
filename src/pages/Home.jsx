import React from 'react'

export default function Home() {
  return (
    <section className="hero">
      <div className="container">
        <h1>Welcome to Adeyinka Comprehensive College</h1>
        <p className="lead">A place of learning, character and excellence. Inspiring the next generation through quality education.</p>

        <div className="cards">
          <div className="card">
            <h3>Academic Excellence</h3>
            <p>Committed to strong academic programs and a supportive learning environment.</p>
          </div>
          <div className="card">
            <h3>Extracurriculars</h3>
            <p>Sports, clubs and arts that build leadership and teamwork.</p>
          </div>
          <div className="card">
            <h3>Community</h3>
            <p>Fostering a caring, safe and inclusive community for every student.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
