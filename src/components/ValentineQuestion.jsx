import { useState, useCallback, useRef, useEffect } from 'react'

const MICRO_MESSAGES = [
    "Go on, make my day! 💕",
    "Are you sure? 🥺",
    "Pretty please with a cherry on top?",
    "I'll be extra extra sweet to you! 🍫",
    "My heart is waiting... 💭",
    "You're testing my heart 💔",
    "Just one little yes? 🙏",
    "I promise endless cuddles!",
    "You're breaking my heart! 😢",
    "Okay but you're really missing out! 😤",
]

const NO_BUTTON_TEXT = [
    "No",
    "Are you sure?",
    "Really sure?",
    "Think again!",
    "Pls no 🥺",
    "Don't do this",
    "Why?? 😭",
    "I'm sad now",
    "💔",
    "...",
]

function ValentineQuestion({ name, noCount, onYes, onNo }) {
    const [buttonPosition, setButtonPosition] = useState({ left: 0, top: 0 })
    const [isEvading, setIsEvading] = useState(false)
    const [typedQuestion, setTypedQuestion] = useState('')
    const [typedName, setTypedName] = useState('')
    const [showButtons, setShowButtons] = useState(false)
    const [typingPhase, setTypingPhase] = useState('question') // 'question' | 'name' | 'done'
    const containerRef = useRef(null)
    const buttonRef = useRef(null)

    const fullQuestion = "Will you be my Valentine?"

    // Typewriter effect for question
    useEffect(() => {
        if (typingPhase !== 'question') return

        let index = 0
        const timer = setInterval(() => {
            if (index <= fullQuestion.length) {
                setTypedQuestion(fullQuestion.slice(0, index))
                index++
            } else {
                clearInterval(timer)
                setTypingPhase('name')
            }
        }, 60)
        return () => clearInterval(timer)
    }, [typingPhase])

    // Typewriter effect for name
    useEffect(() => {
        if (typingPhase !== 'name' || !name) {
            if (typingPhase === 'name' && !name) {
                setTypingPhase('done')
                setTimeout(() => setShowButtons(true), 300)
            }
            return
        }

        let index = 0
        const timer = setInterval(() => {
            if (index <= name.length) {
                setTypedName(name.slice(0, index))
                index++
            } else {
                clearInterval(timer)
                setTypingPhase('done')
                setTimeout(() => setShowButtons(true), 300)
            }
        }, 80)
        return () => clearInterval(timer)
    }, [typingPhase, name])

    const yesScale = Math.min(1 + noCount * 0.1, 1.6)
    const isProminent = noCount >= 3

    const currentMessage = MICRO_MESSAGES[Math.min(noCount, MICRO_MESSAGES.length - 1)]
    const noButtonText = NO_BUTTON_TEXT[Math.min(noCount, NO_BUTTON_TEXT.length - 1)]

    const evadeButton = useCallback(() => {
        if (!containerRef.current || !buttonRef.current) return

        const container = containerRef.current.getBoundingClientRect()
        const button = buttonRef.current.getBoundingClientRect()

        const maxX = Math.max(0, container.width - button.width - 20)
        const maxY = Math.max(0, 180)

        const newLeft = Math.random() * maxX - maxX / 2
        const newTop = Math.random() * maxY - maxY / 2

        setButtonPosition({ left: newLeft, top: newTop })
        setIsEvading(true)
    }, [])

    const handleNoInteraction = useCallback((e) => {
        e.preventDefault()
        onNo()
        evadeButton()
    }, [onNo, evadeButton])

    useEffect(() => {
        setButtonPosition({ left: 0, top: 0 })
        setIsEvading(false)
    }, [])

    return (
        <div className="valentine-question">
            <div className="question-emoji">🌻</div>

            <div className="sparkle-container" aria-hidden="true">
                <span className="sparkle">✨</span>
                <span className="sparkle">💫</span>
                <span className="sparkle">✨</span>
                <span className="sparkle">💫</span>
                <span className="sparkle">✨</span>
            </div>

            <h1 className="question-text">
                {typedQuestion}
                {typingPhase === 'question' && <span className="cursor">|</span>}
                {name && (
                    <span className="name-highlight">
                        {typedName}
                        {typingPhase === 'name' && <span className="cursor">|</span>}
                    </span>
                )}
            </h1>

            <p className="micro-copy" aria-live="polite">
                {noCount > 0 ? currentMessage : "I'd really love it if you said yes! 💕"}
            </p>

            <div
                className={`buttons-container ${showButtons ? 'visible' : ''}`}
                ref={containerRef}
            >
                <button
                    className={`btn-yes ${isProminent ? 'prominent' : ''}`}
                    onClick={onYes}
                    style={{ transform: `scale(${yesScale})` }}
                    aria-label="Yes, I'll be your Valentine"
                >
                    <span className="btn-text">Yes! 💕</span>
                    <span className="btn-shine"></span>
                </button>

                <button
                    ref={buttonRef}
                    className={`btn-no ${isEvading ? 'evading' : ''}`}
                    onClick={handleNoInteraction}
                    onMouseEnter={noCount >= 2 ? evadeButton : undefined}
                    onTouchStart={noCount >= 2 ? evadeButton : undefined}
                    style={isEvading ? {
                        left: buttonPosition.left,
                        top: buttonPosition.top,
                    } : undefined}
                    aria-label="No thanks"
                >
                    {noButtonText}
                </button>
            </div>

            {noCount > 0 && (
                <div className="rejection-counter">
                    {noCount} rejection{noCount > 1 ? 's' : ''} 💔
                </div>
            )}
        </div>
    )
}

export default ValentineQuestion
