# Battle Game

## Description
This is a simple battle game where the player and enemy both start with 100 health. Clicking the **Fire** button causes both sides to attack each other with random damage values. The game ends when one or both health values reach 0, resulting in a win, loss, or draw. After the game ends, the player can restart the match.

## Features
- Player and enemy start with 100 health
- Tracks active game state and end results
- Fire button during gameplay
- Restart button after game ends    
- Random damage within a prop-based range
- Default prop values included
- Displays a win, loss, or draw message
- Reset function restores starting state
    
## Rules
- Both characters begin with 100 health
- Clicking Fire deals random damage to both
- Health updates after each round
- If enemy health reaches 0 first, the player wins
- If player health reaches 0 first, the player loses
- If both reach 0 in the same round, the game is a draw
- Restart resets the game

## Props
Example default props:

```js
playerMinDamage = 5
playerMaxDamage = 15
enemyMinDamage = 5
enemyMaxDamage = 15