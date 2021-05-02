import React from "react";
import { Col, Row } from "react-bootstrap";
import workStyle from "./Work.module.css";

const WorkItem = ({ work }) => {
  const { name, description, features, technologies, github, live, img, scrollTime } = work;

  return (
    <div className={workStyle.workItem}>
      <Row className="no-gutters align-items-center">
        <Col md={7}>
          <div className="work-img shadow-lg">
            <img src={img} alt="" style={{ transition: `${scrollTime}s linear` }} />
          </div>
        </Col>
        <Col md={5}>
          <div className="work-detail">
            <h4 className="title">{name}</h4>
            <p className="desc">{description}</p>
            <div className="feature">
              <h5>Features</h5>
              <ul className="feature-list">
                {features?.map((feature) => (
                  <li>{feature}</li>
                ))}
              </ul>
            </div>
            <div className="technology">
              {technologies?.map((tech) => (
                <span>{tech}</span>
              ))}
            </div>
            <div className="work-link">
              {github && (
                <a href={github} target="_blank" rel="noreferrer">
                  <i class="fab fa-github"></i>
                </a>
              )}

              {live && (
                <a href={live} target="_blank" rel="noreferrer">
                  <i class="fas fa-external-link-alt"></i>
                </a>
              )}
            </div>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default WorkItem;
