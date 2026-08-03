import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../store';
import { setActiveTab, setSearchQuery } from '../store/coinsSlice';

const Navbar: React.FC = () => {
  const dispatch = useDispatch();
  const activeTab = useSelector((state: RootState) => state.coins.activeTab);
  const searchQuery = useSelector((state: RootState) => state.coins.searchQuery);
  const selectedCount = useSelector((state: RootState) => state.coins.selectedCoinIds.length);

  const handleTabClick = (tab: 'home' | 'reports' | 'ai' | 'about') => {
    dispatch(setActiveTab(tab));
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearchQuery(e.target.value));
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand" onClick={() => handleTabClick('home')}>
          <span className="brand-icon">🪙</span>
          <span className="brand-text">Cryptonite</span>
        </div>

        <div className="navbar-links">
          <button
            className={`nav-link ${activeTab === 'home' ? 'active' : ''}`}
            onClick={() => handleTabClick('home')}
          >
            דף הבית
          </button>
          <button
            className={`nav-link ${activeTab === 'reports' ? 'active' : ''}`}
            onClick={() => handleTabClick('reports')}
          >
            דוחות זמן אמת
            {selectedCount > 0 && <span className="badge">{selectedCount}</span>}
          </button>
          <button
            className={`nav-link ${activeTab === 'ai' ? 'active' : ''}`}
            onClick={() => handleTabClick('ai')}
          >
            המלצת AI
          </button>
          <button
            className={`nav-link ${activeTab === 'about' ? 'active' : ''}`}
            onClick={() => handleTabClick('about')}
          >
            אודות
          </button>
        </div>

        <div className="navbar-search">
          <div className="search-box-wrapper">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="חיפוש מטבע לפי שם / סמל..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="search-input"
            />
            {searchQuery && (
              <button
                className="clear-search"
                onClick={() => dispatch(setSearchQuery(''))}
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
