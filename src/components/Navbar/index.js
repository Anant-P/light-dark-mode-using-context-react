// Write your code here
import {Link} from 'react-router-dom'

import ThemeContext from '../../context/ThemeContext'

import './index.css'

const Navbar = () => (
  <ThemeContext.Consumer>
    {value => {
      const {isDarkTheme, toggleTheme} = value

      const applyTheme = isDarkTheme ? 'dark-nav' : 'light-nav'
      const navLogoImgUrl = isDarkTheme
        ? 'https://assets.ccbp.in/frontend/react-js/website-logo-dark-theme-img.png'
        : 'https://assets.ccbp.in/frontend/react-js/website-logo-light-theme-img.png'
      const navThemeIconUrl = isDarkTheme
        ? 'https://assets.ccbp.in/frontend/react-js/light-theme-img.png'
        : 'https://assets.ccbp.in/frontend/react-js/dark-theme-img.png'
      return (
        <nav className={`navbar-container ${applyTheme}`}>
          <Link className="link-component" to="/">
            <img className="nav-img" src={navLogoImgUrl} alt="website logo" />
          </Link>
          <ul className="unorder-list">
            <li>
              <Link className="link-component" to="/">
                Home
              </Link>
            </li>
            <li>
              <Link className="link-component" to="about">
                About
              </Link>
            </li>
          </ul>
          <button
            data-testid="theme"
            className="theme-btn"
            type="button"
            onClick={toggleTheme}
          >
            <img className="nav-img" src={navThemeIconUrl} alt="theme" />
          </button>
        </nav>
      )
    }}
  </ThemeContext.Consumer>
)

export default Navbar
