import React from "react";
import { Container, Row } from "react-bootstrap";
import bootstrap from "../../../assets/image/skill/bootstrap.svg";
import css from "../../../assets/image/skill/css.svg";
import express from "../../../assets/image/skill/expressjs.svg";
import html from "../../../assets/image/skill/html.svg";
import jquery from "../../../assets/image/skill/jquery.svg";
import js from "../../../assets/image/skill/js.svg";
import material from "../../../assets/image/skill/material-ui.svg";
import mongodb from "../../../assets/image/skill/mongodb.svg";
import node from "../../../assets/image/skill/nodejs.svg";
import react from "../../../assets/image/skill/reactjs.svg";
import sass from "../../../assets/image/skill/sass.svg";
import wordpress from "../../../assets/image/skill/wordpress.svg";
import "./Skill.css";
import SkillItem from "./SkillItem";

const skills = [
  {id: 1, name: "HTML", icon: html },
  {id: 2, name: "CSS", icon: css },
  {id: 3, name: "Javascript", icon: js },
  {id: 4, name: "Bootstrap", icon: bootstrap },
  {id: 5, name: "React JS", icon: react },
  {id: 6, name: "Node JS", icon: node },
  {id: 7, name: "Express JS", icon: express },
  {id: 8, name: "MongoDB", icon: mongodb },
  {id: 9, name: "SASS", icon: sass },
  {id: 10, name: "Material UI", icon: material },
  {id: 11, name: "jQuery", icon: jquery },
  {id: 12, name: "WordPress", icon: wordpress },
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
              <SkillItem key={skill.id} skill={skill}></SkillItem>
            ))}
          </Row>
        </div>
      </Container>
    </section>
  );
};

export default Skill;
