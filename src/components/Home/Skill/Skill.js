import React from "react";
import { Container, Row } from "react-bootstrap";
import express from "../../../assets/image/skill/expressjs.svg";
import git from "../../../assets/image/skill/git-icon.svg";
import js from "../../../assets/image/skill/js.svg";
import node from "../../../assets/image/skill/nodejs.svg";
import react from "../../../assets/image/skill/reactjs.svg";
import webpack from "../../../assets/image/skill/webpack.svg";
import mysql from "../../../assets/image/skill/mysql.svg";
import nest from "../../../assets/image/skill/nestjs.svg";
import typeScript from "../../../assets/image/skill/typescript.svg";
import next from "../../../assets/image/skill/nextjs.svg";
import "./Skill.css";
import SkillItem from "./SkillItem";
import { Link } from "react-router-dom";

const skills = [
  { id: 1, name: "Javascript", icon: js },
  { id: 2, name: "Typescript", icon: typeScript },
  { id: 3, name: "React JS", icon: react },
  { id: 4, name: "Next JS", icon: next },
  { id: 5, name: "Node JS", icon: node },
  { id: 6, name: "Express JS", icon: express },
  { id: 7, name: "Nest JS", icon: nest },
  { id: 8, name: "MySQL", icon: mysql },
  { id: 9, name: "Git", icon: git },
  { id: 10, name: "Webpack", icon: webpack },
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
          <Row className="align-items-center justify-content-center">
            {skills.map((skill) => (
              <SkillItem key={skill.id} skill={skill}></SkillItem>
            ))}
          </Row>
        </div>
        <div className="text-center mt-5">
          <Link to="/about" className="button main-btn-alt main-btn-lg">
            See More
          </Link>
        </div>
      </Container>
    </section>
  );
};

export default Skill;
