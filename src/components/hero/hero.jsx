import React from "react";
import "./hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-left">
            <div className="hero-image">
              <img 
                src="/src/assets/image.png" 
                alt="Student" 
                className="student-image"
              />
              <div className="decorative-star">⭐</div>
            </div>
          </div>
          
          <div className="hero-right">
            <h1 className="hero-title">
              For every student,<br />
              every classroom.<br />
              <span className="underlined">Real results.</span>
            </h1>
            
            <p className="hero-subtitle">
              We're a nonprofit with the mission to provide a free, world-class education 
              for anyone, anywhere.
            </p>
            
            <div className="hero-buttons">
              <button className="cta-button">Learners</button>
              <button className="cta-button">Teachers</button>
              <button className="cta-button">Parents</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
