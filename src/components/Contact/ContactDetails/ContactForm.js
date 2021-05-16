import emailjs from "emailjs-com";
import React, { useState } from "react";
import { Alert, Card, Col, Form } from "react-bootstrap";

const ContactForm = () => {
   const [mailSent, setMailSent] = useState("");

   const sendEmail = (e) => {
      e.preventDefault();

      emailjs
         .sendForm(
            "gmail_asifjalil",
            "template_portfolio",
            e.target,
            "user_T2mOizyPXiMrODsVcRBmT"
         )
         .then(
            (result) => {
               if (result.status === 200) {
                  setMailSent("ok");
               }
            },
            (error) => {
              if (error) {
                 console.log(error)
                  setMailSent("error");
               }
            }
         );
      e.target.reset();
   };

   return (
      <Card className="contact-form shadow border-0">
         <Card.Body>
            <div className="section-title">
               <h5>Have Any question?</h5>
               <h3>Let's get in touch</h3>
            </div>
            {mailSent === "" && (
               <Form onSubmit={sendEmail}>
                  <Form.Row>
                     <Form.Group as={Col} controlId="name">
                        <Form.Control
                           type="text"
                           name="name"
                           placeholder="Name"
                           required
                        />
                     </Form.Group>

                     <Form.Group as={Col} controlId="email">
                        <Form.Control
                           type="email"
                           name="email"
                           placeholder="Email"
                           required
                        />
                     </Form.Group>
                  </Form.Row>
                  <Form.Group controlId="subject">
                     <Form.Control
                        type="text"
                        name="subject"
                        placeholder="Subject"
                     />
                  </Form.Group>
                  <Form.Group controlId="message">
                     <Form.Control
                        as="textarea"
                        name="message"
                        placeholder="Message"
                        required
                     />
                  </Form.Group>
                  <button className="button main-btn-alt">Submit</button>
               </Form>
            )}
            {mailSent === "ok" && (
               <Alert variant="success">
                  Thanks for contacting me. I will reply as soon as possible.
               </Alert>
            )}
            {mailSent === "error" && (
               <Alert variant="danger">
                  Something happens wrong. Please try again.
               </Alert>
            )}
         </Card.Body>
      </Card>
   );
};

export default ContactForm;
