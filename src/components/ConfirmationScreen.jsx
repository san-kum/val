import { useState, useEffect } from 'react'

function ConfirmationScreen({ name }) {
    const [showContent, setShowContent] = useState(false)
    const [heartCount, setHeartCount] = useState(0)
    const [showSong, setShowSong] = useState(false)

    useEffect(() => {
        setTimeout(() => setShowContent(true), 200)
    }, [])

    const handleHeartClick = () => {
        setHeartCount(prev => prev + 1)
    }

    const handleShowSong = () => {
        setShowSong(true)
    }

    return (
        <div className={`confirmation-screen ${showContent ? 'visible' : ''}`}>
            <div
                className="confirmation-heart"
                aria-hidden="true"
                onClick={handleHeartClick}
                title="Click me!"
            >
                ❤️
                {heartCount > 0 && (
                    <span className="heart-counter">{heartCount}</span>
                )}
            </div>

            <h1 className="confirmation-title">
                Yay! 🎉
            </h1>

            <p className="confirmation-message">
                {name ? (
                    <>I knew you'd say yes, <strong>{name}</strong>! Can't wait to celebrate our special day together! 💕</>
                ) : (
                    <>I knew you'd say yes! This is going to be the best Valentine's Day ever! 💕</>
                )}
            </p>

            <div className="love-meter">
                <div className="love-meter-label">Love Level</div>
                <div className="love-meter-bar">
                    <div className="love-meter-fill"></div>
                </div>
                <div className="love-meter-text">∞ / ∞</div>
            </div>

            {!showSong ? (
                <button className="song-btn" onClick={handleShowSong}>
                    🎵 Play Our Song
                </button>
            ) : (
                <div className="song-container">
                    <div className="song-card">
                        <div className="song-emoji">🎶</div>
                        <div className="song-title">Perfect - Ed Sheeran</div>
                        <div className="song-subtitle">Our Valentine's Song 💕</div>
                        <iframe
                            className="spotify-embed"
                            src="https://open.spotify.com/embed/track/0tgVpDi06FyKpA1z0VMD4v?utm_source=generator&theme=0"
                            width="100%"
                            height="152"
                            frameBorder="0"
                            allowFullScreen=""
                            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                            loading="lazy"
                            title="Spotify Song"
                        ></iframe>
                    </div>
                </div>
            )}

            <div className="confirmation-emoji-row" aria-hidden="true">
                <span>💐</span>
                <span>🍫</span>
                <span>💝</span>
            </div>
        </div>
    )
}

export default ConfirmationScreen
