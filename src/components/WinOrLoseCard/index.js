import './index.css'

const WinOrLoseCard = props => {
  const {score, playGameAgain} = props
  return (
    <div className="result-card">
      <img
        src="https://assets.ccbp.in/frontend/react-js/match-game-trophy.png"
        className="res-image"
        alt="trophy"
      />
      <p className="res-value">Your Score</p>
      <h1 className="res">{score}</h1>
      <button type="button" className="play-again-btn" onClick={playGameAgain}>
        <img
          src="https://assets.ccbp.in/frontend/react-js/match-game-play-again-img.png"
          alt="reset"
          className="reset-image"
        />
        PLAY AGAIN
      </button>
    </div>
  )
}

export default WinOrLoseCard
