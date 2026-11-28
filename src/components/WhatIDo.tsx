import { useEffect, useRef } from "react";
import "./styles/WhatIDo.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const WhatIDo = () => {
  const containerRef = useRef<(HTMLDivElement | null)[]>([]);
  const setRef = (el: HTMLDivElement | null, index: number) => {
    containerRef.current[index] = el;
  };
  useEffect(() => {
    const containers = containerRef.current.filter(
      (container): container is HTMLDivElement => container !== null
    );
    const listeners: Array<{ el: HTMLDivElement; fn: () => void }> = [];

    if (ScrollTrigger.isTouch) {
      containers.forEach((container) => {
        container.classList.remove("what-noTouch");
        const fn = () => handleClick(container);
        container.addEventListener("click", fn);
        listeners.push({ el: container, fn });
      });
    }

    return () => {
      listeners.forEach(({ el, fn }) => {
        el.removeEventListener("click", fn);
      });
    };
  }, []);
  return (
    <div className="whatIDO">
      <div className="what-box">
        <h2 className="title">
          W<span className="hat-h2">HAT</span>
          <div>
            I<span className="do-h2"> DO</span>
          </div>
        </h2>
      </div>
      <div className="what-box">
        <div className="what-box-in">
          <div className="what-border2">
            <svg width="100%">
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
              <line
                x1="100%"
                y1="0"
                x2="100%"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
            </svg>
          </div>
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 0)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="0"
                  x2="100%"
                  y2="0"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>

            <div className="what-content-in">
              <h3>BACKEND &amp; IAM SYSTEMS</h3>
              <h4>Spring Boot, Identity &amp; Quality</h4>
              <p>
                Building scalable backend services and REST APIs with Java,
                JavaScript, Spring Boot, and Node.js. Experienced in OAuth 2.0,
                OIDC, IAM workflows, automated testing, and CI/CD pipelines.
              </p>
              <h5>Skillset &amp; tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">Java</div>
                <div className="what-tags">JavaScript</div>
                <div className="what-tags">Spring Boot</div>
                <div className="what-tags">Node.js</div>
                <div className="what-tags">OAuth 2.0 / OIDC</div>
                <div className="what-tags">IAM</div>
                <div className="what-tags">REST APIs</div>
                <div className="what-tags">JUnit 5 / Mockito</div>
                <div className="what-tags">Jenkins</div>
                <div className="what-tags">GitHub Actions</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 1)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>
            <div className="what-content-in">
              <h3>AI, MCP &amp; APPLIED ML</h3>
              <h4>Tool Integration &amp; NLP Pipelines</h4>
              <p>
                Integrating AI applications with external tools via Model
                Context Protocol (MCP) and building end-to-end NLP and ML
                workflows using Hugging Face Transformers, PyTorch, and AWS EC2.
              </p>
              <h5>Skillset &amp; tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">MCP</div>
                <div className="what-tags">Hugging Face</div>
                <div className="what-tags">Transformers</div>
                <div className="what-tags">PyTorch</div>
                <div className="what-tags">TensorFlow</div>
                <div className="what-tags">Scikit-learn</div>
                <div className="what-tags">OpenCV</div>
                <div className="what-tags">NLTK / spaCy</div>
                <div className="what-tags">AWS EC2</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;

function handleClick(container: HTMLDivElement) {
  container.classList.toggle("what-content-active");
  container.classList.remove("what-sibling");
  if (container.parentElement) {
    const siblings = Array.from(container.parentElement.children);

    siblings.forEach((sibling) => {
      if (sibling !== container) {
        sibling.classList.remove("what-content-active");
        sibling.classList.toggle("what-sibling");
      }
    });
  }
}
