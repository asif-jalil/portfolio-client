import React from "react";
import { Container } from "react-bootstrap";
import ReactFancyBox from "react-fancybox";
import "react-fancybox/lib/fancybox.css";
import asifLg from "../../../assets/image/asif-lg.jpg";
import asif from "../../../assets/image/asif.jpg";
import "./AboutDetails.css";

const AboutHeader = () => {
   return (
      <section className="about-header">
         <Container>
            <div className="about-banner"></div>
            <div className="about-intro">
               <div className="profile-pic">
                  <ReactFancyBox
                     thumbnail={ asif}
                     image={asifLg}
                  />
               </div>

               <div className="about-intro-content">
                  <h3>Asif Jalil</h3>
                  <span>Full stack developer | Open source enthusiast</span>
               </div>
            </div>
         </Container>
      </section>
   );
};

export default AboutHeader;
