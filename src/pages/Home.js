import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      {/* Top About Link */}
      <Link to="/about">About</Link>

      {/* Carousel */}
      <div className="container-fluid p-0">
        <div
          id="carouselExampleCaptions"
          className="carousel slide"
          data-bs-ride="carousel"
        >
          <div className="carousel-indicators">
            <button
              type="button"
              data-bs-target="#carouselExampleCaptions"
              data-bs-slide-to="0"
              className="active"
            ></button>
            <button
              type="button"
              data-bs-target="#carouselExampleCaptions"
              data-bs-slide-to="1"
            ></button>
            <button
              type="button"
              data-bs-target="#carouselExampleCaptions"
              data-bs-slide-to="2"
            ></button>
          </div>

          <div className="carousel-inner">
            <div className="carousel-item active">
              <img
                src="https://sankarassociates.in/wp-content/uploads/2020/07/6W6A9643_1.jpg"
                className="d-block w-100"
                alt="Campus"
                height="600"
              />
              <div className="carousel-caption d-none d-md-block">
                <h5>Stay Ahead</h5>
                <p>Slogan To Keep Ahead In Future</p>
              </div>
            </div>

            <div className="carousel-item">
              <img
                src="https://www.bitsathy.ac.in/wp-content/uploads/About-Card-scaled.jpg"
                className="d-block w-100"
                alt="BIT"
                height="600"
              />
              <div className="carousel-caption d-none d-md-block">
                <h5>Hands on Experience College</h5>
                <p>Physical and Theoretical Mode Of Learning</p>
              </div>
            </div>

            <div className="carousel-item">
              <img
                src="https://sankarassociates.in/wp-content/uploads/2020/07/6W6A9344_1.jpg"
                className="d-block w-100"
                alt="Placement"
                height="600"
              />
              <div className="carousel-caption d-none d-md-block">
                <h5>100% Placement</h5>
                <p>Best Experience to Match Industry Needs</p>
              </div>
            </div>
          </div>

          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon"></span>
          </button>

          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon"></span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="container mt-4">
        <div className="alert alert-info text-center">
          <b>
            BIT Defines{" "}
            <span className="badge bg-danger">100% Placement!!!</span>
          </b>
        </div>

        <div className="row text-center">
          <h1>Bannari Amman Institute Of Technology</h1>
          <p>
            Bannari Amman Institute of Technology is an Autonomous,
            Self-Financing Engineering College approved by AICTE and affiliated
            to Anna University. The campus provides a peaceful learning
            environment.
          </p>
        </div>

        <div className="row mt-4">
          {[1, 2, 3].map((item) => (
            <div
              className="col-md-4 d-flex justify-content-center"
              key={item}
            >
              <div className="card" style={{ width: "18rem" }}>
                <img
                  src="https://placehold.co/280x140"
                  className="card-img-top"
                  alt="Card"
                />
                <div className="card-body">
                  <h5 className="card-title">Card Title</h5>
                  <p className="card-text">
                    Some quick example text to build on the card title.
                  </p>

                  <Link to="/about" className="btn btn-primary">
                    Go somewhere
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
       <footer className="bg-dark text-white pt-4">
  <div className="container">
    <div className="row">

      {/* Column 1 */}
      <div className="col-md-4">
        <img
          src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOMAAACUCAMAAABWd24H..."
          alt="BIT Logo"
          className="img-fluid mb-3"
        />
        <h5>Bannari Amman Institute of Technology</h5>
        <p>
          Trust the process. Bannari Amman Institute of Technology is an
          Autonomous, Self-financing Engineering College approved by AICTE
          and affiliated to Anna University.
        </p>
      </div>

      {/* Column 2 */}
      <div className="col-md-4">
        <h5>Quick Links</h5>
        <ul className="list-unstyled">
          <li>
            <Link to="/" className="text-white text-decoration-none">
              Home
            </Link>
          </li>
          <li>
            <Link to="/about" className="text-white text-decoration-none">
              About Us
            </Link>
          </li>
          <li>
            <Link to="/contact" className="text-white text-decoration-none">
              Contact
            </Link>
          </li>
        </ul>
      </div>

      {/* Column 3 */}
      <div className="col-md-4">
        <h5>BIT Login</h5>
        <p>Enjoy the experience by logging into BIT portal</p>
        <button className="btn btn-primary">Login</button>
      </div>

    </div>

    <hr className="border-light" />

    <div className="text-center pb-3">
      © 2025 | Bannari Amman Institute Of Technology | All rights reserved
    </div>
  </div>
</footer>

    </>
  );
}

export default Home;
