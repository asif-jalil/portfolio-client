import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import work1 from "../../../assets/image/work/1.jpg";
import "./Work.css";
import workStyle from "./Work.module.css";

const Work = () => {
  return (
    <section className={workStyle.work + "sec-pad-top sec-pad-bottom"}>
      <Container>
        <div className="section-title">
          <h5>Portfolio</h5>
          <h3>Some of my recent projects</h3>
        </div>
        <div className="work-item">
          <Row className="no-gutters align-items-center">
            <Col md={7}>
              <div className="work-img shadow-lg">
                <img src={work1} alt="" />
              </div>
            </Col>
            <Col md={5}>
              <div className="work-detail">
                <h4 className="title">Nouka Baich Website</h4>
                <p className="desc">A single page application where user can hire their desired boat. And users can pay with stripe.</p>
                <div className="feature">
                  <h5>Features</h5>
                  <ul className="feature-list">
                    <li>Users can payment with Stripe</li>
                    <li>Admin can update Booking status</li>
                    <li>Review system integrated</li>
                    <li>Separate User and admin panel</li>
                  </ul>
                </div>
                <div className="technology">
                  <span>React JS</span>
                  <span>Node JS</span>
                  <span>Express JS</span>
                  <span>MongoDB</span>
                  <span>React Router</span>
                  <span>React Bootstrap</span>
                  <span>Firebase</span>
                  <span>Stripe</span>
                </div>
              </div>
            </Col>
          </Row>
        </div>
      </Container>
    </section>
  );
};

export default Work;
