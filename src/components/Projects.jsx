import { useRef, useEffect } from 'react'
import './Projects.css'

import { Link } from 'react-router-dom'

const Projects = ({ isFullPage = false }) => {
  const projectsRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up')
          }
        })
      },
      { threshold: 0.1 }
    )

    if (projectsRef.current) {
      observer.observe(projectsRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const projects = [
    {
      id: 1,
      title: "Exactflow",
      description: "Developed four intelligent chatbots using Python, Django, React, and Node.js to automate HR, customer, sales, and support conversations with real-time, context-aware responses.",
      tech: ["Python", "Django", "React.js", "Node.js"],
      github: "https://github.com/Ahtisham420",
      live: "https://www.exactflow.pl/en",
      image: "https://ahtishamqayyum.site/assets/images/1project.png"
    },
    {
      id: 2,
      title: "Signin - QEF",
      description: "Built with Python, LangChain, and FastAPI, this project leverages Generative AI to deliver context-driven, real-time chatbot automation across multiple domains.",
      tech: ["Python", "Generative AI", "LangChain", "OpenAI API"],
      github: "https://github.com/Ahtisham420",
      live: "https://qef-fe.vercel.app/",
      image: "https://ahtishamqayyum.site/assets/images/2%20project.png"
    },
    {
      id: 3,
      title: "LEGAL MOMO",
      description: "Developed a modern web platform for lawyers using FastAPI, Python, Next.js, and TypeScript, enabling efficient legal document processing and intelligent case insights through automation.",
      tech: ["Fast API", "Python", "Nextjs", "Typescript"],
      github: "https://github.com/Ahtisham420",
      live: "https://example.com/exactflow",
      image: "https://ahtishamqayyum.site/assets/images/33-portfolio.jpg"
    },
    {
      id: 4,
      title: "Jan japan",
      description: "Developed dynamic, secure, and scalable web applications using PHP, Laravel, Vue.js, and Node.js, ensuring seamless front-end interactivity and efficient back-end performance.",
      tech: ["PHP", "Laravel", "Vue", "Node"],
      github: "https://github.com/Ahtisham420",
      live: "https://janjapan.com/",
      image: "https://ahtishamqayyum.site/assets/images/4%20project.png"
    },
    {
      id: 5,
      title: "Jantrading",
      description: "Built with Laravel, React, Vue.js, Node.js, and PHP to deliver fast, secure, and dynamic user experiences with real-time functionality and seamless integration.",
      tech: ["Laravel", "React", "Vue", "Node.js", "PHP"],
      github: "https://github.com/Ahtisham420",
      live: "http://jantradingco.jp/",
      image: "https://ahtishamqayyum.site/assets/images/5%20project.png"
    },
    {
      id: 6,
      title: "Samsungnac",
      description: "Developed four intelligent chatbots using Python, Django, React, and Node.js to automate HR, customer, sales, and support conversations with real-time, context-aware responses.",
      tech: ["Python", "Django", "React.js", "Node.js"],
      github: "https://github.com/Ahtisham420",
      live: "https://example.com/exactflow",
      image: "https://ahtishamqayyum.site/assets/images/6%20project.png"
    },
    {
      id: 7,
      title: "Nowfluence",
      description: "Developed a campaign management dashboard using React, TypeScript, and Tailwind CSS for the frontend, with Node.js/Express backend handling real-time data processing.",
      tech: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Express.js"],
      github: "https://github.com/Ahtisham420",
      live: "https://app.nowfluence.co/",
      image: "https://ahtishamqayyum.site/assets/images/7%20project.png"
    },
    {
      id: 8,
      title: "Getcontractorplus",
      description: "Frontend built with React, TypeScript, and Tailwind CSS using Next.js framework. Backend powered by Node.js with Express.js, exposing REST APIs for client-server communication.",
      tech: ["React", "TypeScript", "Tailwind CSS", "Next.js"],
      github: "https://github.com/Ahtisham420",
      live: "https://app.dev.getcontractorplus.com/auth/login",
      image: "https://ahtishamqayyum.site/assets/images/8%20project.png"
    },
    {
      id: 9,
      title: "janslawfirm",
      description: "Frontend built with HTML5, CSS3, and JavaScript. Backend powered by PHP with WordPress CMS for content management and dynamic functionality.",
      tech: ["HTML5", "CSS3", "JavaScript", "PHP", "WordPress"],
      github: "https://github.com/Ahtisham420",
      live: "https://janslawfirm.co.uk/",
      image: "https://ahtishamqayyum.site/assets/images/9%20project.png"
    },
    {
      id: 10,
      title: "Zoho",
      description: "Frontend built with HTML5, CSS3, JavaScript, and React for dynamic user interfaces. Backend powered by Java and Node.js with cloud infrastructure on AWS/Azure for scalability.",
      tech: ["HTML5", "CSS3", "JavaScript", "React", "Java", "Node.js", "Cloud"],
      github: "https://github.com/Ahtisham420",
      live: "https://www.zoho.com/",
      image: "https://ahtishamqayyum.site/assets/images/10%20project.png"
    },
    {
      id: 11,
      title: "Onlinelegaladvise",
      description: "Frontend built with HTML5, CSS3, JavaScript, and jQuery for interactive web pages. Backend powered by PHP with MySQL database for data management and server-side processing.",
      tech: ["HTML5", "CSS3", "JavaScript", "jQuery", "PHP", "MySQL"],
      github: "https://github.com/Ahtisham420",
      live: "https://onlinelegaladvise.com/",
      image: "https://ahtishamqayyum.site/assets/images/12%20project.png"
    },
    {
      id: 12,
      title: "Servrhotels",
      description: "Frontend built with HTML5, CSS3, JavaScript, and React for dynamic user interfaces. Backend powered by Node.js with Express.js framework for server-side processing and API management.",
      tech: ["HTML5", "CSS3", "JavaScript", "React", "Node.js", "Express.js"],
      github: "https://github.com/Ahtisham420",
      live: "https://www.servrhotels.com/",
      image: "https://ahtishamqayyum.site/assets/images/11%20project.png"
    },
    {
      id: 13,
      title: "Grand Royale Group",
      description: "Grand Royale Group provides B2B hospitality training via immersive WordPress simulations covering hotel management, events, and service excellence.",
      tech: ["WordPress", "Elementor PRO", "Contact Form 7", "AI Chatbot"],
      github: "https://github.com/Ahtisham420",
      live: "https://grandroyalegroup.com.au/",
      image: "https://ahtishamqayyum.site/assets/images/grandroyale.jpg"
    },
    {
      id: 14,
      title: "Ormith",
      description: "A WordPress e-commerce site Ormith specializing in high-quality adhesive and sticky pad products for home and industrial use.",
      tech: ["WordPress", "Elementor", "WooCommerce", "WP Mail SMTP"],
      github: "https://github.com/Ahtisham420",
      live: "https://ormith.com/",
      image: "https://ahtishamqayyum.site/assets/images/ormith.jpg"
    },
    {
      id: 15,
      title: "Shawarma Store",
      description: "Shawarma Store is a mobile app built with React Native, Node.js, Firebase, and SQL, enabling seamless ordering, real-time updates, and secure data management.",
      tech: ["Mobile-app", "React-Native", "Node.js", "FireBase", "MySQL"],
      github: "https://github.com/Ahtisham420",
      live: "https://ormith.com/",
      image: "https://ahtishamqayyum.site/assets/images/shawarma-store.jpg"
    },
    {
      id: 16,
      title: "Mr Singh's",
      description: "Built with React, Laravel, and MySQL, this full-stack app delivers a smooth, dynamic web interface, secure backend, and robust relational data management.",
      tech: ["React", "MySQL", "Laravel"],
      github: "https://github.com/Ahtisham420",
      live: "https://mrsinghspizza.co.uk/food",
      image: "https://ahtishamqayyum.site/assets/images/MR%20SINGH'S.jpg"
    },
    {
      id: 17,
      title: "Behance.net",
      description: "Built with Vue.js, Laravel, and MySQL, this modern web app delivers a reactive UI, secure server-side API, and efficient relational data storage.",
      tech: ["Vue.js", "MySQL", "Laravel"],
      github: "https://github.com/Ahtisham420",
      live: "https://www.behance.net/",
      image: "https://ahtishamqayyum.site/assets/images/Behance.net.png"
    },
    {
      id: 18,
      title: "ZYAPPY Mobile-app",
      description: "ZYAPPY is a mobile app built with React Native, Nest.js, Firebase, and PostgreSQL, enabling seamless ordering, real-time updates, and secure data management.",
      tech: ["Mobile-app", "React-Native", "Nest.js", "FireBase", "PostgreSQL"],
      github: "https://github.com/Ahtisham420",
      live: "https://posstagging.zyappy.com/login",
      image: "https://ahtishamqayyum.site/assets/images/ZYPPY-2.jpg"
    }
  ]

  // If not full page, only show 3 projects
  const displayedProjects = isFullPage ? projects : projects.slice(0, 3)

  return (
    <section id="projects" className="projects" ref={projectsRef}>
      <div className="container">
        <h2 className="section-title">
          <span className="title-number">04.</span>
          {isFullPage ? 'All Projects' : 'Featured Projects'}
        </h2>

        <div className="projects-list">
          {displayedProjects.map((project, index) => (
            <div key={project.id} className="project-item">
              <div className="project-content">
                <p className="featured-label">Featured Project</p>
                <h3 className="project-title">{project.title}</h3>

                <div className="project-description-box">
                  <p>{project.description}</p>
                </div>

                <ul className="project-tech-list">
                  {project.tech.map((tech, i) => (
                    <li key={i}>{tech}.</li>
                  ))}
                </ul>

                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub Link">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                  </a>
                  <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label="Live Demo">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                  </a>
                </div>
              </div>

              <div className="project-image-wrapper">
                <a href={project.live} target="_blank" rel="noopener noreferrer">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-img"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="img-overlay"></div>
                  {(project.title === 'LEGAL MOMO' || project.title === 'Samsungnac' || project.title === 'Shawarma Store') && (
                    <div className="coming-soon-overlay">
                      <span className="coming-soon-text">Coming Soon</span>
                    </div>
                  )}
                </a>
              </div>
            </div>
          ))}
        </div>

        {!isFullPage && (
          <div className="see-more-container">
            <Link to="/all-projects" className="btn btn-outline see-more-btn">
              See More
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}

export default Projects
