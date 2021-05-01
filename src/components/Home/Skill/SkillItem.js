import React from "react";
import { Card, Col } from "react-bootstrap";

const SkillItem = ({ skill }) => {
  return (
    <Col lg={1} md={2} xs={3}>
      <Card className="border-0 skill-item">
        <Card.Body>
          <div className="skill-img">
            <img src={skill.icon} alt="" />
          </div>
        </Card.Body>
      </Card>
    </Col>
  );
};

export default SkillItem;
