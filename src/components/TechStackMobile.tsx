import "./styles/TechStackMobile.css";

const skillCategories = [
  {
    category: "Languages & Core",
    skills: ["Python", "Java", "JavaScript", "SQL", "OOP", "DSA"],
  },
  {
    category: "Backend & Systems",
    skills: ["FastAPI", "REST APIs", "API Architecture", "Debugging"],
  },
  {
    category: "Frontend Development",
    skills: ["React", "JavaScript", "Responsive Design", "GSAP"],
  },
  {
    category: "Databases & Storage",
    skills: ["MySQL", "MongoDB", "Supabase", "Data Modeling"],
  },
  {
    category: "Cloud & DevOps",
    skills: ["AWS", "AWS EC2", "GCP", "Git", "GitLab", "Docker"],
  },
  {
    category: "AI, ML & NLP",
    skills: [
      "Hugging Face",
      "Transformers",
      "PyTorch",
      "Scikit-learn",
      "TensorFlow",
      "OpenCV",
      "spaCy",
      "NLTK",
    ],
  },
];

const TechStackMobile = () => {
  return (
    <div className="techstack-mobile-section" id="techstack">
      <div className="section-container">
        <h2>
          My <span>Tech Stack</span>
        </h2>
        <div className="techstack-mobile-grid">
          {skillCategories.map((cat, idx) => (
            <div className="techstack-mobile-card" key={idx}>
              <h3>{cat.category}</h3>
              <div className="techstack-mobile-pills">
                {cat.skills.map((skill, sIdx) => (
                  <span className="techstack-mobile-pill" key={sIdx}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TechStackMobile;
