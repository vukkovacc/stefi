import React from "react";
import { Container, Row, Col, Tabs, Tab } from "react-bootstrap";
import PVCSystems from "../components/products/PVCSystems";
import AluminumSystems from "../components/products/AluminumSystems";
import Panels from "../components/products/Panels";
import SlidingSystems from "../components/products/SlidingSystems";
import Accessories from "../components/products/Accessories";
import './ProductsPage.css';

const ProductsPage = () => {
  return (
    <Container fluid className="py-5 bg-light h-100">
      {/* Hero sekcija */}
      <Row className="text-top mb-5">
        <Col>
          <h1 className="fw-bold display-5 text-primary mb-3">
            Naši proizvodi
          </h1>
          <p className="text-secondary fs-5">
            Pogledajte naše osnovne kategorije i pronađite rešenje koje vam
            odgovara.
          </p>
          <div
            className="mx-auto mt-4"
            style={{ width: "80px", height: "4px", backgroundColor: "#000000ff" }}
          />
        </Col>
      </Row>

      {/* Navigacija sa tabovima */}
      <Row>
        <Col>
          <Tabs
            defaultActiveKey="pvc"
            id="products-tabs"
            className="mb-4 justify-content-center fw-bold"
            fill
            variant="pills"
          >
            <Tab eventKey="pvc" title="PVC sistemi">
              <div className="pt-4">
                <PVCSystems />
              </div>
            </Tab>

            <Tab eventKey="aluminum" title="Aluminijumski sistemi">
              <div className="pt-4">
                <AluminumSystems />
              </div>
            </Tab>

            <Tab eventKey="panels" title="Paneli">
              <div className="pt-4">
                <Panels />
              </div>
            </Tab>

            <Tab eventKey="sliding" title="Uskocno-klizni sistemi">
              <div className="pt-4">
                <SlidingSystems />
              </div>
            </Tab>

            <Tab eventKey="accessories" title="Roletne & ostalo">
              <div className="pt-4">
                <Accessories />
              </div>
            </Tab>
          </Tabs>
        </Col>
      </Row>
    </Container>
  );
};


export default ProductsPage;
