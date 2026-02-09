import { useEffect, useState } from 'react'

function GlowRings() {
    const [pulseIntensity, setPulseIntensity] = useState(1)

    useEffect(() => {
        const interval = setInterval(() => {
            setPulseIntensity(prev => prev === 1 ? 1.2 : 1)
        }, 1500)
        return () => clearInterval(interval)
    }, [])

    return (
        <div className="glow-rings" aria-hidden="true" style={{ '--intensity': pulseIntensity }}>
            <div className="glow-ring ring-1" />
            <div className="glow-ring ring-2" />
            <div className="glow-ring ring-3" />
        </div>
    )
}

export default GlowRings
