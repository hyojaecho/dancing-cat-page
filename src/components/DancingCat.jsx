import { useState } from 'react'
import catSvg from '../assets/images/cat.svg'
import '../styles/animations.css'
import './DancingCat.css'

export default function DancingCat() {
  const [isAnimating, setIsAnimating] = useState(true)
  const [animationType, setAnimationType] = useState('dancing')

  const toggleAnimation = () => {
    setIsAnimating(!isAnimating)
  }

  const changeAnimation = (type) => {
    setAnimationType(type)
  }

  const getAnimationClass = () => {
    if (!isAnimating) return ''
    return animationType
  }

  return (
    <div className="dancing-cat-container">
      <div className="cat-wrapper">
        <img
          src={catSvg}
          alt="Dancing Cat"
          className={`dancing-cat ${getAnimationClass()}`}
          width="200"
          height="240"
        />
      </div>

      <div className="controls">
        <button
          className={`control-btn ${isAnimating ? 'active' : ''}`}
          onClick={toggleAnimation}
          aria-label={isAnimating ? 'Pause animation' : 'Play animation'}
        >
          {isAnimating ? '⏸ 정지' : '▶ 시작'}
        </button>

        <div className="animation-modes">
          <button
            className={`mode-btn ${animationType === 'dancing' ? 'active' : ''}`}
            onClick={() => changeAnimation('dancing')}
            disabled={!isAnimating}
          >
            💃 춤추기
          </button>
          <button
            className={`mode-btn ${animationType === 'bouncing' ? 'active' : ''}`}
            onClick={() => changeAnimation('bouncing')}
            disabled={!isAnimating}
          >
            🦘 점프
          </button>
          <button
            className={`mode-btn ${animationType === 'spinning' ? 'active' : ''}`}
            onClick={() => changeAnimation('spinning')}
            disabled={!isAnimating}
          >
            🔄 회전
          </button>
          <button
            className={`mode-btn ${animationType === 'shimmering' ? 'active' : ''}`}
            onClick={() => changeAnimation('shimmering')}
            disabled={!isAnimating}
          >
            ✨ 반짝
          </button>
        </div>
      </div>
    </div>
  )
}
