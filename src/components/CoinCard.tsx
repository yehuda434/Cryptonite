import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../store';
import type { Coin } from '../types';
import { toggleCoinSelection, cacheCoinDetails } from '../store/coinsSlice';
import { fetchCoinDetails } from '../services/coingecko';

interface CoinCardProps {
  coin: Coin;
}

const CoinCard: React.FC<CoinCardProps> = ({ coin }) => {
  const dispatch = useDispatch();
  const selectedCoinIds = useSelector((state: RootState) => state.coins.selectedCoinIds);
  const coinDetailsCache = useSelector((state: RootState) => state.coins.coinDetailsCache);

  const [isExpanded, setIsExpanded] = useState(false);
  const [loadingDetails, setLoadingDetails] = useState(false);

  const isSelected = selectedCoinIds.includes(coin.id);
  const cachedData = coinDetailsCache[coin.id];

  const handleMoreInfoClick = async () => {
    if (isExpanded) {
      setIsExpanded(false);
      return;
    }

    setIsExpanded(true);

    // Cache validity threshold: 2 minutes (120,000 ms)
    const CACHE_VALID_DURATION = 2 * 60 * 1000;
    const isCacheValid = cachedData && (Date.now() - cachedData.lastUpdated < CACHE_VALID_DURATION);

    if (!isCacheValid) {
      setLoadingDetails(true);
      try {
        const details = await fetchCoinDetails(coin.id);
        dispatch(cacheCoinDetails(details));
      } catch (error) {
        console.error('Failed to load coin details', error);
      } finally {
        setLoadingDetails(false);
      }
    }
  };

  const handleSwitchChange = () => {
    dispatch(toggleCoinSelection(coin));
  };

  return (
    <div className={`coin-card ${isSelected ? 'selected' : ''}`}>
      <div className="coin-card-header">
        <img src={coin.image} alt={coin.name} className="coin-icon" loading="lazy" />
        <div className="coin-identity">
          <span className="coin-symbol">{coin.symbol}</span>
          <span className="coin-name">{coin.name}</span>
        </div>
        <div className="coin-action">
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={isSelected}
              onChange={handleSwitchChange}
            />
            <span className="slider round"></span>
          </label>
        </div>
      </div>

      <div className="coin-card-body">
        <div className="coin-basic-price">
          <span className="label">מחיר נוכחי:</span>
          <span className="value">${coin.current_price.toLocaleString()}</span>
        </div>
        <div className={`coin-change-24h ${coin.price_change_percentage_24h >= 0 ? 'up' : 'down'}`}>
          <span className="trend-arrow">{coin.price_change_percentage_24h >= 0 ? '▲' : '▼'}</span>
          <span>{Math.abs(coin.price_change_percentage_24h).toFixed(2)}% (24 שעות)</span>
        </div>
      </div>

      <div className="coin-card-footer">
        <button
          onClick={handleMoreInfoClick}
          className={`more-info-btn ${isExpanded ? 'active' : ''}`}
        >
          {isExpanded ? 'סגור מידע' : 'MORE INFO'}
        </button>
      </div>

      {/* Expanded panel with slide transition */}
      <div className={`expanded-info-panel ${isExpanded ? 'expanded' : ''}`}>
        {loadingDetails ? (
          <div className="details-loader">
            <div className="mini-spinner"></div>
            <span>טוען שערי מטבע...</span>
          </div>
        ) : cachedData ? (
          <div className="currency-rates">
            <div className="rate-row">
              <span className="currency-label">דולר ארה"ב (USD)</span>
              <span className="currency-val">${cachedData.prices.usd.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}</span>
            </div>
            <div className="rate-row">
              <span className="currency-label">אירו (EUR)</span>
              <span className="currency-val">€{cachedData.prices.eur.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}</span>
            </div>
            <div className="rate-row">
              <span className="currency-label">שקל חדש (ILS)</span>
              <span className="currency-val">₪{cachedData.prices.ils.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}</span>
            </div>
            <button
              onClick={() => setIsExpanded(false)}
              className="close-panel-btn"
            >
              סגור מידע
            </button>
          </div>
        ) : (
          <div className="error-text">שגיאה בטעינת הנתונים</div>
        )}
      </div>
    </div>
  );
};

export default CoinCard;
