import './index.css'

const Header = props => {
  const {score, seconds} = props
  return (
    <nav>
      <div className="nav-contents">
        <>
          <img
            src="https://assets.ccbp.in/frontend/react-js/match-game-website-logo.png"
            alt="website logo"
            className="logo-img"
          />
        </>
        <ul className="score-container">
          <li>
            <p className="score">
              Score: <span className="value">{score}</span>
            </p>
          </li>
          <li>
            <img
              src="https://assets.ccbp.in/frontend/react-js/match-game-timer-img.png"
              alt="timer"
              className="timer-img"
            />
            <p className="value">{seconds} sec</p>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Header
