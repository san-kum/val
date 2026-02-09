import { useState, useEffect } from 'react'

function MouseTrail() {
    const [hearts, setHearts] = useState([])

    useEffect(() => {
        let lastTime = 0
        const throttleMs = 80

        const handleMouseMove = (e) => {
            const now = Date.now()
            if (now - lastTime < throttleMs) return
            lastTime = now

            const newHeart = {
                id: now,
                x: e.clientX,
                y: e.clientY,
                emoji: ['💕', '💗', '✨', '💖'][Math.floor(Math.random() * 4)],
            }

            setHearts(prev => [...prev.slice(-8), newHeart])
        }

        window.addEventListener('mousemove', handleMouseMove)
        return () => window.removeEventListener('mousemove', handleMouseMove)
    }, [])

    // Clean up old hearts
    useEffect(() => {
        const timer = setInterval(() => {
            setHearts(prev => prev.filter(h => Date.now() - h.id < 800))
        }, 100)
        return () => clearInterval(timer)
    }, [])

    return (
        <div className="mouse-trail" aria-hidden="true">
            {hearts.map((heart, index) => (
                <span
                    key={heart.id}
                    className="trail-heart"
                    style={{
                        left: heart.x,
                        top: heart.y,
                        opacity: (index + 1) / hearts.length,
                        transform: `translate(-50%, -50%) scale(${0.5 + (index / hearts.length) * 0.5})`,
                    }}
                >
                    {heart.emoji}
                </span>
            ))}
        </div>
    )
}

export default MouseTrail
