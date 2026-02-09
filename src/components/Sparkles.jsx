import { useState, useEffect } from 'react'

function Sparkles() {
    const [sparkles, setSparkles] = useState([])

    useEffect(() => {
        // Create initial sparkles
        const createSparkle = () => ({
            id: Date.now() + Math.random(),
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: 4 + Math.random() * 8,
            duration: 1.5 + Math.random() * 2,
            delay: Math.random() * 2,
        })

        setSparkles(Array.from({ length: 12 }, createSparkle))

        // Continuously regenerate sparkles
        const interval = setInterval(() => {
            setSparkles(prev => {
                const newSparkles = [...prev]
                const replaceIndex = Math.floor(Math.random() * newSparkles.length)
                newSparkles[replaceIndex] = createSparkle()
                return newSparkles
            })
        }, 800)

        return () => clearInterval(interval)
    }, [])

    return (
        <div className="sparkles-container" aria-hidden="true">
            {sparkles.map(sparkle => (
                <div
                    key={sparkle.id}
                    className="sparkle-star"
                    style={{
                        left: `${sparkle.x}%`,
                        top: `${sparkle.y}%`,
                        '--size': `${sparkle.size}px`,
                        '--duration': `${sparkle.duration}s`,
                        '--delay': `${sparkle.delay}s`,
                    }}
                />
            ))}
        </div>
    )
}

export default Sparkles
