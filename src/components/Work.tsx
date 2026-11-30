import ShowcaseSection, { ShowcaseItem } from "./ShowcaseSection";

const projects: ShowcaseItem[] = [
  {
    title: "Learning Hub",
    subtitle: "Full-Stack Web Application",
    footerLabel: "Technologies & Architecture",
    tags: [
      "React",
      "MongoDB",
      "REST APIs",
      "Dynamic Filtering",
      "Automated Email Workflow",
    ],
    description:
      "A full-stack educational web application for discovering and applying to programs. Features multi-criteria dynamic filtering (category, duration, start date), an automated application submission workflow with confirmation emails, and a comprehensive counselor review workflow for application decisions.",
    image: "/images/learning-hub.png",
    link: "https://github.com/nithinrontala/AI-HUB",
  },
  {
    title: "AI Humanizer",
    subtitle: "NLP-Based Text Transformation",
    footerLabel: "Technologies & Architecture",
    tags: [
      "Hugging Face Transformers",
      "NLP",
      "AWS EC2",
      "Text Transformation",
      "Cloud Deployment",
    ],
    description:
      "An AI-based NLP solution engineered to transform generated text into more natural and human-like language. Implements text transformation and inference workflows using Hugging Face Transformers and is deployed on AWS EC2 for cloud-based execution.",
    image: "/images/ai-humanizer.png",
    link: "https://github.com/nithinrontala/humaniser",
  },
  {
    title: "Video Analytics",
    subtitle: "AI/ML & Computer Vision",
    footerLabel: "Technologies & Architecture",
    tags: ["Python", "OpenCV", "Face Detection", "Audio Transcription"],
    description:
      "An automated video analytics pipeline combining computer vision and speech processing for real-time face detection, frame-level visual analysis, and audio transcription.",
    image: "/images/1.png",
  },
  {
    title: "Age And Gender Prediction",
    subtitle: "Computer Vision & Deep Learning",
    footerLabel: "Technologies & Architecture",
    tags: ["Python", "Deep Learning", "Facial Recognition", "Computer Vision"],
    description:
      "A deep learning computer vision model for facial attribute analysis that detects faces and predicts age groups and gender from images and video streams.",
    image: "/images/age-gender.png",
    link: "https://github.com/nithinrontala/age_and_gender-prediction",
  },
];

const Work = () => {
  return (
    <ShowcaseSection
      id="work"
      heading={
        <>
          Featured <span>Projects</span>
        </>
      }
      items={projects}
      scrollable
      itemNoun="projects"
    />
  );
};

export default Work;
