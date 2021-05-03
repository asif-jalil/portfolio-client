import React from 'react';
import { Container } from 'react-bootstrap';
import "./Header.css"

const Header = ({title}) => {
  return (
    <section className="header">
      <Container>
        <div className="header-content">
          <h3 className="header-title">{title}</h3>
        </div>
      </Container>
    </section>
  );
};

export default Header;