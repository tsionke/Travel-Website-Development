import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import "./AboutUs.css";
import BackButton from "../components/Common/BackButton";

const AboutUs = () => {
  return (
    <section className="about-us py-5">
      <Container>
        <Row>
          <Col md={12}>
            <BackButton /> {/* 👈 This was missing */}
            <h2 className="mb-4">About TravelCo</h2>
            <p>
              TravelCo is your trusted partner in discovering Ethiopia’s natural beauty and rich culture.
              Since 2010, we’ve connected thousands of travelers with unforgettable experiences.
            </p>
            <p>
              Our mission is to provide safe, exciting, and affordable adventures across historical sites,
              mountains, rivers, and deserts in Ethiopia and beyond.
            </p>
            <p>
              Whether you're looking for solo getaways or group expeditions, we’ve got something just for you.
              Thank you for choosing TravelCo!
            </p>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default AboutUs;
