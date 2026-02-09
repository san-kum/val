import { useState, useEffect, useCallback } from 'react'

const CONFETTI_COLORS = [
    '#ff6b9d', '#c44569', '#ff9a9e', '#ffd1dc',
    '#ffb6c1', '#e75480', '#f8b4d9', '#ff69b4',
    '#ffc0cb', '#db7093'
]

const CONFETTI_SHAPES = ['circle', 'square', 'heart']

function Confetti({ trigger = false }) {
    const [particles, setParticles] = useState([])

    const createParticles = useCallback(() => {
        const newParticles = Array.from({ length: 80 }, (_, i) => ({
            id: Date.now() + i,
            x: Math.random() * 100,
            y: -10 - Math.random() * 20,
            color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
            shape: CONFETTI_SHAPES[Math.floor(Math.random() * CONFETTI_SHAPES.length)],
            size: 6 + Math.random() * 10,
            rotation: Math.random() * 360,
            rotationSpeed: (Math.random() - 0.5) * 10,
            speedX: (Math.random() - 0.5) * 8,
            speedY: 3 + Math.random() * 5,
            delay: Math.random() * 500,
        }))
        setParticles(newParticles)
    }, [])

    useEffect(() => {
        if (trigger) {
            createParticles()

            // Clear particles after animation
            const timer = setTimeout(() => {
                setParticles([])
            }, 4000)

            return () => clearTimeout(timer)
        }
    }, [trigger, createParticles])

    if (particles.length === 0) return null

    return (
        <div className="confetti-container" aria-hidden="true">
            {particles.map(particle => (
                <div
                    key={particle.id}
                    className={`confetti-particle confetti-${particle.shape}`}
                    style={{
                        '--x': `${particle.x}%`,
                        '--speedX': particle.speedX,
                        '--speedY': particle.speedY,
                        '--rotation': `${particle.rotation}deg`,
                        '--rotationSpeed': particle.rotationSpeed,
                        '--delay': `${particle.delay}ms`,
                        '--size': `${particle.size}px`,
                        '--color': particle.color,
                    }}
                />
            ))}
        </div>
    )
}

export default Confetti
