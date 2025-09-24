import React from 'react'

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-stats">
            <div className="stat-item">
              <div className="stat-number">PreFinal</div>
              <div className="stat-label">Year Student</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">7.3</div>
              <div className="stat-label">CGPA</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">10+</div>
              <div className="stat-label">Projects Built</div>
            </div>
          </div>
          <div className="about-text">
            <h3>Passionate About Building MERN Stack Solutions</h3>
            <p>
              I'm a dedicated B.Tech AI & Data Science student specializing in Full Stack Web Development through an intensive bootcamp program. My journey spans the complete web development ecosystem - from crafting responsive frontends with React and Tailwind CSS to building robust backends with Node.js, Express, and MongoDB.
            </p>
            <p>
              My expertise includes modern JavaScript frameworks, API integration, database management, and deployment strategies. I've built over 10+ projects including e-commerce platforms, weather applications, and real-time chat systems. I'm passionate about creating scalable web applications that solve real-world problems with clean, efficient code.
            </p>
            <p>
              When I'm not coding, you'll find me exploring new AI tools and Programming libraries, contributing to open-source projects, or mentoring fellow developers in my learning community. I believe in continuous learning and staying updated with the latest technologies in the ever-evolving web development landscape.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

