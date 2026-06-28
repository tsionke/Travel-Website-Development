// src/pages/Home.jsx

import React, { useState } from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { FaMapMarkerAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

import Header from "../components/Common/Header/Header";
import Footer from "../components/Common/Footer/Footer";

import Banner from "../components/Banner/Banner";
//import AdvanceSearch from "../components/AdvanceSearch/AdvanceSearch";
import Features from "../components/Features/Features";
import PopularPlace from "../components/PopularPlace/PopularPlace";

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import "./home.css";

// Images
import tour4 from "../assets/images/tour/_Fasilides Castle in Gonder.jpeg";
import tour5 from "../assets/images/tour/19645eb.jpeg";
import tour6 from "../assets/images/tour/abay.jpg";
import tour7 from "../assets/images/tour/den.jpg";
import tour8 from "../assets/images/tour/enja.jpg";
import tour9 from "../assets/images/tour/Ethiopia-landscapes.jpg";

// Top Destination Data
const destinations = [
  {
    id: 0,
    name: "Ethiopia-landscapes",
    tours: "5 tours and activities",
    image: tour5,
  },
  {
    id: 1,
    name: "Fasilides",
    tours: "9 tours and activities",
    image: tour4,
  },
  {
    id: 2,
    name: "Abay",
    tours: "5 tours and activities",
    image: tour6,
  },
  {
    id: 3,
    name: "Danakil Depression",
    tours: "4 tours and activities",
    image: tour7,
  },
  {
    id: 4,
    name: "Historical Ethiopia",
    tours: "9 tours and activities",
    image: tour8,
  },
  {
    id: 5,
    name: "Ethiopia Landscape",
    tours: "4 tours and activities",
    image: tour9,
  },
];

const Home = () => {
  const [filteredDestinations, setFilteredDestinations] = useState(destinations);

  const handleSearch = (term) => {
    if (!term) {
      setFilteredDestinations(destinations); // Reset if empty
    } else {
      const filtered = destinations.filter((item) =>
        item.name.toLowerCase().includes(term.toLowerCase())
      );
      setFilteredDestinations(filtered);
    }
  };

  const sliderSettings = {
    dots: false,
    infinite: true,
    autoplay: true,
    slidesToShow: 4,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 4, slidesToScroll: 1, dots: true },
      },
      {
        breakpoint: 991,
        settings: { slidesToShow: 3, slidesToScroll: 1, dots: true },
      },
      {
        breakpoint: 600,
        settings: { slidesToShow: 2, slidesToScroll: 2 },
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 1, slidesToScroll: 1 },
      },
    ],
  };

  return (
    <>
      <Banner />
      
      <Features />

      {/* Top Destinations */}
      <section className="tours_section slick_slider">
        <Container>
          <Row>
            <Col md="12">
              <div className="main_heading">
                <h1>Top Destination For Your Next Vacation</h1>
              </div>
            </Col>
          </Row>

          <Row>
            <Col md="12">
              <Slider {...sliderSettings}>
                {filteredDestinations.map((destination) => (
                  <div className="img-box" key={destination.id}>
                    <Card>
                      <Card.Img
                        variant="top"
                        src={destination.image}
                        alt={destination.name}
                        className="img-fluid"
                      />
                      <Card.Body>
                        <Card.Title>{destination.name}</Card.Title>
                        <span className="tours">{destination.tours}</span>
                      </Card.Body>
                    </Card>
                  </div>
                ))}
              </Slider>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Popular Places */}
      <PopularPlace />

      {/* Call to Action */}
      <section className="call_us">
        <Container>
          <Row className="align-items-center">
            <Col md="8">
              <h5 className="title">CALL TO ACTION</h5>
              <h2 className="heading">
                READY FOR UNFORGETTABLE TRAVEL. REMEMBER US!
              </h2>
              <p className="text">
                We are here striving to put together the most fascinating and
                affordable travel experiences for you.
              </p>
            </Col>
            <Col md="4" className="text-center mt-3 mt-md-0">
              <a href="/Contacts" className="secondary_btn bounce">
                Contact Us!
                
              </a>
            </Col>
          </Row>

          {/* About Us Link Button */}
          <Row className="mt-4">
            <Col md="12" className="text-center">
              <Link to="/about" className="secondary_btn">
                Learn More About Us
                 
              </Link>
            </Col>
          </Row>
        </Container>
        <div className="overlay"></div>
      </section>
    </>
  );
};

export default Home;
