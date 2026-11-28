import { useState } from "react";
import "./styles/About.css";

// Place your portrait image at public/images/profile.jpg to display it automatically.
const PROFILE_IMAGE = "/images/profile.jpg";

const About = () => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="about-section" id="about">
      <div className="about-container section-container">
        <div className="about-grid">
          <div className="about-portrait-wrap">
            {!imgFailed ? (
              <img
                src={PROFILE_IMAGE}
                alt="Nithin Rontala"
                className="about-portrait-img"
                onError={() => setImgFailed(true)}
              />
            ) : (
              <div className="about-portrait-fallback">
                <div className="about-monogram">NR</div>
                <h4>Nithin Rontala</h4>
                <p>Associate Software Engineer @ LoginRadius</p>
                <span className="about-meta-pill">
                  M.S. Data Science &bull; IIIT Hyderabad
                </span>
              </div>
            )}
          </div>

          <div className="about-me">
            <h3 className="title">About Me</h3>
            <p className="para">
              Software Engineer at LoginRadius and M.S. Data Science graduate
              from IIIT Hyderabad. Skilled in Java, JavaScript, Spring Boot,
              Node.js, REST APIs, Model Context Protocol (MCP), OAuth 2.0,
              OpenID Connect (OIDC), and Identity and Access Management (IAM).
              Experienced in API integration, quality engineering, CI/CD
              automation, and applied AI/ML solutions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
