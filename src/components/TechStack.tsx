import Marquee from "react-fast-marquee";
import {
  MdCode,
  MdSecurity,
  MdHub,
  MdStorage,
  MdCloud,
  MdVerified,
} from "react-icons/md";
import "./styles/TechStack.css";

interface SkillItem {
  name: string;
  icon?: string;
}

interface SkillCategory {
  category: string;
  icon: JSX.Element;
  skills: SkillItem[];
}

const marqueeTechs: SkillItem[] = [
  { name: "Java" },
  { name: "JavaScript", icon: "/images/javascript.webp" },
  { name: "Spring Boot" },
  { name: "Node.js" },
  { name: "React", icon: "/images/react.webp" },
  { name: "OAuth 2.0 / OIDC" },
  { name: "MCP" },
  { name: "MySQL", icon: "/images/mysql.webp" },
  { name: "MongoDB", icon: "/images/mongo.webp" },
  { name: "AWS", icon: "/images/aws.jpg" },
  { name: "Docker", icon: "/images/docker.png" },
  { name: "Git", icon: "/images/git.png" },
  { name: "PyTorch", icon: "/images/pytorch.png" },
  { name: "Scikit-learn", icon: "/images/scikit.png" },
  { name: "OpenCV", icon: "/images/opencv.png" },
  { name: "JUnit 5" },
];

const skillCategories: SkillCategory[] = [
  {
    category: "Languages & Backend",
    icon: <MdCode />,
    skills: [
      { name: "Java" },
      { name: "JavaScript", icon: "/images/javascript.webp" },
      { name: "Spring Boot" },
      { name: "Node.js" },
      { name: "REST APIs" },
      { name: "HTTP / HTTPS / TCP/IP / JSON" },
    ],
  },
  {
    category: "Identity & Access (IAM)",
    icon: <MdSecurity />,
    skills: [
      { name: "OAuth 2.0" },
      { name: "OpenID Connect (OIDC)" },
      { name: "IAM" },
      { name: "Authentication" },
      { name: "Authorization" },
    ],
  },
  {
    category: "AI Integration & ML/NLP",
    icon: <MdHub />,
    skills: [
      { name: "Model Context Protocol (MCP)" },
      { name: "MCP Server Integration" },
      { name: "Hugging Face Transformers" },
      { name: "PyTorch", icon: "/images/pytorch.png" },
      { name: "TensorFlow" },
      { name: "Scikit-learn", icon: "/images/scikit.png" },
      { name: "OpenCV", icon: "/images/opencv.png" },
      { name: "NLTK & spaCy" },
    ],
  },
  {
    category: "Frontend & Databases",
    icon: <MdStorage />,
    skills: [
      { name: "React", icon: "/images/react.webp" },
      { name: "MySQL", icon: "/images/mysql.webp" },
      { name: "MongoDB", icon: "/images/mongo.webp" },
    ],
  },
  {
    category: "Cloud & DevOps",
    icon: <MdCloud />,
    skills: [
      { name: "AWS", icon: "/images/aws.jpg" },
      { name: "AWS EC2" },
      { name: "Google Cloud (GCP)" },
      { name: "Git", icon: "/images/git.png" },
      { name: "Jenkins" },
      { name: "GitHub Actions" },
      { name: "Maven" },
      { name: "Docker", icon: "/images/docker.png" },
    ],
  },
  {
    category: "Testing & Quality",
    icon: <MdVerified />,
    skills: [
      { name: "JUnit 5" },
      { name: "Mockito" },
      { name: "REST Assured" },
      { name: "Postman" },
      { name: "API & Integration Testing" },
      { name: "Functional & Regression Testing" },
    ],
  },
];

const TechStack = () => {
  return (
    <div className="techstack-section" id="techstack">
      <div className="techstack-container section-container">
        <div className="techstack-header">
          <h2>
            My <span>Tech Stack</span>
          </h2>
          <p className="techstack-subtitle">
            Backend engineering, identity &amp; access management, automated
            quality engineering, cloud DevOps, and AI/MCP integration.
          </p>
        </div>

        <div className="techstack-marquee-wrap">
          <Marquee speed={38} gradient={false} pauseOnHover>
            {marqueeTechs.map((tech) => (
              <div className="techstack-marquee-item" key={tech.name}>
                {tech.icon && (
                  <span className="techstack-logo-badge">
                    <img src={tech.icon} alt={tech.name} />
                  </span>
                )}
                <span>{tech.name}</span>
              </div>
            ))}
          </Marquee>
        </div>

        <div className="techstack-grid">
          {skillCategories.map((cat) => (
            <div className="techstack-card" key={cat.category}>
              <div>
                <div className="techstack-card-head">
                  <div className="techstack-card-title-group">
                    <span className="techstack-cat-icon">{cat.icon}</span>
                    <h3>{cat.category}</h3>
                  </div>
                  <span className="techstack-count-pill">
                    {cat.skills.length}
                  </span>
                </div>

                <div className="techstack-pills">
                  {cat.skills.map((skill) => (
                    <span className="techstack-pill" key={skill.name}>
                      {skill.icon && (
                        <img
                          className="techstack-pill-icon"
                          src={skill.icon}
                          alt={skill.name}
                        />
                      )}
                      <span>{skill.name}</span>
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

export default TechStack;
