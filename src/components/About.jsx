import { useRef, useEffect } from 'react'
import './About.css'

const About = () => {
  const aboutRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('slide-in-up')
          }
        })
      },
      { threshold: 0.1 }
    )

    if (aboutRef.current) {
      observer.observe(aboutRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="about" ref={aboutRef}>
      <div className="container">
        <h2 className="section-title">
          <span className="title-number">03.</span>
          About Me
        </h2>

        <div className="about-content">
          <div className="about-text">
            <p>
              A Senior Full Stack Developer with over 8 years of experience in building scalable, user-focused web and cloud solutions. Proficient in Nuxt.js, React.js, Angular, Vue.js, Node.js, Nest.js, Laravel, and PHP. Skilled in front-end development using JavaScript, TypeScript, Tailwind CSS, Bootstrap, and modern UI/UX principles. Experienced in the MERN stack, RESTful and GraphQL APIs, and databases like MongoDB, PostgreSQL, MySQL, and SQL Server.
            </p>
            <p>
              Strong in Python, leveraging Django, Flask, and automation scripting. Skilled in AI/ML using TensorFlow, scikit-learn, and Pandas, with a growing focus on Large Language Models (LLMs) via OpenAI API and LangChain. Adept at deploying applications on AWS, Azure, GCP, and Firebase, and managing Docker, CI/CD pipelines, and Git-based workflows.
            </p>
            <p>
              Passionate about developing secure, maintainable, and high-quality software while staying updated with emerging technologies. Excellent communicator and collaborator, delivering innovative and future-ready solutions.
            </p>
          </div>

          <div className="about-action">
            <a
              href="https://drive.google.com/uc?export=download&id=1eow-1VT54hBnDoetrWYajDBeLxbYzn8E"
              className="btn btn-primary resume-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ marginRight: '10px' }}
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
              Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
