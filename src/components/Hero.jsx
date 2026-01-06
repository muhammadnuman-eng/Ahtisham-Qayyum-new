import { useRef } from 'react'
import './Hero.css'
import meImage from '../assets/Me.png'
import arrowImage from '../assets/Arrow.png'

const Hero = () => {
  return (
    <section id="home" className="hero">

      {/* Main Flex Container: Avatar + Top Text */}
      <div className="hero-container">

        {/* Left Col: Avatar ONLY */}
        <div className="hero-visual">
          <div className="avatar-wrapper">
            <div className="glow-effect"></div>
            <img
              src={meImage}
              alt="Ahtesham"
              className="hero-img"
              loading="eager"
              decoding="async"
              style={{ contentVisibility: 'auto' }}
            />
          </div>
        </div>

        {/* Right Col: Judges Text & Arrow */}
        <div className="hero-content-col">

          {/* Container 1: Judges a Book... + Hello Note */}
          <div className="content-block-judges">

            {/* Hello Note - Above "A Designer Who" */}
            <div className="hello-note-right">
              <img src={arrowImage} alt="Arrow" className="arrow-stickiture" />
              <div className="note-text-right">
                Hello! I Am <span className="highlight-purple">Ahtisham Qayyum</span>
              </div>
            </div>

            <p className="role-label-top">A Senior Full Stack Developer &  Team Leader who</p>
            <h1 className="hero-headline">
              Judges a book <br />
              by its <span className="circle-highlight">cover<span className="white-dots">...</span></span>
            </h1>
            <p className="hero-subline">
              Because if the cover does not impress you what else can?
            </p>
          </div>

        </div>

      </div>

      {/* Engineer Block - Moved OUTSIDE the hero-container as requested */}
      <div className="content-block-engineer-container">
        <div className="content-block-engineer">
          <div className="engineer-header">
            <h2 className="profession-title">I'm a Senior Full Stack Developer.</h2>
          </div>

          <p className="current-role">
            Currently, I'm a Senior Full Stack Developer at <span className="fb-blue">Micro Data Tech Solutions</span>,
          </p>

          <p className="bio-desc">
            A self-taught UI/UX designer, functioning in the industry for 3+ years now. I make meaningful and delightful digital products that create an equilibrium between user needs and business goals.
          </p>
        </div>
      </div>

    </section>
  )
}

export default Hero
