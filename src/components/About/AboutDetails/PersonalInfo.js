import React, { useEffect, useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import interestData from "../../../assets/Data/Interest";
import languageData from "../../../assets/Data/language";
import myInfoData from "../../../assets/Data/myInfo";
import skillData from "../../../assets/Data/skill";
import { AboutBlock } from "../../Styles/Style";
import SingleInfo from "./SingleInfo";
import SingleInterest from "./SingleInterest";
import SingleSkill from "./SingleSkill";

const PersonalInfo = () => {
   const [myInfo, setMyInfo] = useState([]);
   const [language, setLanguage] = useState([]);
   const [skills, setSkills] = useState([]);
   const [interests, setInterests] = useState([]);

   useEffect(() => {
      setMyInfo(myInfoData);
      setLanguage(languageData);
      setSkills(skillData);
      setInterests(interestData);
   }, []);

   return (
      <div className="sec-pad-top-sm">
         <Container>
            <Row>
               <Col lg={5}>
                  <AboutBlock>
                     <h4>My Info</h4>
                     {myInfo.map((info) => (
                        <SingleInfo key={info.id} title={info.title} detail={info.detail} />
                     ))}
                  </AboutBlock>
               </Col>
               <Col lg={7}>
                  <AboutBlock>
                     <h4>Intro</h4>
                     <p>
                        I'm a web designer and front-end developer. Now I’m
                        working as a Web Designer at VoicePro LLC. Recently I'm
                        working with React JS. I also have some experience
                        working with Node JS, Express JS and MongoDB. Every time
                        I want to develop myself by learning new skills that
                        helps me to build a strong career. Take a look at my
                        work and get in touch.{" "}
                     </p>
                  </AboutBlock>
               </Col>
            </Row>

            <Row>
               <Col lg={7}>
                  <AboutBlock>
                     <h4>Skill</h4>
                     <div className="d-flex flex-wrap">
                        {skills.map((skill) => (
                           <SingleSkill key={skill.id} title={skill.name} icon={skill.icon} />
                        ))}
                     </div>
                  </AboutBlock>
               </Col>
               <Col lg={5}>
                  <AboutBlock>
                     <h4>Languages</h4>
                     <div className="mb-4">
                        {language.map((info) => (
                           <SingleInfo
                              key={info.id}
                              title={info.title}
                              detail={info.detail}
                           />
                        ))}
                     </div>

                     <h4>Interest</h4>
                     <div className="d-flex flex-wrap">
                        {interests.map((interest) => (
                           <SingleInterest
                              key={interest.id}
                              title={interest.title}
                              icon={interest.icon}
                           />
                        ))}
                     </div>
                  </AboutBlock>
               </Col>
            </Row>
         </Container>
      </div>
   );
};

export default PersonalInfo;
