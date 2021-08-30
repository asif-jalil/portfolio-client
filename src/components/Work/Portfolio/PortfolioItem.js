import React from "react";
import { Col, Accordion } from "react-bootstrap";

const PortfolioItem = ({ work }) => {
  const { name, description, features, technologies, github, live, img, scrollTime, filter } = work;

  return (
    <Col lg={4} md={6}>
      <div className="pg-work-item shadow">
        <div className="pg-work-img">
          <img src={img} alt="" style={{ transition: `${scrollTime}s linear` }} />
        </div>
        <div className="pg-work-detail">
          <h4 className="title">{name}</h4>
          <div className="technology">
            {Object.values(filter)?.map((tech, index) => (
              <span key={index}>{tech}</span>
            ))}
          </div>
          <Accordion>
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
              <Accordion.Toggle className="button icon-btn" eventKey={work.id}>
                <i className="fas fa-chevron-down"></i>
              </Accordion.Toggle>
            </div>
            <Accordion.Collapse className="mt-4" eventKey={work.id}>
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
          </Accordion>
        </div>
      </div>
    </Col>
  );
};

export default PortfolioItem;
