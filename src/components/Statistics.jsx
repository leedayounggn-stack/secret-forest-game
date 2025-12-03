import React from 'react';
import { gameData } from '../data/gameData';

const Statistics = ({ statistics, onClose }) => {
  if (!statistics) {
    return null;
  }

  const completedEndingsData = statistics.completedEndings.map(endingId => {
    return gameData.endings[endingId];
  });

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>게임 통계</h2>
          <button className="close-button" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body">
          <div className="stat-item">
            <h3>플레이 횟수</h3>
            <p className="stat-value">{statistics.playCount || 0}회</p>
          </div>

          <div className="stat-item">
            <h3>엔딩 진행률</h3>
            <p className="stat-value">
              {statistics.completedEndings.length} / {statistics.totalEndings}
              ({statistics.completionPercentage}%)
            </p>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${statistics.completionPercentage}%`
                }}
              ></div>
            </div>
          </div>

          <div className="stat-item">
            <h3>획득한 엔딩</h3>
            {completedEndingsData.length > 0 ? (
              <ul className="endings-list">
                {completedEndingsData.map(ending => (
                  <li key={ending.id} className="ending-item">
                    <div className="ending-title">🏆 {ending.title}</div>
                    <div className="ending-description">{ending.description}</div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="no-data">아직 획득한 엔딩이 없습니다.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Statistics;
