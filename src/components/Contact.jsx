// Contact.jsx
import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="contact-section dark-animated-background">
      <div className="container" style={{ position: "relative", zIndex: 10 }}>
        <h2 className="sect-title">Let's Work Together</h2>
        <p className="contact-description">
          Ready to bring your vision to life? I'm here to help you create
          exceptional digital experiences that engage your audience and drive
          results.
        </p>

        <div className="contact-list">
          <div className="contact-item">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=jeyastephen025@gmail.com"
              target="_blank"
              rel="noreferrer"
              className="contact-icon"
              title="Email"
            >
              <img src="/images/gmail.png" alt="Email" />
            </a>
            Gmail
          </div>

          <div className="contact-item">
            <a
              href="https://github.com/StephensHub03"
              target="_blank"
              rel="noreferrer"
              className="contact-icon"
              title="Github"
            >
              <img src="/images/g.jpeg" alt="Github" />
            </a>
            Github
          </div>

          <div className="contact-item">
            <a
              href="https://www.linkedin.com/in/stephen-profile/"
              target="_blank"
              rel="noreferrer"
              className="contact-icon"
              title="LinkedIn"
            >
              <img src="/images/li.jpeg" alt="LinkedIn" />
            </a>
            Linkedin
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
