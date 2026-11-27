import "./styles/Work.css";
import { MdArrowOutward } from "react-icons/md";

interface Patent {
  title: string;
  inventors: string;
  patentNumber: string;
  year: string;
  description: string;
  image?: string;
  link?: string;
}

const patents: Patent[] = [
  {
    title:
      "Violence Detection: Improved AI/ML Approach for Real-Time CCTV Monitoring",
    inventors: "Nithin Rontala, et al.",
    patentNumber: "Patent Application No: 202341029626",
    year: "2023",
    description:
      "Developed an improved artificial intelligence and machine learning algorithm to detect percentages of violence and non-violence from real-time CCTV monitoring feeds, enabling automated threat alerts with high inference speed.",
    image: "/images/violence.png",
    link: "https://github.com/nithinrontala",
  },
];

const Patents = () => {
  return (
    <div className="work-section" id="patents">
      <div className="work-container section-container">
        <h2>
          Patents <span>&amp; Innovations</span>
        </h2>

        <div className="patents-grid">
          {patents.map((pat, index) => (
            <article className="project-card patent-card" key={pat.title}>
              <div className="patent-card-content">
                <div className="project-card-top">
                  <div className="project-card-header">
                    <span className="project-number">0{index + 1}</span>
                    {pat.link && (
                      <a
                        className="project-link-btn"
                        href={pat.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${pat.title}`}
                        data-cursor="disable"
                      >
                        <MdArrowOutward />
                      </a>
                    )}
                  </div>

                  <div className="project-card-body">
                    <h4>{pat.title}</h4>
                    <p className="project-category">{pat.inventors}</p>
                    <p className="project-desc">{pat.description}</p>
                  </div>
                </div>

                <div className="project-card-footer">
                  <span className="tools-label">Patent Number &amp; Year</span>
                  <div className="project-tags">
                    <span className="project-tag">{pat.patentNumber}</span>
                    <span className="project-tag">{pat.year}</span>
                  </div>
                </div>
              </div>

              {pat.image && (
                <div className="patent-image-wrap">
                  <img src={pat.image} alt={pat.title} />
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Patents;
