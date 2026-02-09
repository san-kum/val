import { useMemo } from 'react'

function BokehBackground() {
    const circles = useMemo(() => {
        return Array.from({ length: 20 }, (_, i) => ({
            id: i,
            size: 80 + Math.random() * 200,
            x: Math.random() * 100,
            y: Math.random() * 100,
            duration: 15 + Math.random() * 20,
            delay: Math.random() * 10,
            opacity: 0.03 + Math.random() * 0.08,
            hue: 40 + Math.random() * 20, // Golden yellow to amber range
        }))
    }, [])

    return (
        <div className="bokeh-background" aria-hidden="true">
            {circles.map(circle => (
                <div
                    key={circle.id}
                    className="bokeh-circle"
                    style={{
                        '--size': `${circle.size}px`,
                        '--x': `${circle.x}%`,
                        '--y': `${circle.y}%`,
                        '--duration': `${circle.duration}s`,
                        '--delay': `${circle.delay}s`,
                        '--opacity': circle.opacity,
                        '--hue': circle.hue,
                    }}
                />
            ))}
        </div>
    )
}

export default BokehBackground
