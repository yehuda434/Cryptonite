import React from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';
import CoinCard from './CoinCard';

const CoinGrid: React.FC = () => {
  const { coins, searchQuery, loading, error } = useSelector((state: RootState) => state.coins);

  // Filter coins on keypress / render
  const filteredCoins = coins.filter(coin => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return true;
    return (
      coin.name.toLowerCase().includes(query) ||
      coin.symbol.toLowerCase().includes(query)
    );
  });

  if (loading && coins.length === 0) {
    return null; // Parent will show loader
  }

  if (error && coins.length === 0) {
    return (
      <div className="error-panel">
        <span className="error-icon">⚠️</span>
        <h3 className="error-title">תקלה בטעינת נתונים</h3>
        <p className="error-msg">{error}</p>
      </div>
    );
  }

  if (filteredCoins.length === 0) {
    return (
      <div className="no-results-panel">
        <span className="no-results-icon">🔍</span>
        <h3 className="no-results-title">לא נמצאו מטבעות מתאימים</h3>
        <p className="no-results-msg">נסה להקליד מילת חיפוש אחרת (למשל: Bitcoin או BTC)</p>
      </div>
    );
  }

  return (
    <div className="coin-grid">
      {filteredCoins.map(coin => (
        <CoinCard key={coin.id} coin={coin} />
      ))}
    </div>
  );
};

export default CoinGrid;
