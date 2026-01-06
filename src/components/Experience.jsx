import { useEffect, useRef, useState } from 'react'
import './Experience.css'

// Importing 3D assets (assuming they are placed in assets folder, using placeholder paths for now or the ones generated)
// Ideally, I should move the generated images to src/assets. I will assume I can do that or reference them.
// For now, I will use the generated image paths if possible, or just standard img tags if I can move them.
// Since I cannot "move" files easily without a shell command, I will use the absolute paths for the ephemeral session or just reference them if I can copy them.
// Actually, I can allow the user to see them, but for the code I need them in src/assets.
// I will just use placeholders or the generated ones if I can "copy" them.
// Wait, I can't copy files easily to src/assets without `run_command`.
// I will use `run_command` to copy them next. For now, I will write the component to expect them.

const experiences = [
    {
        id: 1,
        title: 'Full Stack Developer',
        company: 'Micro Data Tech Solutions',
        date: 'Apr 2023 - Present',
        desc: 'Developed and maintained full-stack web applications using MERN stack (MongoDB, Express.js, React.js, Node.js) for dynamic, scalable solutions. Built robust backend services and APIs using PHP (Laravel) and integrated them with modern front-end frameworks like Vue.js and React.',
        accent: 'purple'
    },
    {
        id: 2,
        title: 'Senior Full Stack Developer',
        company: 'Exact Solutions Inc',
        date: 'May 2021 – April 2023',
        desc: 'Designed and developed scalable applications using the MEAN stack (MongoDB, Express.js, Angular, Node.js) with clean and modular architecture. Delivered full-cycle solutions, including database design in MongoDB/PostgreSQL and backend development using Node.js.',
        accent: 'pink'
    },
    {
        id: 3,
        title: 'Web Developer',
        company: 'Ghost Digital & Data',
        date: 'May 2018 – April 2021',
        desc: 'Developed responsive web applications using Angular and PHP (Laravel) with clean UI design powered by Tailwind CSS and Bootstrap, ensuring mobile-first compatibility. Designed and managed MongoDB, MySQL, and PostgreSQL databases.',
        accent: 'blue'
    },
    {
        id: 4,
        title: 'Full Stack Web Developer',
        company: 'Trigonsoft',
        date: 'Feb 2017 – June 2018',
        desc: 'Developed dynamic full-stack web applications using the MERN stack with additional modules in PHP and Laravel for enhanced backend control. Integrated RESTful APIs with MySQL and MongoDB, deploying cloud-based solutions on AWS.',
        accent: 'indigo'
    }
]

import gradientBg from '../assets/Gradient.png'

// ... existing imports ...

const Experience = () => {
    const [expandedCards, setExpandedCards] = useState({})

    const toggleCardExpansion = (cardId) => {
        setExpandedCards(prev => ({
            ...prev,
            [cardId]: !prev[cardId]
        }))
    }

    const getTruncatedDescription = (desc) => {
        const words = desc.split(' ')
        if (words.length <= 15) return desc
        return words.slice(0, 15).join(' ') + '...'
    }

    return (
        <section id="experience" className="experience-section">
            <div className="gradient-bg-wrapper">
                <img src={gradientBg} alt="Gradient Background" className="gradient-bg-img" />
            </div>
            <div className="container relative-z">
                <h2 className="section-title">Work Experience</h2>

                <div className="experience-grid">
                    {experiences.map((exp) => (
                        <div key={exp.id} className="experience-card">
                            <div className="exp-content">
                                <div className="exp-header">
                                    <h3 className="exp-title">{exp.title}</h3>
                                    <span className="exp-company">{exp.company}</span>
                                    <span className="exp-date">{exp.date}</span>
                                </div>
                                <p className="exp-desc">
                                    {expandedCards[exp.id] ? exp.desc : getTruncatedDescription(exp.desc)}
                                </p>
                                <button
                                    className="btn btn-outline learn-more-btn"
                                    onClick={() => toggleCardExpansion(exp.id)}
                                >
                                    {expandedCards[exp.id] ? 'SHOW LESS' : 'LEARN MORE'}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Experience
