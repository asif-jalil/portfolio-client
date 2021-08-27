import Parallax from "parallax-js";
import React, { useEffect, useRef, useState } from "react";
import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import portfolioData from "../../../assets/Data/portfolioData";

import workShape from "../../../assets/image/work/work-bg2.svg";
import "./Work.css";
import workStyle from "./Work.module.css";
import WorkItem from "./WorkItem";

const Work = () => {
  const sceneEl = useRef(null);
  const [portfolioList, setPortfolioList] = useState([]);

  useEffect(() => {
    setPortfolioList(portfolioData);
  }, []);

  useEffect(() => {
    const parallaxInstance = new Parallax(sceneEl.current, {
      relativeInput: true,
      hoverOnly: true,
    });

    parallaxInstance.enable();

    return () => parallaxInstance.disable();
  }, []);

  return (
    <section className={workStyle.work + " sec-pad-top sec-pad-bottom"}>
      <div ref={sceneEl} className={workStyle.workShape}>
        <img data-depth="0.6" src={workShape} alt="" />
      </div>
      <Container>
        <div className="section-title">
          <h5>Portfolio</h5>
          <h3>Some of my featured projects</h3>
        </div>
        {portfolioList
          .filter((work) => work.featured)
          .map((work) => (
            <WorkItem key={work.id} work={work}></WorkItem>
          ))}
        <div className="text-center mt-5">
          <Link to="/work" className="button main-btn-alt main-btn-lg">
            See All Projects
          </Link>
        </div>
      </Container>
    </section>
  );
};

export default Work;
