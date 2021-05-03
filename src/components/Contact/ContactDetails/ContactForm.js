import React from "react";
import { Card, Col, Form } from "react-bootstrap";

const ContactForm = () => {
  return (
    <Card className="contact-form shadow border-0">
      <Card.Body>
        <div className="section-title">
          <h5>Have Any question?</h5>
          <h3>Let's get in touch</h3>
        </div>
        <Form>
          <Form.Row>
            <Form.Group as={Col} controlId="name">
              <Form.Control type="text" name="name" placeholder="Name" />
            </Form.Group>

            <Form.Group as={Col} controlId="email">
              <Form.Control type="email" name="email" placeholder="Email" />
            </Form.Group>
          </Form.Row>
          <Form.Group controlId="subject">
            <Form.Control type="text" name="subject" placeholder="Subject" />
          </Form.Group>
          <Form.Group controlId="message">
            <Form.Control as="textarea" name="message" placeholder="Message" />
          </Form.Group>
          <button className="button main-btn-alt">Submit</button>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default ContactForm;
