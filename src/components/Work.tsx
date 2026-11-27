import { useRef } from "react";
import "./styles/Work.css";
import { MdArrowBack, MdArrowForward, MdArrowOutward } from "react-icons/md";

interface Project {
  title: string;
  category: string;
  tools: string[];
  description: string;
  image?: string;
  link?: string;
}

const projects: Project[] = [
  {
    title: "Learning Hub",
    category: "Full-Stack Web Application",
    tools: [
      "React",
      "MongoDB",
      "REST APIs",
      "Dynamic Filtering",
      "Automated Email Workflow",
    ],
    description:
      "A full-stack educational web application for discovering and applying to programs. Features multi-criteria dynamic filtering (category, duration, start date), an automated application submission workflow with confirmation emails, and a comprehensive counselor review workflow for application decisions.",
    image: "/images/learning-hub.png",
    link: "https://github.com/nithinrontala",
  },
  {
    title: "AI Humanizer",
    category: "NLP-Based Text Transformation",
    tools: [
      "Python",
      "Hugging Face Transformers",
      "AWS EC2",
      "NLP Pipelines",
      "Cloud Inference",
    ],
    description:
      "An end-to-end NLP-based model and inference pipeline engineered to transform AI-generated content into more natural and human-like language. Leverages Hugging Face Transformers for sophisticated linguistic transformation and is deployed on AWS EC2 for cloud inference.",
    image: "/images/ai-humanizer.png",
    link: "https://github.com/nithinrontala",
  },
  {
    title: "Video Analytics",
    category: "AI/ML & Computer Vision",
    tools: ["Python", "OpenCV", "Face Detection", "Audio Transcription"],
    description:
      "An automated video analytics pipeline combining computer vision and speech processing for real-time face detection, frame-level visual analysis, and audio transcription.",
    image: "/images/1.png",
    link: "https://github.com/nithinrontala",
  },
  {
    title: "Age And Gender Prediction",
    category: "Computer Vision & Deep Learning",
    tools: ["Python", "Deep Learning", "Facial Recognition", "Computer Vision"],
    description:
      "A deep learning computer vision model for facial attribute analysis that detects faces and predicts age groups and gender from images and video streams.",
    image: "/images/age-gender.png",
    link: "https://github.com/nithinrontala",
  },
];

const Work = () => {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const handleScroll = (direction: "left" | "right") => {
    const container = scrollRef.current;
    if (!container) return;
    const gap = parseFloat(getComputedStyle(container).columnGap || "0");
    const step = container.clientWidth + gap;
    container.scrollBy({
      left: direction === "left" ? -step : step,
      behavior: "smooth",
    });
  };

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <div className="work-header-row">
          <h2>
            Featured <span>Projects</span>
          </h2>
          <div className="projects-scroll-controls">
            <button
              type="button"
              className="projects-scroll-btn"
              onClick={() => handleScroll("left")}
              aria-label="Scroll projects left"
              data-cursor="disable"
            >
              <MdArrowBack />
            </button>
            <button
              type="button"
              className="projects-scroll-btn"
              onClick={() => handleScroll("right")}
              aria-label="Scroll projects right"
              data-cursor="disable"
            >
              <MdArrowForward />
            </button>
          </div>
        </div>

        <div className="projects-scroll" ref={scrollRef}>
          {projects.map((project, index) => (
            <article className="project-card project-slide-card" key={project.title}>
              <div className="patent-card-content">
                <div className="project-card-top">
                  <div className="project-card-header">
                    <span className="project-number">0{index + 1}</span>
                    {project.link && (
                      <a
                        className="project-link-btn"
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} on GitHub`}
                        data-cursor="disable"
                      >
                        <MdArrowOutward />
                      </a>
                    )}
                  </div>

                  <div className="project-card-body">
                    <h4>{project.title}</h4>
                    <p className="project-category">{project.category}</p>
                    <p className="project-desc">{project.description}</p>
                  </div>
                </div>

                <div className="project-card-footer">
                  <span className="tools-label">Technologies &amp; Architecture</span>
                  <div className="project-tags">
                    {project.tools.map((tool) => (
                      <span className="project-tag" key={tool}>
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {project.image && (
                <div className="project-side-image-wrap">
                  <img src={project.image} alt={project.title} />
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
