import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import { Content } from "../../Styles/Style";
import "./ContactDetails.css";
import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";

const ContactDetails = () => {
   return (
      <Content className="sec-pad-top-sm sec-pad-bottom-sm ">
         <Container>
            <Row>
               <Col lg={8} md={7}>
                  <ContactForm></ContactForm>
               </Col>
               <Col lg={4} md={5}>
                  <ContactInfo></ContactInfo>
               </Col>
            </Row>
         </Container>
      </Content>
   );
};

export default ContactDetails;
