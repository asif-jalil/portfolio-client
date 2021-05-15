import React from "react";
import { Container } from "react-bootstrap";
import asif from "../../../assets/image/asif.jpg";
import "./AboutDetails.css";

const AboutHeader = () => {
   return (
      <section className="about-header">
         <Container>
            <div class="about-banner"></div>
            <div class="about-intro">
               <div class="profile-pic">
                  <img src={ asif } alt="pro-pic" />
               </div>

               <div class="about-intro-content">
                  <h3>Asif Jalil</h3>
                  <span>Frontend Developer | Web Designer</span>
               </div>
            </div>
         </Container>
      </section>
   );
};

export default AboutHeader;
