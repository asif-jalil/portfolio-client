import React from 'react';
import { Container } from 'react-bootstrap';
import Footer from '../../Footer/Footer';
import Header from '../../Header/Header';
import ContactDetails from '../ContactDetails/ContactDetails';

const Contact = () => {
  return (
    <main className="content-body">
      <Header title="Contact"></Header>
      <ContactDetails></ContactDetails>
      <Footer></Footer>
    </main>
  );
};

export default Contact;