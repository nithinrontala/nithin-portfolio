import "./styles/Experience.css";

const experiences = [
  {
    role: "Associate Software Engineer",
    company: "LoginRadius",
    type: "Full-time",
    location: "India",
    duration: "Mar 2026 – Present",
    year: "2026",
    bullets: [
      "Develop application features and maintain backend functionality using Java and JavaScript.",
      "Implement OAuth 2.0 and OpenID Connect (OIDC) authentication, authorization, and secure identity integration workflows.",
      "Integrate AI applications with external tools and services through Model Context Protocol (MCP).",
      "Build and integrate REST APIs for application workflows and backend communication.",
      "Execute API, functional, integration, and regression tests to validate application functionality.",
      "Configure automated build and testing workflows using Jenkins, GitHub Actions, Git, and Maven.",
      "Diagnose API failures, authentication issues, and application defects.",
    ],
    tags: [
      "Java",
      "JavaScript",
      "Spring Boot",
      "OAuth 2.0 / OIDC",
      "MCP",
      "REST APIs",
      "Jenkins",
      "GitHub Actions",
    ],
  },
  {
    role: "AI Developer",
    company: "Kautilya AI",
    type: "AI Automation",
    location: "Remote",
    duration: "Nov 2025 – Jan 2026",
    year: "2025",
    bullets: [
      "Implemented Snapchat and Google Ads campaign automation workflows.",
      "Designed automated workflows to streamline repetitive lead-generation activities.",
      "Executed automation workflows, identified issues, and resolved operational failures.",
    ],
    tags: [
      "Automation Workflows",
      "Snapchat Ads",
      "Google Ads",
      "Lead Generation",
      "Workflow Validation",
    ],
  },
  {
    role: "AI / ML Developer",
    company: "BYOL Academy",
    type: "AI / ML",
    location: "Remote",
    duration: "Sep 2025 – Mar 2026",
    year: "2025",
    bullets: [
      "Developed and integrated AI/ML solutions for practical application requirements.",
      "Created an AI Humanizer to transform AI-generated content into more natural and human-like language.",
      "Built text transformation and inference workflows using Hugging Face Transformers and NLP techniques.",
      "Optimized execution workflows and deployed the application on AWS EC2.",
    ],
    tags: [
      "Hugging Face Transformers",
      "NLP",
      "Machine Learning",
      "AWS EC2",
      "Cloud Deployment",
    ],
  },
  {
    role: "Research Intern – Speech Lab",
    company: "IIIT Hyderabad",
    type: "Research",
    location: "Hyderabad, India",
    duration: "Jul 2023 – Feb 2024",
    year: "2023",
    bullets: [
      "Analyzed TED Talks and presentation datasets for NLP research.",
      "Implemented sentence tokenization and text normalization techniques.",
      "Prepared speech and text datasets for downstream natural language analysis.",
    ],
    tags: [
      "NLP Research",
      "Speech Processing",
      "Tokenization",
      "Text Normalization",
      "Dataset Preparation",
    ],
  },
];

const Experience = () => {
  return (
    <div className="experience-section section-container" id="experience">
      <div className="experience-container">
        <h2>
          Work <span>&amp;</span>
          <br /> Experience
        </h2>
        <div className="experience-info">
          <div className="experience-timeline">
            <div className="experience-dot"></div>
          </div>
          {experiences.map((exp, index) => (
            <div className="experience-info-box" key={index}>
              <div className="experience-info-in">
                <div className="experience-role">
                  <h4>{exp.role}</h4>
                  <h5>
                    {exp.company}
                    <span className="experience-type-pill">{exp.type}</span>
                  </h5>
                  <span className="experience-location-text">{exp.location}</span>
                </div>
                <h3>{exp.year}</h3>
              </div>
              <div className="experience-desc">
                <p className="experience-date-range">{exp.duration}</p>
                <ul>
                  {exp.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
                <div className="experience-tags">
                  {exp.tags.map((tag, tIndex) => (
                    <span className="experience-tag" key={tIndex}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;
