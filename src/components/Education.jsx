import { useState } from 'react'
import './Education.css'
import gradientBg from '../assets/Gradient.png'

const educations = [
    {
        id: 1,
        degree: 'INTERMEDIATE IN (ICS)',
        institution: 'M-A-O Collage',
        date: '2015 - 2017',
        desc: 'Focused study of computer science basics including programming, logic building, and web fundamentals. Completed several academic projects and gained strong analytical and problem-solving skills that built a solid foundation for higher studies in computer science.',
        accent: 'purple'
    },
    {
        id: 2,
        degree: 'BACHELORs DEGREE IN COMPUTER SCIENCE',
        institution: 'Virtual - University ',
        date: '2017 - 2021',
        desc: 'Comprehensive study of computer science fundamentals including algorithms, data structures, software engineering, and web development. Graduated with honors and completed multiple projects demonstrating practical application of theoretical concepts.',
        accent: 'pink'
    }
]

const Education = () => {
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
        <section id="education" className="education-section">
            <div className="gradient-bg-wrapper">
                <img src={gradientBg} alt="Gradient Background" className="gradient-bg-img" />
            </div>
            <div className="container relative-z">
                <h2 className="section-title">Education</h2>

                <div className="education-grid">
                    {educations.map((edu) => (
                        <div key={edu.id} className="education-card">
                            <div className="edu-content">
                                <div className="edu-header">
                                    <h3 className="edu-degree">{edu.degree}</h3>
                                    <span className="edu-institution">{edu.institution}</span>
                                    <span className="edu-date">{edu.date}</span>
                                </div>
                                <p className="edu-desc">
                                    {expandedCards[edu.id] ? edu.desc : getTruncatedDescription(edu.desc)}
                                </p>
                                <button
                                    className="btn btn-outline learn-more-btn"
                                    onClick={() => toggleCardExpansion(edu.id)}
                                >
                                    {expandedCards[edu.id] ? 'SHOW LESS' : 'LEARN MORE'}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Education

