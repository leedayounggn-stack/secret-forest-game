import React, { useState, useEffect } from 'react';

const Scene = ({ scene, onAnimationComplete }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [showChoices, setShowChoices] = useState(false);

  // 텍스트 타이핑 애니메이션
  useEffect(() => {
    if (!scene) {
      setDisplayedText('');
      setShowChoices(false);
      return;
    }

    setDisplayedText('');
    setShowChoices(false);

    let currentIndex = 0;
    let typingTimeout;
    const fullText = scene.text;

    const typeNextCharacter = () => {
      if (currentIndex < fullText.length) {
        setDisplayedText(fullText.substring(0, currentIndex + 1));
        currentIndex++;
        typingTimeout = setTimeout(typeNextCharacter, 30); // 30ms마다 한 글자씩
      } else {
        setShowChoices(true);
        if (onAnimationComplete) {
          onAnimationComplete();
        }
      }
    };

    // 첫 글자 지연 시작
    typingTimeout = setTimeout(typeNextCharacter, 100);

    return () => {
      if (typingTimeout) {
        clearTimeout(typingTimeout);
      }
    };
  }, [scene, onAnimationComplete]);

  if (!scene) {
    return <div className="scene"></div>;
  }

  return (
    <div className="scene fade-in">
      <div className="scene-container">
        {scene.title && <h2 className="scene-title">{scene.title}</h2>}

        <div className="scene-content">
          {scene.image && (
            <div className="scene-image">
              <img src={scene.image} alt={scene.title} />
            </div>
          )}

          <p className="scene-text">
            {displayedText}
            {displayedText.length < scene.text.length && (
              <span className="typing-cursor">▌</span>
            )}
          </p>
        </div>

        {showChoices && scene.choices && scene.choices.length > 0 && (
          <div className="choices-container fade-in">
            {scene.choices.map((choice) => (
              <button
                key={choice.id}
                className="choice-button"
                data-choice-id={choice.id}
              >
                {choice.text}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Scene;
