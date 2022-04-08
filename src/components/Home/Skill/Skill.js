import React from "react";
import { Container, Row } from "react-bootstrap";
import bootstrap from "../../../assets/image/skill/bootstrap.svg";
import css from "../../../assets/image/skill/css.svg";
import express from "../../../assets/image/skill/expressjs.svg";
import html from "../../../assets/image/skill/html.svg";
import js from "../../../assets/image/skill/js.svg";
import material from "../../../assets/image/skill/material-ui.svg";
import mongodb from "../../../assets/image/skill/mongodb.svg";
import node from "../../../assets/image/skill/nodejs.svg";
import react from "../../../assets/image/skill/reactjs.svg";
import sass from "../../../assets/image/skill/sass.svg";
import pug from "../../../assets/image/skill/pug.svg";
import mysql from "../../../assets/image/skill/mysql.svg";
import sequelize from "../../../assets/image/skill/sequelize.svg";
import mongoose from "../../../assets/image/skill/mongoose.png";
import "./Skill.css";
import SkillItem from "./SkillItem";
import { Link } from "react-router-dom";

const skills = [
  {id: 1, name: "HTML", icon: html },
  {id: 2, name: "CSS", icon: css },
  {id: 3, name: "Javascript", icon: js },
  {id: 4, name: "Bootstrap", icon: bootstrap },
  {id: 5, name: "React JS", icon: react },
  {id: 6, name: "Node JS", icon: node },
  {id: 7, name: "Express JS", icon: express },
  {id: 8, name: "MySQL", icon: mysql },
  {id: 9, name: "Sequelize", icon: sequelize },
  {id: 10, name: "MongoDB", icon: mongodb },
  {id: 11, name: "Mongoose", icon: mongoose },
  {id: 12, name: "SASS", icon: sass },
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
