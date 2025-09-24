import React from 'react'
import ParticlesBackground from './ParticlesBackground';

import htmlLogo from "/images/html.jpeg";
import cssLogo from "/images/csss.jpeg";
import tailwindLogo from "/images/tail.jpeg";
import jsLogo from "/images/js.jpeg";
import reactLogo from "/images/react.jpeg";
import nodeLogo from "/images/njs.jpeg";
import expressLogo from "/images/ejs.jpeg";
import mongoLogo from "/images/mongo.jpeg";
import githubLogo from "/images/git1.jpeg";

const Skills = () => {
  const skills = [
    { img: htmlLogo, title: "HTML", description: "Semantic markup and modern HTML5 features for building structured, accessible web content." },
    { img: cssLogo, title: "CSS", description: "Advanced styling, animations, flexbox, grid, and responsive design principles." },
    { img: tailwindLogo, title: "Tailwind CSS", description: "Utility-first CSS framework for rapid UI development and consistent design systems." },
    { img: jsLogo, title: "JavaScript", description: "Modern ES6+ JavaScript, DOM manipulation, async programming, and API integration." },
    { img: reactLogo, title: "React", description: "Component-based architecture, hooks, state management, and modern React patterns." },
    { img: nodeLogo, title: "Node.js", description: "Server-side JavaScript runtime for building scalable backend applications and APIs." },
    { img: expressLogo, title: "Express.js", description: "Fast, minimalist web framework for Node.js with middleware and routing capabilities." },
    { img: mongoLogo, title: "MongoDB", description: "NoSQL database design, aggregation pipelines, and database optimization techniques." },
    { img: githubLogo, title: "Git/GitHub", description: "Version control, collaborative development, CI/CD workflows, and project management." },
  ];

  return (
    <section id="skills" className="skills relative">
      <ParticlesBackground /> {/* Added particles animation */}
      <div className="container relative z-10">
        <h2 className="section-title fade-in">Skills & Expertise</h2>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div key={index} className="skill-card fade-in">
              <div className="skill-icon">
                <img src={skill.img} alt={`${skill.title} Logo`} />
              </div>
              <h3 className="skill-title">{skill.title}</h3>
              <p className="skill-description">{skill.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
