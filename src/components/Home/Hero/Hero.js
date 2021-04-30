import React from 'react';
import { Container } from 'react-bootstrap';
import "./Hero.css";
import asif from "../../../assets/image/asif.jpg"

const Hero = () => {
  return (
    <section className="hero">
      <Container>
        <div className="hero-content">
          <div className="person-img">
            <img src={asif} alt=""/>
          </div>
          <h1 className="title">Hello, I'm Asif Jalil</h1>
          <h3 className="subtitle">Web Designer | Frontend Developer</h3>
          <a className="button home-btn" href="https://drive.google.com/file/d/1vp8PDspysg7WqTd3slbJACuLQHYNaQVS/view?usp=sharing" rel="noreferrer" target="_blank">Download CV</a>
        </div>
      </Container>
    </section>
  );
};

export default Hero;