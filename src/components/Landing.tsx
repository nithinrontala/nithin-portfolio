import "./styles/Landing.css";

const Landing = () => {
  return (
    <div className="landing-section" id="landingDiv">
      <div className="landing-ambient-glow" aria-hidden="true" />
      <div className="landing-container section-container">
        <div className="landing-hero-grid">
          <div className="landing-intro">
            <h2>Hello! I&apos;m</h2>
            <h1>
              NITHIN
              <br />
              <span>RONTALA</span>
            </h1>
            <p className="landing-tagline">
              Associate Software Engineer at LoginRadius &bull; M.S. Data Science,
              IIIT Hyderabad
            </p>
          </div>

          <div className="landing-info">
            <h3>SOFTWARE</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">Engineer</div>
              <div className="landing-h2-2">Developer</div>
            </h2>
            <h2>
              <div className="landing-h2-info">Full Stack</div>
              <div className="landing-h2-info-1">AI &amp; ML</div>
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
