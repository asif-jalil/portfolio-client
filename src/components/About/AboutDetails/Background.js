import React, { useEffect, useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import educationData from "../../../assets/Data/education";
import workData from "../../../assets/Data/workexp";
import { AboutBlock, TreeBlock } from "../../Styles/Style";
import SingleDegree from "./SingleDegree";
import SingleWork from "./SingleWork";

const Background = () => {
   const [education, setEducation] = useState([]);
   const [works, setWorks] = useState([]);

   useEffect(() => {
      setEducation(educationData);
      setWorks(workData);
   }, []);

   return (
      <div className="sec-pad-bottom">
         <Container>
            <Row>
               <Col lg={6}>
                  <AboutBlock>
                     <h4>Education</h4>
                     <TreeBlock>
                        {education.map((edu) => (
                           <SingleDegree key={edu.id} edu={edu} />
                        ))}
                     </TreeBlock>
                  </AboutBlock>
               </Col>
               <Col lg={6}>
                  <AboutBlock>
                     <h4>Work Experience</h4>
                     <TreeBlock>
                        {
                           works.map(work=><SingleWork key={work.id} work={work} />)
                        }
                     </TreeBlock>
                  </AboutBlock>
               </Col>
            </Row>
         </Container>
      </div>
   );
};

export default Background;
