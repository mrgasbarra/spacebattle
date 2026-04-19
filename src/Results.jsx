import './Results.css'

// Displays a message based on the current game status
// Receives gameStatus from the parent (App) as a prop
const Results = ({ gameStatus }) => {
    let message;

  // Determine message based on game outcome
  if (gameStatus === "playing") {
      message = "🪖 ENGAGE THE ENEMY BEFORE THEY DESTROY US! 🪖"
  } else if (gameStatus === "win") {
      message = "💪 YOUR SUPERIOR WEAPONS HAVE LED YOU TO VICTORY! 💪"
  } else if (gameStatus === "lose") {
      message = "☠️ YOUR ENEMY'S FIRE POWER WAS FAR GREATER AND YOU WERE DESTROYED! ☠️"
  } else if (gameStatus === "draw") {
      message = "💣 ANOTHER WAR ENDS IN MUTUALLY ASSURED DESTRUCTION! 💣"
  }

  return (
    <div className={`results-container ${gameStatus}`}>
        {/* Render the appropriate message */}
        {message}
    </div>
  )
}

export default Results;

