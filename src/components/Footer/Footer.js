import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import "./Footer.css"

const Footer = () => {
  return (
    <footer>
      <Container>
        <Row>
          <Col md={6} className="text-center text-md-left">
            <p>Design And Developed By <a href="https://github.com/asif-jalil" target="_blank" rel="noreferrer">Asif Jalil</a></p>
          </Col>
          <Col md={6} className="text-center text-md-right">
            <p>Email: <a href="mailto:asifjalil0@gmail.com">asifjalil0@gmail.com</a></p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;