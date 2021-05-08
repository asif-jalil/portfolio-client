import React from "react";
import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import work1 from "../../../assets/image/work/1.jpg";
import work2 from "../../../assets/image/work/2.jpg";
import work3 from "../../../assets/image/work/3.jpg";
import "./Work.css";
import workStyle from "./Work.module.css";
import WorkItem from "./WorkItem";
import Parallax from "parallax-js";
import { useRef } from "react";
import { useEffect } from "react";
import workShape from "../../../assets/image/work/work-bg2.svg";


const workList = [
  {
    name: "Nouka Baich Website",
    description: "A single page application where user can hire their desired boat. And users can pay with stripe.",
    features: ["Users can payment with Stripe", "Admin can update Booking status", "Review system integrated", "Separate User and admin panel"],
    technologies: ["React JS", "Node JS", "Express JS", "MongoDB", "React Router", "React Bootstrap", "Firebase", "Stripe"],
    github: "https://github.com/asif-jalil/nouka-baich-client",
    live: "https://noukabaich.netlify.app/",
    img: work1,
    scrollTime: 5,
  },
  {
    name: "Kena Kata Ecommerce Website",
    description: "An ecommerce application where user can buy products. A dashboard is added for maintenance and it is fully responsive for all devices.",
    features: ["Check Out", "Product management", "order history"],
    technologies: ["React JS", "Node JS", "Express JS", "MongoDB", "React Router", "React Bootstrap", "Firebase"],
    github: "https://github.com/asif-jalil/kena-kata-client",
    live: "https://kenakata.netlify.app/",
    img: work2,
    scrollTime: 0.5,
  },
  {
    name: "Daktar Bari Clinic Website",
    description: "A single page application for clinic where patient can make appointment with doctor. It is fully responsive for all devices.",
    features: ["Appointment with date and time", "Appointment management", "Doctor Management"],
    technologies: ["React JS", "Node JS", "Express JS", "MongoDB", "React Router", "React Bootstrap", "Firebase"],
    github: "https://github.com/asif-jalil/daktar-bari-client",
    live: "https://daktarbari.netlify.app/",
    img: work3,
    scrollTime: 6,
  },
];

const Work = () => {
  const sceneEl = useRef(null);

  useEffect(() => {
    const parallaxInstance = new Parallax(sceneEl.current, {
      relativeInput: true,
      hoverOnly: true
    })

    parallaxInstance.enable();

    return () => parallaxInstance.disable();
  }, [])

  return (
    <section className={workStyle.work + " sec-pad-top sec-pad-bottom"}>
      <div ref={sceneEl} className={workStyle.workShape}>
        <img data-depth="0.6" src={workShape} alt="" />
      </div>
      <Container>
        <div className="section-title">
          <h5>Portfolio</h5>
          <h3>Some of my recent projects</h3>
        </div>
        {workList.map((work, index) => (
          <WorkItem key={index} work={work}></WorkItem>
        ))}
        <div className="text-center mt-5">
            <Link to="/work" className="button main-btn-alt main-btn-lg">See All Projects</Link>
          </div>
      </Container>
    </section>
  );
};

export default Work;
