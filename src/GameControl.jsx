import React from 'react';
import './GameControl.css'

// Displays the correct button based on game status
// Receives:
// - gameStatus: determines which button to show
// - gameUpdate: function to run when Fire is clicked
// - newGame: function to run when Restart is clicked
const GameControl = ({ 
    gameStatus, 
    gameUpdate, 
    newGame,
    playerHealth,
    enemyHealth 
}) => {
    return (
        <div className="hud-container">
            {/* Show player's current health */}
            <div className="left-side">Player Health: {playerHealth} ❤️</div>

            <div className="center-control">
                {/* If the game is still active, show Fire button */}
                {gameStatus === "playing" ? (
                    <button className="fire-button" onClick={gameUpdate}>FIRE</button>
                ) : (
                    /* If the game is over, show Restart button */
                    <button className="restart-button" onClick={newGame}>RESTART</button>
                )}
            </div>
            {/* Show enemy's current health */}
            <div className="right-side">Enemy Health: {enemyHealth} ❤️</div>
        </div>
    );
};

export default GameControl;