import React, { useEffect } from "react";
import {
  Container,
  Navbar,
  Nav,
  NavDropdown,
} from "react-bootstrap";
import { NavLink } from "react-router-dom";
import "../Header/header.css";

const Header = () => {
  useEffect(() => {
    window.addEventListener("scroll", isSticky);
    return () => {
      window.removeEventListener("scroll", isSticky);
    };
  }, []);

  const isSticky = () => {
    const header = document.querySelector(".header-section");
    const scrollTop = window.scrollY;
    if (scrollTop >= 120) {
      header.classList.add("is-sticky");
    } else {
      header.classList.remove("is-sticky");
    }
  };

  return (
    <header className="header-section">
      <Container>
        <Navbar expand="lg" className="p-0">
          {/* Logo */}
          <Navbar.Brand>
            <NavLink to="/" className="logo">
              Ethiopia Travel Tour
            </NavLink>
          </Navbar.Brand>

          {/* Toggle Button */}
          <Navbar.Toggle aria-controls="main-navbar" />

          {/* Main Menu */}
          <Navbar.Collapse id="main-navbar">
            <Nav className="ms-auto">
              <NavLink className="nav-link" to="/">
                HOME
              </NavLink>
              <NavLink className="nav-link" to="/about">
                ABOUT US
              </NavLink>
              <NavLink className="nav-link" to="/tours">
                TOURS
              </NavLink>

              <NavDropdown title="DESTINATION" id="destination-dropdown">
                <NavDropdown.Item as={NavLink} to="/destination/central">
                  Central Ethiopia
                </NavDropdown.Item>
                <NavDropdown.Item as={NavLink} to="/destination/eastern">
                  Eastern Ethiopia
                </NavDropdown.Item>
                <NavDropdown.Item as={NavLink} to="/destination/northern">
                  Northern Ethiopia
                </NavDropdown.Item>
                <NavDropdown.Item as={NavLink} to="/destination/southern">
                  Southern Ethiopia
                </NavDropdown.Item>
                <NavDropdown.Item as={NavLink} to="/destination/special">
                  Special Tour Package
                </NavDropdown.Item>
              </NavDropdown>

              <NavLink className="nav-link" to="/contacts">
                CONTACTs
              </NavLink>
            </Nav>
          </Navbar.Collapse>

          {/* Book Now button */}
          <div className="ms-md-4 ms-2">
            <NavLink className="primaryBtn d-none d-sm-inline-block" to="/book">
              Book Now
            </NavLink>
          </div>
        </Navbar>
      </Container>
    </header>
  );
};

export default Header;
