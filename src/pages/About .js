import React from "react";

function About() {
  return (
    <div>
      {/* About Section */}
      <div className="container">
        <h1>Bannari Amman Institute of Technology</h1>
        <p>
          Bannari Amman Institute of Technology is an Autonomous, Self-financing
          Engineering College, Approved by AICTE, New Delhi and Affiliated to Anna
          University, Chennai. Nestled on the banks of the River Bhavani, the BIT
          campus provides an environment for learning in harmony with nature.
        </p>
      </div>

      {/* Founder Section */}
      <div className="container">
        <h2>The Founder: S V Balasubramaniam (Chairman)</h2>

        <div className="container my-5">
          <p className="mb-4 lh-lg">
            These words perfectly describe our aim at Bannari Amman Institute of
            Technology. Beyond providing a sound education, we wish to provide
            our students with a holistic learning experience for life. Our aim is
            to teach students to <strong>LEARN</strong>, not just to{" "}
            <strong>STUDY</strong>. Our interactions with universities around the
            world have taught us to look at education as a complete experience,
            not just academics.
          </p>

          <p className="mb-4 lh-lg">
            As we stand on the threshold of yet another era in human development,
            we are ready and eager to welcome this new Knowledge Era, which will
            see the supremacy of brainpower over physical and financial
            strengths.
          </p>

          <p className="mb-4 lh-lg">
            Bannari Amman Institute of Technology aims to answer this need by
            providing quality education, enabling young aspirants to take on an
            increasingly competitive world.
          </p>

          <p className="mb-4 lh-lg">
            The latest curriculum and insights into engineering, technology, and
            research, coupled with state-of-the-art infrastructure, ensure that
            students gain optimal advantage in advanced technical knowledge and
            skills.
          </p>

          <p className="lh-lg">
            Exploring this website will reveal more about the Institute, its
            philosophy of <em>Learning</em>, and its unparalleled educational
            standards. I welcome you to BIT and all that it has to offer.{" "}
            <strong>Come, enlive the BIT experience!</strong>
          </p>
        </div>
      

      {/* Vision & Mission Section */}
      <div className="row">
        <div className="col">
          <div className="container card">
            <h2>Vision</h2>
            <p>
              To be a centre of excellence, providing world-class education that
              transforms individuals into intellectual, empathetic and
              responsible citizens.
            </p>
          </div>
        </div>

        <div className="col">
          <div className="container card">
            <h2>Mission</h2>
            <ul>
              <li>
                To provide top of the line infrastructure that is most conducive
                for learning.
              </li>
              <li>
                To engage committed members of faculty with modern teaching
                pedagogies.
              </li>
              <li>
                To provide state-of-the-art facilities for research and
                innovation.
              </li>
              <li>
                To collaborate industry and academia to meet global standards.
              </li>
              <li>
                To create an enterprising environment that respects diversity.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}

export default About;
