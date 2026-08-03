import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../store';
import { closeLimitDialog, replaceSelectedCoin } from '../store/coinsSlice';

const LimitDialog: React.FC = () => {
  const dispatch = useDispatch();
  const limitDialogOpenFor = useSelector((state: RootState) => state.coins.limitDialogOpenFor);
  const selectedCoinIds = useSelector((state: RootState) => state.coins.selectedCoinIds);
  const coins = useSelector((state: RootState) => state.coins.coins);

  const [selectedToRemove, setSelectedToRemove] = useState<string>('');

  if (!limitDialogOpenFor) return null;

  // Get the actual Coin objects for the selected IDs
  const selectedCoinsList = coins.filter(c => selectedCoinIds.includes(c.id));

  const handleConfirm = () => {
    if (!selectedToRemove) return;
    dispatch(replaceSelectedCoin({
      toRemoveId: selectedToRemove,
      toAddId: limitDialogOpenFor.id
    }));
    setSelectedToRemove('');
  };

  const handleCancel = () => {
    dispatch(closeLimitDialog());
    setSelectedToRemove('');
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-content limit-dialog">
        <div className="modal-header">
          <span className="warning-badge">⚠️</span>
          <h2>הגעת למגבלת הסימונים</h2>
        </div>
        
        <div className="modal-body">
          <p className="modal-instruction">
            ניתן לבחור עד <strong>5</strong> מטבעות בלבד לדוחות וניתוחי AI.
            כדי לסמן את <strong>{limitDialogOpenFor.name} ({limitDialogOpenFor.symbol})</strong>, אנא בחר/י מטבע אחד להסרה מהרשימה:
          </p>

          <div className="selected-coins-list">
            {selectedCoinsList.map(coin => (
              <label 
                key={coin.id} 
                className={`remove-coin-option ${selectedToRemove === coin.id ? 'active' : ''}`}
                onClick={() => setSelectedToRemove(coin.id)}
              >
                <input
                  type="radio"
                  name="remove-coin"
                  value={coin.id}
                  checked={selectedToRemove === coin.id}
                  onChange={() => setSelectedToRemove(coin.id)}
                  className="remove-radio"
                />
                <img src={coin.image} alt={coin.name} className="mini-icon" />
                <span className="coin-symbol">{coin.symbol}</span>
                <span className="coin-name">{coin.name}</span>
                <span className="remove-cross">✕</span>
              </label>
            ))}
          </div>
        </div>

        <div className="modal-footer">
          <button
            onClick={handleConfirm}
            className="confirm-btn"
            disabled={!selectedToRemove}
          >
            אישור והחלפה
          </button>
          <button
            onClick={handleCancel}
            className="cancel-btn"
          >
            ביטול
          </button>
        </div>
      </div>
    </div>
  );
};

export default LimitDialog;
