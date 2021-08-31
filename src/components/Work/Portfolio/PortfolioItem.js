import React from "react";
import { useState } from "react";
import { Col, Accordion, Card } from "react-bootstrap";

const PortfolioItem = ({ work }) => {
  const [isExpand, setIsExpand] = useState(false);
  const { name, description, features, technologies, github, live, img, scrollTime, filter } = work;

  return (
    <Col lg={4} md={6}>
      <div className="pg-work-item shadow">
        <div className="pg-work-img">
          <img src={img} alt="" style={{ transition: `${scrollTime}s linear` }} />
        </div>
        <Accordion>
          <Accordion.Toggle
            onClick={() => setIsExpand(!isExpand)}
            as={Card.Header}
            className={`pg-accordion-header d-flex justify-content-between align-items-start ${isExpand && "expand"}`}
            eventKey={work.id + 1}
          >
            <h4 className="title">{name}</h4>
            <span className={`button icon-btn`}>
              <i className="fas fa-chevron-down"></i>
            </span>
          </Accordion.Toggle>
          <div className="pg-work-detail">
            <Accordion.Collapse eventKey={work.id + 1}>
              <>
                <p className="desc">{description}</p>
                <div className="feature">
                  <h5>Features</h5>
                  <ul className="feature-list">
                    {features?.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </div>
                <div className="technology">
                  <h5>Technology Stack</h5>
                  {technologies?.map((tech, index) => (
                    <span key={index}>{tech}</span>
                  ))}
                </div>
              </>
            </Accordion.Collapse>

            <div className="d-flex justify-content-between align-items-center">
              {!isExpand && (
                <div className="technology mb-0">
                  {Object.values(filter)?.map((tech, index) => (
                    <span key={index}>{tech}</span>
                  ))}
                </div>
              )}
              <div className="d-flex justify-content-between align-items-center">
                <div className="pg-work-link">
                  {github && (
                    <a href={github} target="_blank" rel="noreferrer">
                      <i className="fab fa-github"></i>
                    </a>
                  )}

                  {live && (
                    <a href={live} target="_blank" rel="noreferrer">
                      <i className="fas fa-external-link-alt"></i>
                    </a>
                  )}
                </div>
              </div>
            </div>
            {
              !github && <small className="text-warning mb-0"><i className="fas fa-exclamation-triangle"></i> Source code is private for commercial issue</small>
            }
          </div>
        </Accordion>
      </div>
    </Col>
  );
};

export default PortfolioItem;
