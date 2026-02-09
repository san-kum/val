import { useMemo } from 'react'

const HEART_EMOJIS = ['🌻', '🌼', '✨', '🌸', '💛', '🌾', '☀️', '💫']

function FloatingHearts({ intensity = 1 }) {
    // Generate random hearts on mount
    const hearts = useMemo(() => {
        const count = Math.floor(15 * intensity)
        return Array.from({ length: count }, (_, i) => ({
            id: i,
            emoji: HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)],
            left: Math.random() * 100,
            delay: Math.random() * 20,
            duration: 12 + Math.random() * 12,
            size: 0.8 + Math.random() * 1.2,
        }))
    }, [intensity])

    return (
        <div className="floating-hearts" aria-hidden="true">
            {hearts.map(heart => (
                <span
                    key={heart.id}
                    className="floating-heart"
                    style={{
                        left: `${heart.left}%`,
                        animationDelay: `${heart.delay}s`,
                        animationDuration: `${heart.duration}s`,
                        fontSize: `${heart.size}rem`,
                    }}
                >
                    {heart.emoji}
                </span>
            ))}
        </div>
    )
}

export default FloatingHearts
