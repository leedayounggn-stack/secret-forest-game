import React, { useState } from 'react';
import { getSaveSlots, deleteSave } from '../utils/storage';

const GameMenu = ({ onNewGame, onLoadGame, onStatistics, onExit }) => {
  const [showLoadMenu, setShowLoadMenu] = useState(false);
  const [saves, setSaves] = useState(getSaveSlots());

  const handleLoadGame = (slotId) => {
    onLoadGame(slotId);
    setShowLoadMenu(false);
  };

  const handleDeleteSave = (e, slotId) => {
    e.stopPropagation();
    if (window.confirm(`정말 슬롯 ${slotId}의 저장 파일을 삭제하시겠습니까?`)) {
      deleteSave(slotId);
      setSaves(getSaveSlots());
    }
  };

  if (showLoadMenu) {
    return (
      <div className="menu-container">
        <h2 className="menu-title">게임 불러오기</h2>

        <div className="save-slots">
          {saves.map(slot => (
            <div
              key={slot.slotId}
              className={`save-slot ${slot.hasData ? 'has-data' : 'empty'}`}
              onClick={() => slot.hasData && handleLoadGame(slot.slotId)}
            >
              {slot.hasData ? (
                <>
                  <div className="slot-info">
                    <p className="slot-number">슬롯 {slot.slotId}</p>
                    <p className="slot-time">
                      {new Date(slot.data.savedAt).toLocaleString('ko-KR')}
                    </p>
                    <p className="slot-scene">
                      현재: {slot.data.currentSceneId}
                    </p>
                    <p className="slot-points">포인트: {slot.data.totalPoints}</p>
                  </div>
                  <button
                    className="delete-button"
                    onClick={(e) => handleDeleteSave(e, slot.slotId)}
                    title="삭제"
                  >
                    ✕
                  </button>
                </>
              ) : (
                <span className="slot-empty">빈 슬롯</span>
              )}
            </div>
          ))}
        </div>

        <button
          className="menu-button back-button"
          onClick={() => setShowLoadMenu(false)}
        >
          뒤로가기
        </button>
      </div>
    );
  }

  return (
    <div className="menu-container">
      <div className="menu-header">
        <h1 className="menu-title">비밀의 숲</h1>
        <p className="menu-subtitle">당신의 선택이 진실을 밝힌다</p>
      </div>

      <div className="menu-buttons">
        <button className="menu-button primary" onClick={onNewGame}>
          새 게임 시작
        </button>

        <button
          className="menu-button"
          onClick={() => setShowLoadMenu(true)}
        >
          게임 불러오기
        </button>

        <button className="menu-button" onClick={onStatistics}>
          게임 통계
        </button>

        {onExit && (
          <button className="menu-button secondary" onClick={onExit}>
            나가기
          </button>
        )}
      </div>
    </div>
  );
};

export default GameMenu;
