import "./styles/Work.css";
import { MdArrowOutward } from "react-icons/md";

interface Publication {
  title: string;
  authors: string;
  journal: string;
  link: string;
  description: string;
  image?: string;
}

const publications: Publication[] = [
  {
    title:
      "Automated Bot Detection on Twitter Using URL Patterns and Learning Automata",
    authors: "Nithin Rontala, et al.",
    journal:
      "International Journal of Engineering Technology & Management Sciences (IJETMS), Vol. 8, Issue 3, 2024",
    link: "https://doi.org/10.46647/ijetms.2024.v08i03.025",
    description:
      "Research publication proposing an automated bot classification method analyzing URL patterns, domain reputations, and learning automata to identify automated bot behavior on social media with high precision.",
    image: "/images/twitter.png",
  },
  {
    title:
      "Speaking Hands: Advancing Communication with Gesture Recognition Systems",
    authors: "Nithin Rontala, et al.",
    journal:
      "International Conference on Computational Intelligence and Communication Networks (ICCICN-24)",
    link: "https://github.com/nithinrontala",
    description:
      "Presented a deep learning vision system for real-time sign and hand gesture classification to facilitate accessible and intuitive communication for hearing and speech impaired individuals.",
    image: "/images/gesture.png",
  },
];

const Publications = () => {
  return (
    <div className="work-section" id="publications">
      <div className="work-container section-container">
        <h2>
          Research <span>Publications</span>
        </h2>

        <div className="projects-grid">
          {publications.map((pub, index) => (
            <article className="project-card" key={pub.title}>
              <div className="project-card-top">
                <div className="project-card-header">
                  <span className="project-number">0{index + 1}</span>
                  {pub.link && (
                    <a
                      className="project-link-btn"
                      href={pub.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${pub.title}`}
                      data-cursor="disable"
                    >
                      <MdArrowOutward />
                    </a>
                  )}
                </div>

                {pub.image && (
                  <div className="publication-image-wrap">
                    <img src={pub.image} alt={pub.title} />
                  </div>
                )}

                <div className="project-card-body">
                  <h4>{pub.title}</h4>
                  <p className="project-category">{pub.authors}</p>
                  <p className="project-desc">{pub.description}</p>
                </div>
              </div>

              <div className="project-card-footer">
                <span className="tools-label">Journal / Conference</span>
                <p className="project-meta-text">{pub.journal}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Publications;
