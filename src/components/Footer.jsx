import './Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <p>
            Designed & Built by <span className="footer-name">Ahtesham</span>
          </p>
          <p className="footer-year">© {currentYear} All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

