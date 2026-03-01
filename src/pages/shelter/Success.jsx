import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const EMOJIS = ['🎉', '🥳', '🎊', '✨', '💥']
const NUM_EMOJIS = 30

const random = (min, max) => Math.random() * (max - min) + min

const Success = () => {
  const [particles, setParticles] = useState([])

  useEffect(() => {
    // generate emoji particles with random styles
    const list = Array.from({ length: NUM_EMOJIS }, () => ({
      id: Math.random().toString(36).substr(2, 9),
      emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
      left: random(0, 100),
      delay: random(0, 2),
      duration: random(3, 6),
      size: random(1, 2)
    }))
    setParticles(list)
  }, [])

  return (
    <div className="success-wrap">
      <div className="success-content">
        <h1>🎈 Pet Registered Successfully! 🎈</h1>
        <p>Thank you for adding a new friend to the shelter!</p>
        <Link className="btn btn-primary" to="/shelter/pets/new">
          Add Another Pet
        </Link>
      </div>

      {particles.map((p) => (
        <span
          key={p.id}
          className="emoji-particle"
          style={{
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            fontSize: `${p.size}rem`
          }}
        >
          {p.emoji}
        </span>
      ))}

      <style>{`
        .success-wrap {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(130deg, #b6c8d2 0%, #9ebac6 46%, #8caebc 100%);
        }

        .success-content {
          text-align: center;
          color:black;
          padding: 24px;
          background: white;
          border-radius: 12px;
          box-shadow: 0 8px 24px rgba(0,0,0,0.1);
        }

        .success-content h1 {
          font-size: 2rem;
          margin-bottom: 0.5rem;
        }

        .emoji-particle {
          position: absolute;
          top: -5%;
          opacity: 0;
          animation-name: fall;
          animation-timing-function: ease-out;
          animation-fill-mode: forwards;
        }

        @keyframes fall {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(120vh) rotate(360deg); opacity: 0; }
        }
      `}</style>
    </div>
  )
}

export default Success
