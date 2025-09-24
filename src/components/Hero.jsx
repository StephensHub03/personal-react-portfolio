import React, { useEffect } from "react";

const Hero = () => {
  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.className = "hero-particles-canvas";
    document.querySelector(".hero").appendChild(canvas);
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const mouse = { x: null, y: null };

    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener("resize", () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });

    // Particle settings
    const numParticles = 400;
    const particles = [];

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 1.5;
        this.vy = (Math.random() - 0.5) * 1.5;
        this.size = Math.random() * 4 + 1;
        this.color = `hsla(${Math.random() * 360}, 100%, 70%, 0.8)`; 
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Mouse repelling
        if (mouse.x && mouse.y) {
          const dx = this.x - mouse.x;
          const dy = this.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            const angle = Math.atan2(dy, dx);
            const repel = (120 - dist) * 0.05;
            this.x += Math.cos(angle) * repel;
            this.y += Math.sin(angle) * repel;
          }
        }

        // Wrap edges
        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;

        this.draw();
      }
    }

    // Create particles
    for (let i = 0; i < numParticles; i++) {
      particles.push(new Particle());
    }

    function connectParticles() {
      for (let a = 0; a < particles.length; a++) {
        for (let b = a + 1; b < particles.length; b++) {
          const dx = particles[a].x - particles[b].x;
          const dy = particles[a].y - particles[b].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.strokeStyle = `hsla(240, 100%, 70%, ${1 - dist / 100})`;
            ctx.lineWidth = 1;
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.stroke();
          }
        }
      }
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => p.update());
      connectParticles();
      requestAnimationFrame(animate);
    }

    animate();

    // Cleanup
    return () => {
      canvas.remove();
      window.removeEventListener("mousemove", () => {});
      window.removeEventListener("resize", () => {});
    };
  }, []);

  return (
    <section id="home" className="hero">
      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-greeting">Hello !!</div>
            <h1 className="hero-title">
              I'm a Professional <span className="highlight">AI</span> Full Stack Developer &{" "}
              <span className="highlight">MERN Stack Expert</span>
            </h1>
            <p className="hero-description">
              "Specialized in building scalable web applications using modern JavaScript technologies including React, Node.js, Express, and MongoDB with a focus on creating exceptional user experiences."
            </p>
            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">
                View My Work
              </a>
            </div>
          </div>
          <div className="hero-image">
            <div
              className="profile-image"
              style={{ backgroundImage: "url('/images/picofme.png')" }}
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
