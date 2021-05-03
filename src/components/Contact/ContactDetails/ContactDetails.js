import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import ContactForm from './ContactForm';
import "./ContactDetails.css"
import ContactInfo from './ContactInfo';

const ContactDetails = () => {
  return (
    <section className="content">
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
    </section>
  );
};

export default ContactDetails;