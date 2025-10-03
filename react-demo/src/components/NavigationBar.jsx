import { Navbar, Nav, Container, Button, Image } from "react-bootstrap";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { isAuthenticated, logout } from "../auth.js";
import logo from "../assets/miks-logo.png";

const NavigationBar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <Navbar bg="black" variant="dark" expand="lg">
      <Container>
        {/* Logo levo */}
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
          {/* Ako imaš sliku loga ubaci je ovde */}
          <Image
            src={logo} // zameni putanju do svog loga
            alt="Logo"
            width="100"
            height="61"
            rounded
            className="me-2"
          />
          Stolarija
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbar-nav" />
        <Navbar.Collapse id="navbar-nav">
          {/* Navigacija desno */}
          <Nav className="ms-auto me-3">
            <Nav.Link
              as={Link}
              to="/"
              className={location.pathname === "/" ? "active" : ""}
            >
              Home
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/work"
              className={location.pathname === "/work" ? "active" : ""}
            >
              Products
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/about"
              className={location.pathname === "/about" ? "active" : ""}
            >
              About
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/contact"
              className={location.pathname === "/contact" ? "active" : ""}
            >
              Contact
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;
