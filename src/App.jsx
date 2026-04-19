import { useState } from 'react';
import Results from './Results';
import GameControl from './GameControl'
import './App.css';


function App() {

  //Variable state for player's health.
  const [playerHealth, setPlayerHealth] = useState(100);

  //Vairable state for enemy's heath.
  const [enemyHealth, setEnemyHealth] = useState(100);

  //Variable state for game status.
  const [gameStatus, setGameStatus] = useState("playing");

  // Generates a random damage value between 5 and 15
  // Used for both player and enemy attacks each turn.
  const damageCalculator = (min = 5, max = 15) => {
    return Math.floor(Math.random() * (max - min + 1) + min);
  };

  // Handles one round of the game when the Fire button is clicked
  const gameUpdate = () => {

    // Generate random damage for both player and enemy
    const playerDamage = damageCalculator();
    const enemyDamage = damageCalculator();

    // Calculate updated health values after both attacks
    const newPlayerHealth = playerHealth - enemyDamage;
    const newEnemyHealth = enemyHealth - playerDamage;

    // Update state with new health values
    setPlayerHealth(newPlayerHealth);
    setEnemyHealth(newEnemyHealth);

    // Determine game outcome based on updated health
    if (newPlayerHealth <= 0 && newEnemyHealth <= 0) {
      setGameStatus("draw"); // both eliminated
    } else if (newEnemyHealth <= 0) {
      setGameStatus("win"); // enemy defeated
    } else if (newPlayerHealth <= 0) {
      setGameStatus("lose"); // player defeated
    }
  };

  //Handles starting a new game.
  const newGame = () => {
    //Reset health states to 100.
    setPlayerHealth(100);
    setEnemyHealth(100);
    //Reset Game Status to playing
    setGameStatus("playing");
  }

  return (
    <div>
      <h3>Space Battle Simulator</h3>
      <GameControl playerHealth={playerHealth} enemyHealth={enemyHealth} gameStatus={gameStatus} gameUpdate={gameUpdate} newGame={newGame} />
      <Results gameStatus={gameStatus} />
    </div>
  )
}

export default App
