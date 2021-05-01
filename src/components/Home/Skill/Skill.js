import React from "react";
import { Container, Row } from "react-bootstrap";
import "./Skill.css";
import html from "../../../assets/image/skill/html.svg";
import css from "../../../assets/image/skill/css.svg";
import js from "../../../assets/image/skill/js.svg";
import bootstrap from "../../../assets/image/skill/bootstrap.svg";
import jquery from "../../../assets/image/skill/jquery.svg";
import react from "../../../assets/image/skill/reactjs.svg";
import node from "../../../assets/image/skill/nodejs.svg";
import express from "../../../assets/image/skill/expressjs.svg";
import mongodb from "../../../assets/image/skill/mongodb.svg";
import material from "../../../assets/image/skill/material-ui.svg";
import sass from "../../../assets/image/skill/sass.svg";
import wordpress from "../../../assets/image/skill/wordpress.svg";
import SkillItem from "./SkillItem";

const skills = [
  { name: "HTML", icon: html },
  { name: "CSS", icon: css },
  { name: "Javascript", icon: js },
  { name: "Bootstrap", icon: bootstrap },
  { name: "React JS", icon: react },
  { name: "Node JS", icon: node },
  { name: "Express JS", icon: express },
  { name: "MongoDB", icon: mongodb },
  { name: "SASS", icon: sass },
  { name: "Material UI", icon: material },
  { name: "jQuery", icon: jquery },
  { name: "WordPress", icon: wordpress },
];

const Skill = () => {
  return (
    <section className="skill sec-pad-top sec-pad-bottom">
      <Container>
        <div className="section-title">
          <h5>Areas of Knowledge</h5>
          <h3>My Skill</h3>
        </div>
        <div className="skill-set">
          <Row className="align-items-center">
            {skills.map((skill) => (
              <SkillItem skill={skill}></SkillItem>
            ))}
          </Row>
        </div>
      </Container>
    </section>
  );
};

export default Skill;
