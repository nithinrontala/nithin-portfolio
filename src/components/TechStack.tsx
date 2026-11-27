import Marquee from "react-fast-marquee";
import {
  MdCode,
  MdDns,
  MdWeb,
  MdStorage,
  MdCloud,
  MdPsychology,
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
  { name: "Python", icon: "/images/python.jpg" },
  { name: "FastAPI", icon: "/images/fastapi.png" },
  { name: "React", icon: "/images/react.webp" },
  { name: "JavaScript", icon: "/images/javascript.webp" },
  { name: "TypeScript", icon: "/images/typescript.webp" },
  { name: "PyTorch", icon: "/images/pytorch.png" },
  { name: "Scikit-learn", icon: "/images/scikit.png" },
  { name: "OpenCV", icon: "/images/opencv.png" },
  { name: "Pandas", icon: "/images/pandas.png" },
  { name: "NumPy", icon: "/images/numpy.png" },
  { name: "MongoDB", icon: "/images/mongo.webp" },
  { name: "MySQL", icon: "/images/mysql.webp" },
  { name: "AWS", icon: "/images/aws.jpg" },
  { name: "Docker", icon: "/images/docker.png" },
  { name: "Git", icon: "/images/git.png" },
  { name: "SQL", icon: "/images/sql.png" },
];

const skillCategories: SkillCategory[] = [
  {
    category: "Languages & Core",
    icon: <MdCode />,
    skills: [
      { name: "Python", icon: "/images/python.jpg" },
      { name: "Java" },
      { name: "JavaScript", icon: "/images/javascript.webp" },
      { name: "SQL", icon: "/images/sql.png" },
      { name: "OOP" },
      { name: "Data Structures & Algorithms" },
    ],
  },
  {
    category: "Backend & Systems",
    icon: <MdDns />,
    skills: [
      { name: "FastAPI", icon: "/images/fastapi.png" },
      { name: "REST APIs" },
      { name: "Microservices & Architecture" },
      { name: "Debugging & Troubleshooting" },
    ],
  },
  {
    category: "Frontend Development",
    icon: <MdWeb />,
    skills: [
      { name: "React", icon: "/images/react.webp" },
      { name: "JavaScript", icon: "/images/javascript.webp" },
      { name: "TypeScript", icon: "/images/typescript.webp" },
      { name: "Responsive UI" },
    ],
  },
  {
    category: "Databases & Storage",
    icon: <MdStorage />,
    skills: [
      { name: "MySQL", icon: "/images/mysql.webp" },
      { name: "MongoDB", icon: "/images/mongo.webp" },
      { name: "Supabase" },
      { name: "Relational & NoSQL" },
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
      { name: "GitLab" },
      { name: "Docker", icon: "/images/docker.png" },
    ],
  },
  {
    category: "AI, ML & NLP",
    icon: <MdPsychology />,
    skills: [
      { name: "Hugging Face Transformers" },
      { name: "PyTorch", icon: "/images/pytorch.png" },
      { name: "TensorFlow" },
      { name: "Scikit-learn", icon: "/images/scikit.png" },
      { name: "OpenCV", icon: "/images/opencv.png" },
      { name: "Pandas", icon: "/images/pandas.png" },
      { name: "NumPy", icon: "/images/numpy.png" },
      { name: "spaCy & NLTK" },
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
            Core languages, backend frameworks, cloud infrastructure, and
            applied AI/NLP tools I build production systems with.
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
