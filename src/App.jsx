import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Image, Nav } from "react-bootstrap";
import CardsComp from "./CardsComp";
import Carousel from "react-bootstrap/Carousel";

function App() {
  return (
    <>
      {/* Navbar with Avatar */}
      <Nav
        className="  align-items-center px-3"
        activeKey="/home"
        onSelect={(selectedKey) => alert(`selected ${selectedKey}`)}
      >
        {/* Avatar on the left */}
        <Nav.Item className="me-3">
          <Image
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJ21z0539vt8G3HeS--pUTI4DCNaackvo0nw&s"
            roundedCircle
            width={90}
            height={90}
            alt="avatar"
          />
        </Nav.Item>

        {/* Links */}
        <Nav.Item>
          <Nav.Link href="/home">Home</Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link eventKey="link-1">My App</Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link eventKey="link-2">About</Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link eventKey="disabled" disabled>
            Disabled
          </Nav.Link>
        </Nav.Item>
      </Nav>

      {/* Name on Top */}
      <Container className=" bg-dark text-white text-center my-4">
        <h2>Onthatile Nthutang😻</h2>
      </Container>

      {/* Carousel Section */}
      <Container className="my-4">
        <Carousel>
          <Carousel.Item>
            <img
              className="d-block w-100"
              src="https://images.unsplash.com/photo-1623013438264-d176fb91ee99?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bWVyY2VkZXMlMjBiZW56JTIwbG9nb3xlbnwwfHwwfHx8MA%3D%3D"
              alt="First slide"
            />
            <Carousel.Caption>
              <h3>First Slide</h3>
              <p>Mecerdes-Benze Logo</p>
            </Carousel.Caption>
          </Carousel.Item>

          <Carousel.Item>
            <img
              className="d-block w-100"
              src="https://etimg.etb2bimg.com/photo/107684845.cms"
              alt="Second slide"
            />
            <Carousel.Caption>
              <h3>Second Slide</h3>
              <p>This is the second carousel slide</p>
            </Carousel.Caption>
          </Carousel.Item>

          <Carousel.Item>
            <img
              className="d-block w-100"
              src="https://lh3.googleusercontent.com/CSYrRVnjPGWCOVgwD8c_-4xMPGNrp3sMuSrANlNTDzKVkEfaHbi4a0eekEFLlhvfBaLg1ppj2n1IymM1TRD5TQ=s1500"
              alt="Third slide"
            />
            <Carousel.Caption>
              <h3>Third Slide</h3>
              <p>This is the third carousel slide</p>
            </Carousel.Caption>
          </Carousel.Item>
        </Carousel>
      </Container>

      {/* Cards Section */}
      <Container className="my-5">
        <Row className="text-center">
          <CardsComp
            title="HTML"
            text="HTML is the standard markup language for structuring content on the web."
            image="https://upload.wikimedia.org/wikipedia/commons/6/61/HTML5_logo_and_wordmark.svg"
          />
          <CardsComp
            title="CSS"
            text="CSS is used to style and format HTML elements for beautiful designs."
            image="https://miro.medium.com/v2/resize:fit:1200/1*qG3OT-9cER8Nt-P7KR3YPw.jpeg"
          />
          <CardsComp
            title="JavaScript"
            text="JavaScript makes web pages interactive, dynamic, and functional."
            image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbR4pLKMxRK6ABJx1jxD6lc1QWtY3JXM3Qdw&s"
          />
        </Row>
      </Container>
    </>
  );
}

export default App;