import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../store';
import { setOpenaiApiKey } from '../store/coinsSlice';
import { fetchCoinMarketData } from '../services/coingecko';
import { fetchAIRecommendation } from '../services/openai';
import type { AIRecommendation } from '../types';

const AIRecommendationPage: React.FC = () => {
  const dispatch = useDispatch();
  const { selectedCoinIds, coins, openaiApiKey } = useSelector((state: RootState) => state.coins);
  
  const [selectedCoinId, setSelectedCoinId] = useState<string>(selectedCoinIds[0] || '');
  const [showSettings, setShowSettings] = useState(false);
  const [tempKey, setTempKey] = useState(openaiApiKey);
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<AIRecommendation | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Get only the selected coins details
  const selectedCoins = coins.filter(c => selectedCoinIds.includes(c.id));

  // Sync selected coin state if selection changes
  React.useEffect(() => {
    if (selectedCoinIds.length > 0 && !selectedCoinIds.includes(selectedCoinId)) {
      setSelectedCoinId(selectedCoinIds[0]);
    }
  }, [selectedCoinIds, selectedCoinId]);

  const handleSaveApiKey = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(setOpenaiApiKey(tempKey));
    setShowSettings(false);
  };

  const handleGetRecommendation = async () => {
    if (!selectedCoinId) return;
    
    setLoading(true);
    setError(null);
    setRecommendation(null);
    
    try {
      // 1. Fetch market data from CoinGecko
      const marketData = await fetchCoinMarketData(selectedCoinId);
      
      // 2. Fetch AI recommendation from OpenAI (or simulation)
      const rec = await fetchAIRecommendation(marketData, openaiApiKey);
      setRecommendation(rec);
    } catch (err: any) {
      console.error(err);
      setError('אירעה שגיאה בקבלת ההמלצה מהשרת. אנא ודא/י חיבור אינטרנט תקין.');
    } finally {
      setLoading(false);
    }
  };

  if (selectedCoins.length === 0) {
    return (
      <div className="page-container ai-empty fade-in">
        <div className="info-card glass-panel">
          <span className="info-icon">🤖</span>
          <h2>אין מטבעות מסומנים</h2>
          <p>
            כדי לקבל המלצות בינה מלאכותית (AI), יש לסמן לפחות מטבע אחד בדף הבית.
          </p>
        </div>
      </div>
    );
  }

  const activeCoinObj = selectedCoins.find(c => c.id === selectedCoinId);

  return (
    <div className="page-container fade-in">
      <div className="section-title-wrapper-ai">
        <div className="title-left">
          <h2 className="section-title">ייעוץ והמלצות בינה מלאכותית (AI)</h2>
          <p className="section-desc">
            קבל/י חוות דעת פיננסית מקצועית מנתח השווקים של ChatGPT לגבי כדאיות רכישה.
          </p>
        </div>
        
        {/* API Key settings control */}
        <div className="settings-trigger-wrapper">
          <button 
            className={`settings-toggle-btn ${openaiApiKey ? 'has-key' : ''}`}
            onClick={() => setShowSettings(!showSettings)}
          >
            ⚙️ {openaiApiKey ? 'מפתח API מוגדר' : 'הגדר מפתח OpenAI'}
          </button>
        </div>
      </div>

      {/* Settings Panel */}
      {showSettings && (
        <div className="settings-panel glass-panel fade-in">
          <h3>הגדרת OpenAI API Key</h3>
          <p className="settings-help">
            המפתח נשמר בדפדפן שלך בלבד ומשמש לקריאות ישירות לשרתי OpenAI.
            אם אין לך מפתח, המערכת תשתמש ב<strong>סימולטור AI מקומי חכם</strong> המבוסס על ניתוח מתמטי של מגמת השערים.
          </p>
          <form onSubmit={handleSaveApiKey} className="settings-form">
            <input
              type="password"
              placeholder="sk-..."
              value={tempKey}
              onChange={(e) => setTempKey(e.target.value)}
              className="key-input"
            />
            <div className="form-actions">
              <button type="submit" className="save-key-btn">שמור מפתח</button>
              {openaiApiKey && (
                <button 
                  type="button" 
                  onClick={() => {
                    dispatch(setOpenaiApiKey(''));
                    setTempKey('');
                    setShowSettings(false);
                  }}
                  className="delete-key-btn"
                >
                  מחק מפתח
                </button>
              )}
              <button type="button" onClick={() => setShowSettings(false)} className="cancel-settings-btn">ביטול</button>
            </div>
          </form>
        </div>
      )}

      {/* Main AI layout split */}
      <div className="ai-layout">
        
        {/* Sidebar - Selected Coins List */}
        <div className="ai-sidebar glass-panel">
          <h3>בחר/י מטבע לניתוח</h3>
          <div className="coin-radio-group">
            {selectedCoins.map(coin => (
              <label 
                key={coin.id} 
                className={`coin-radio-label ${selectedCoinId === coin.id ? 'active' : ''}`}
              >
                <input
                  type="radio"
                  name="ai-coin-select"
                  value={coin.id}
                  checked={selectedCoinId === coin.id}
                  onChange={() => {
                    setSelectedCoinId(coin.id);
                    setRecommendation(null);
                    setError(null);
                  }}
                  className="hidden-radio"
                />
                <img src={coin.image} alt={coin.name} className="mini-icon" />
                <div className="coin-info">
                  <span className="symbol">{coin.symbol.toUpperCase()}</span>
                  <span className="name">{coin.name}</span>
                </div>
                <span className="selection-indicator"></span>
              </label>
            ))}
          </div>

          <button
            onClick={handleGetRecommendation}
            className="get-rec-btn"
            disabled={loading || !selectedCoinId}
          >
            {loading ? 'מנתח נתונים...' : 'קבל המלצת AI'}
          </button>
        </div>

        {/* Main Panel - Results area */}
        <div className="ai-results-panel glass-panel">
          {loading && (
            <div className="ai-loader-container">
              <div className="ai-brain-spinner">
                <div className="brain-core"></div>
              </div>
              <p className="loader-title">מנתח שערי שוק עבור {activeCoinObj?.name}...</p>
              <p className="loader-subtitle">שואב נתוני 30, 60 ו-200 ימים ומריץ לוגיקת בינה מלאכותית...</p>
            </div>
          )}

          {!loading && !recommendation && !error && (
            <div className="ai-placeholder-msg">
              <span className="placeholder-icon">🤖</span>
              <h3>מערכת הניתוח מוכנה</h3>
              <p>
                בחר/י מטבע מהרשימה בצד ימין ולחץ/י על כפתור <strong>"קבל המלצת AI"</strong> לקבלת ניתוח.
              </p>
              {!openaiApiKey && (
                <div className="demo-mode-badge">
                  💡 פועל במצב סימולציה (אין צורך במפתח API)
                </div>
              )}
            </div>
          )}

          {error && (
            <div className="error-card">
              <span className="error-symbol">⚠️</span>
              <h4>הניתוח נכשל</h4>
              <p>{error}</p>
            </div>
          )}

          {recommendation && activeCoinObj && (
            <div className="recommendation-result fade-in">
              <div className="rec-header">
                <div className="rec-coin-title">
                  <img src={activeCoinObj.image} alt={activeCoinObj.name} className="rec-coin-icon" />
                  <h4>המלצת אנליסט עבור {activeCoinObj.name} ({activeCoinObj.symbol})</h4>
                </div>
                
                <div className={`rec-badge badge-${recommendation.recommendation.toLowerCase()}`}>
                  {recommendation.recommendation === 'BUY' && 'קנייה (BUY)'}
                  {recommendation.recommendation === 'SELL' && 'מכירה (SELL)'}
                  {recommendation.recommendation === 'HOLD' && 'החזקה (HOLD)'}
                </div>
              </div>

              <div className="rec-divider"></div>

              <div className="rec-body">
                <h5>ניתוח שוק והסבר:</h5>
                <p className="rec-reason">{recommendation.reason}</p>
              </div>

              <div className="rec-footer-disclaimer">
                <p>
                  * אזהרה: ייעוץ זה מופק על ידי מערכת מבוססת בינה מלאכותית ואינו מהווה המלצה פיננסית רשמית או ייעוץ השקעות. פעילות במסחר במטבעות קריפטוגרפיים כרוכה בסיכון גבוה להפסד כספי.
                </p>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default AIRecommendationPage;
