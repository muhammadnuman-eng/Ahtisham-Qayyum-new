import { useRef, useEffect } from 'react'
import logo from '../assets/logo.png'
import ellipse from '../assets/Ellipse 6.png'
import './Skills.css'

const Skills = () => {
  const skillsRef = useRef(null)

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

    if (skillsRef.current) {
      observer.observe(skillsRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const skills = [
    { name: 'Figma', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
    { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
    { name: 'C++', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg' },
    { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
    { name: 'Redux', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg' },
    { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
    { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
    { name: 'Adobe XD', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/xd/xd-line.svg' },
    { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
    { name: 'Gatsby', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gatsby/gatsby-original.svg' },
    { name: 'Adobe Illustrator', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-line.svg' },
    { name: 'Express', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
    { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
  ]

  return (
    <section id="skills" className="skills" ref={skillsRef}>
      <div className="container skills-container">
        <h2 className="skills-heading">
          I'm currently looking to join a <span className="highlight-text">cross-functional</span> team
        </h2>
        <p className="skills-subheading">
          that values improving people's lives through accessible design
        </p>

        <div className="skills-grid-wrapper">
                <div className="skills-icons-grid stagger-children">
            {skills.slice(0, 7).map((skill, index) => (
              <div key={index} className="skill-circle">
                <img 
                  src={skill.icon} 
                  alt={skill.name} 
                  title={skill.name}
                  className={skill.name === 'Adobe XD' || skill.name === 'Adobe Illustrator' || skill.name === 'Express' ? 'white-icon' : ''}
                />
              </div>
            ))}
          </div>
          <div className="skills-icons-grid second-row">
            {skills.slice(7).map((skill, index) => (
              <div key={index} className="skill-circle">
                <img 
                  src={skill.icon} 
                  alt={skill.name} 
                  title={skill.name}
                  className={skill.name === 'Adobe XD' || skill.name === 'Adobe Illustrator' || skill.name === 'Express' ? 'white-icon' : ''}
                />
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Orbit Animation Section */}
      <div className="orbit-system">
        <div className="orbit-center">
          <div className="center-image-wrapper">
            <img src={ellipse} alt="" className="center-ellipse-spin" />
          </div>
          <div className="center-circle">
            <img src={logo} alt="Central Logo" className="central-logo-static" />
          </div>
        </div>

        {/* Orbit Rings - All 13 icons revolving */}
        {/* Ring 1 (Inner) - 4 icons */}
        <div className="orbit-ring ring-1">
          <div className="orbit-icon icon-1-1"><img src={skills[0].icon} alt={skills[0].name} title={skills[0].name} /></div>
          <div className="orbit-icon icon-1-2"><img src={skills[1].icon} alt={skills[1].name} title={skills[1].name} /></div>
          <div className="orbit-icon icon-1-3"><img src={skills[2].icon} alt={skills[2].name} title={skills[2].name} /></div>
          <div className="orbit-icon icon-1-4"><img src={skills[3].icon} alt={skills[3].name} title={skills[3].name} /></div>
        </div>
        
        {/* Ring 2 (Middle) - 4 icons */}
        <div className="orbit-ring ring-2">
          <div className="orbit-icon icon-2-1"><img src={skills[4].icon} alt={skills[4].name} title={skills[4].name} /></div>
          <div className="orbit-icon icon-2-2"><img src={skills[5].icon} alt={skills[5].name} title={skills[5].name} /></div>
          <div className="orbit-icon icon-2-3"><img src={skills[6].icon} alt={skills[6].name} title={skills[6].name} /></div>
          <div className="orbit-icon icon-2-4"><img src={skills[7].icon} alt={skills[7].name} title={skills[7].name} className={skills[7].name === 'Adobe XD' || skills[7].name === 'Adobe Illustrator' ? 'white-icon' : ''} /></div>
        </div>
        
        {/* Ring 3 (Outer) - 5 icons */}
        <div className="orbit-ring ring-3">
          <div className="orbit-icon icon-3-1"><img src={skills[8].icon} alt={skills[8].name} title={skills[8].name} /></div>
          <div className="orbit-icon icon-3-2"><img src={skills[9].icon} alt={skills[9].name} title={skills[9].name} /></div>
          <div className="orbit-icon icon-3-3"><img src={skills[10].icon} alt={skills[10].name} title={skills[10].name} className={skills[10].name === 'Adobe XD' || skills[10].name === 'Adobe Illustrator' ? 'white-icon' : ''} /></div>
          <div className="orbit-icon icon-3-4"><img src={skills[11].icon} alt={skills[11].name} title={skills[11].name} className={skills[11].name === 'Adobe XD' || skills[11].name === 'Adobe Illustrator' || skills[11].name === 'Express' ? 'white-icon' : ''} /></div>
          <div className="orbit-icon icon-3-5"><img src={skills[12].icon} alt={skills[12].name} title={skills[12].name} /></div>
        </div>
      </div>
    </section>
  )
}

export default Skills
