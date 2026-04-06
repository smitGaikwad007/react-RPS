import { useState } from 'react'

export default function App() {
  const [userMove, setUserMove] = useState("")
  const [compMove, setCompMove] = useState("")
  const [result, setResult] = useState("")

  const getEmo = { "rock": "✊", "paper": "✋", "scissor": "✌️" }

  const handleClick = (move) => {
    const computerMove = generateCompMove()
    setUserMove(move)
    setCompMove(computerMove)
    
    if (move === computerMove) {
      setResult("It's a Tie!")
    } else if (
      (move === "rock" && computerMove === "scissor") ||
      (move === "paper" && computerMove === "rock") ||
      (move === "scissor" && computerMove === "paper")
    ) {
      setResult("You Win!")
    } else {
      setResult("Computer Wins!")
    }
  }

  function generateCompMove() {
    const moves = ["rock", "paper", "scissor"];
    return moves[Math.floor(Math.random() * 3)];
  }

  return (
    <div>
      <h1>ROCK ** PAPER ** SCISSORS</h1>
      <h1>Computer     v/s     You</h1>

      <div style={{ fontSize: '3rem', margin: '20px 0' }}>
        {getEmo[compMove] || "❓"} v/s {getEmo[userMove] || "❓"}
      </div>
      
      <h2 style={{ minHeight: '1.5em' }}>{result}</h2>

      <button style={{ fontSize: '2rem', cursor: 'pointer', margin: '5px' }} onClick={() => handleClick("rock")}>✊</button>
      <button style={{ fontSize: '2rem', cursor: 'pointer', margin: '5px' }} onClick={() => handleClick("paper")}>✋</button>
      <button style={{ fontSize: '2rem', cursor: 'pointer', margin: '5px' }} onClick={() => handleClick("scissor")}>✌️</button>
    </div>
  )
}