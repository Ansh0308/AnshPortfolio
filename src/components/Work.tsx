import { useState, useCallback } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward } from "react-icons/md";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Engineer's Day — ICT Event Portal",
    category: "Full-Stack Web Platform",
    tools: "React 18, TypeScript, Vite, Supabase, Framer Motion, SheetJS",
    image: "/images/engineers-day.png",
    github: "https://github.com/Ansh0308/engiday-connect",
    link: "https://github.com/Ansh0308/engiday-connect",
  },
  {
    title: "MediCare — Medical Assistance System",
    category: "Healthcare Web App",
    tools: "HTML, CSS, JavaScript, Python, MySQL, TomTom API",
    image: "/images/medicare.png",
    github: "https://github.com/Shivambhatt2305/Medicare",
    link: "https://shivambhatt2305.github.io/Medicare/",
  },
  {
    title: "Sorting Algorithms Visualizer",
    category: "DSA Educational Tool",
    tools: "JavaScript (ES6+), HTML5, CSS3, Web Animations API, Web Audio API",
    image: "/images/algo-visualizer.png",
    github: "https://github.com/Ansh0308/Sorting-Algorithms-Visualizer",
    link: "https://ansh0308.github.io/Sorting-Algorithms-Visualizer/",
  },
  {
    title: "BlendBazaar — E-Commerce Platform",
    category: "E-Commerce Hackathon Project",
    tools: "React, Tailwind CSS, Node.js, Express.js, MySQL, OpenAI, Stripe",
    image: "/images/blendbazaar.png",
    github: "https://github.com/Shivambhatt2305/-E-commerce-Website",
    link: "https://shivambhatt2305.github.io/-E-commerce-Website/",
  },
  {
    title: "PackPal — Group Logistics Organizer",
    category: "Hackathon — Top 15 Finalist (DAIICT Tic-Tech-Toe 2025)",
    tools: "React, Tailwind CSS, Node.js, Express.js, MongoDB, TomTom API",
    image: "/images/engineers-day.png",
    github: "https://github.com/Ansh0308",
    link: "https://github.com/Ansh0308",
  },
];

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const goToPrev = useCallback(() => {
    const newIndex =
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        <div className="carousel-wrapper">
          {/* Navigation Arrows */}
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={goToPrev}
            aria-label="Previous project"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={goToNext}
            aria-label="Next project"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          {/* Slides */}
          <div className="carousel-track-container">
            <div
              className="carousel-track"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {projects.map((project, index) => (
                <div className="carousel-slide" key={index}>
                  <div className="carousel-content">
                    <div className="carousel-info">
                      <div className="carousel-number">
                        <h3>0{index + 1}</h3>
                      </div>
                      <div className="carousel-details">
                        <h4>{project.title}</h4>
                        <p className="carousel-category">
                          {project.category}
                        </p>
                        <div className="carousel-tools">
                          <span className="tools-label">Tools & Features</span>
                          <p>{project.tools}</p>
                        </div>
                        <div className="carousel-links">
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="carousel-link-btn"
                            data-cursor="disable"
                          >
                            <FaGithub /> GitHub
                          </a>
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="carousel-link-btn carousel-link-live"
                            data-cursor="disable"
                          >
                            <FaExternalLinkAlt /> Live
                          </a>
                        </div>
                      </div>
                    </div>
                    <div className="carousel-image-wrapper">
                      <WorkImage image={project.image} alt={project.title} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dot Indicators */}
          <div className="carousel-dots">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${index === currentIndex ? "carousel-dot-active" : ""
                  }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to project ${index + 1}`}
                data-cursor="disable"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
