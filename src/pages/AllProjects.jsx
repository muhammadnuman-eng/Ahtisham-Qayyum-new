import React from 'react'
import Projects from '../components/Projects'
import './AllProjects.css'
import { Link } from 'react-router-dom'

const AllProjects = () => {
    return (
        <div className="all-projects-page">
            <div className="all-projects-header">
                <Link to="/" className="back-home">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                    Back to Home
                </Link>
            </div>

            <Projects isFullPage={true} />
        </div>
    )
}

export default AllProjects
