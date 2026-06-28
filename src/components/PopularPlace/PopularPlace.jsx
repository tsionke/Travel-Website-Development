
import React from "react";
import "../PopularPlace/popular-place.css";
import { Card, Col, Container, Row, Stack } from "react-bootstrap";

import Axum from "../../assets/images/popular/Axum-Stelae-Ethiopia.jpg";
import Semienmountain from "../../assets/images/popular/bale mountain.jpg";
import Danakil from "../../assets/images/popular/Danakil depression.jpg";
import Ethiopia from "../../assets/images/popular/ethiopia historical.jpg";
import harar from "../../assets/images/popular/harar city.jpg";
import lalibela from "../../assets/images/popular/lalibela.jpg";
import omovalley  from "../../assets/images/popular/omo valley.jpg";
import semienmountain from "../../assets/images/popular/semien mountain.jpg";

const PopularPlace = () => {
  

  const populars = [
    {
      id: 0,
      tilte: "semien mountain",
      image: Semienmountain,
      location: "Amhara Region, Ethiopia",
      category: ["Airplane Tour", "Car Tour"],
      days: "15 days - 14 nights",
      price: 3300.00,
      afterDiscount: 3200.00,
      rating: 3,
      reviews: 5,
      
    },
    {
      id: 1,
      tilte: "Danakil depression",
      image: Danakil,
      location: "Afar Region, Ethiopia",
      category: ["Car Tour"], 
      days: "12 days - 11 nights",
      price: 287,
      afterDiscount: 282,
      rating: 4,
      reviews: 9,
    },
    {
      id: 2,
      tilte: "ethiopia historical Router",
      image: Ethiopia,
      location: "Ethiopia",
      category: ["Car Tour"],
      days: "14 days - 13 nights",
      price: 2600,
      afterDiscount: 2500,
      rating: 4,
      reviews: 9,
    },
    {
      id: 3,
      tilte: "Axum-Stelae-Ethiopia",
      image: Axum,
      location: "Tigray Region, Ethiopia",
      category: [ "Airplane Tour"],
      days: "5 days - 4 nights",
      price: 700,
      afterDiscount: 600,
      rating: 5,
      reviews: 20,
    },
    {
      id: 4,
      tilte: "harar city",
      image: harar ,
      location: "diredawa,Ethiopia",
      category: ["car Tour", "Wildlife"],
      days: "3 days - 2 hours",
      price: 500,
      afterDiscount: 400,
      rating: 3,
      reviews: 12,
    },
    {
      id: 5,
      tilte: "lalibela",
      image: lalibela,
      location: "Amhara Region, Ethiopia",
      category: ["Car Tour"],
      days: "14 days - 13 nights",
      price: 2600,
      afterDiscount: 2500,
      rating: 3,
      reviews: 12,
    },
    {
      id: 6,
      tilte: "omo valley",
      image: omovalley,
      location: "southEthiopia , Ethiopia",
      category: ["Car Tour", "Wildlife"],
      days: "8 day - 7 night",
      price: 1700,
      afterDiscount: 1600,
      rating: 5,
      reviews: 18,
    },
    {
      id: 7,
      tilte: "semien mountain",
      image: semienmountain,
      location: "Amhara Region, Ethiopia",
      category: ["car Tour", "Tour & Cruise"],
      days: "15 night - 14 night",
      price: 3300,
      afterDiscount: 3200,
      rating: 4,
      reviews: 22,
    },
  ];

  return (
    <section className="popular">
      <Container>
        <Row>
          <Col md="12">
            <div className="main_heading">
              <h1> Popular Activities </h1>
            </div>
          </Col>
        </Row>
        <Row>
        {populars.map((val, inx)=>{
          return(
          <Col  md={3} sm={6} xs={12} className="mb-5" key={inx}>
            <Card className="rounded-2 shadow-sm">
              <Card.Img
                variant="top"
                src={val.image}
                className="img-fluid"
                alt={"image"}
              />
              <Card.Body>
                <Card.Text>
                  <i className="bi bi-geo-alt"></i>
                  <span className="text">{val.location}</span>
                </Card.Text>
                <Card.Title> {val.tilte} </Card.Title>
                <p className="reviwe">
                  <span>
                    <i className="bi bi-star-fill me-1"></i>
                  </span>
                  <span>{val.rating} </span>
                  <span>( {val.reviews} reviews )</span>
                </p>
                {val.category.map((cat, index)=>{
                  return(
                    <span key={index} 
                    className={cat.replace(/ .*/, "") + " badge"}>{cat}</span>
                  )
                })}
                
              </Card.Body>

              <Card.Footer className="py-4">
                {val.afterDiscount ? (
                  <p className="text-decoration-line-through"> Br{val.price.toFixed(2)}</p>
                ): ""}
               
                <Stack
                  direction="horizontal"
                  className="justify-content-between  mt-3"
                >
                  <p>
                    From <b>{val.afterDiscount ? val.afterDiscount.toFixed(2) : val.price.toFixed(2)}</b>
                  </p>
                  <p>
                  
                    <i className="bi bi-clock"></i> {val.days}
                  </p>
                </Stack>
              </Card.Footer>
            </Card>
          </Col>
        )
        })}
        </Row>
      </Container>
    </section>
  );
};

export default PopularPlace;
