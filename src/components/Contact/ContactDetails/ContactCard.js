import React from "react";
import { Card } from "react-bootstrap";

const ContactCard = ({ info }) => {
  const { name, icon, detail, link } = info;

  return (
    <Card className="contact-card shadow border-0">
      <Card.Body>
        <div className="icon">
          <img src={icon} alt="" />
        </div>
        <div className="detail">
          <h5>{name}</h5>
          {link ? (
            <p>
              <a href={link} target="_blank" rel="noreferrer">
                {detail}
              </a>
            </p>
          ) : (
            <p>{detail}</p>
          )}
        </div>
      </Card.Body>
    </Card>
  );
};

export default ContactCard;
