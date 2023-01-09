import React, { useEffect, useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import interestData from "../../../assets/Data/Interest";
import languageData from "../../../assets/Data/language";
import myInfoData from "../../../assets/Data/myInfo";
import skillData from "../../../assets/Data/skill";
import educationData from "../../../assets/Data/education";
import workData from "../../../assets/Data/workexp";
import { AboutBlock, Content, TreeBlock } from "../../Styles/Style";
import SingleInfo from "./SingleInfo";
import SingleInterest from "./SingleInterest";
import SingleSkill from "./SingleSkill";
import SingleWork from "./SingleWork";
import SingleDegree from "./SingleDegree";

const PersonalInfo = () => {
  const [myInfo, setMyInfo] = useState([]);
  const [language, setLanguage] = useState([]);
  const [skills, setSkills] = useState([]);
  const [interests, setInterests] = useState([]);
    const [education, setEducation] = useState([]);
   const [works, setWorks] = useState([]);

  useEffect(() => {
    setMyInfo(myInfoData);
    setLanguage(languageData);
    setSkills(skillData);
    setInterests(interestData);
    setEducation(educationData);
    setWorks(workData);
  }, []);

  return (
    <Content>
      <div className="sec-pad-top-sm">
        <Container>
          <AboutBlock>
            <h4>Intro</h4>
              <p>
                I'm a full stack developer. Now I’m working as a Full Stack Developer at Technext Limited. Recently I'm working with React JS, Node JS, Express JS, Nest JS & MySQL. I also have some experience working with MongoDB. Every time I want to develop myself by learning new skills that helps me to build a strong career.
              </p>
          </AboutBlock>

          <Row>
            <Col lg={5}>
              <AboutBlock>
                <h4>My Info</h4>
                {myInfo.map((info) => (
                  <SingleInfo key={info.id} title={info.title} detail={info.detail} />
                ))}
              </AboutBlock>

              <AboutBlock>
                <h4>Skills</h4>
                <div className="d-flex flex-wrap">
                  {skills.map((skill) => (
                    <SingleSkill key={skill.id} title={skill.name} icon={skill.icon} />
                  ))}
                </div>
              </AboutBlock>

              <AboutBlock>
                  <h4>Education</h4>
                  <TreeBlock>
                    {education.map((edu) => (
                        <SingleDegree key={edu.id} edu={edu} />
                    ))}
                  </TreeBlock>
              </AboutBlock>

              <AboutBlock>
                <h4>Languages</h4>
                <div className="mb-4">
                  {language.map((info) => (
                    <SingleInfo key={info.id} title={info.title} detail={info.detail} />
                  ))}
                </div>

                <h4>Interest</h4>
                <div className="d-flex flex-wrap">
                  {interests.map((interest) => (
                    <SingleInterest key={interest.id} title={interest.title} icon={interest.icon} />
                  ))}
                </div>
              </AboutBlock>
            </Col>

            <Col lg={7}>
              <AboutBlock>
                <h4>Work Experience</h4>
                <TreeBlock>
                  {works.map(work=><SingleWork key={work.id} work={work} />)}
                </TreeBlock>
              </AboutBlock>
            </Col>
          </Row>
        </Container>
      </div>
    </Content>
  );
};

export default PersonalInfo;
