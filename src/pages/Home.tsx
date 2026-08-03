import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../store';
import { setCoins, setError, setLoading } from '../store/coinsSlice';
import { fetchTopCoins } from '../services/coingecko';
import ParallaxHeader from '../components/ParallaxHeader';
import CoinGrid from '../components/CoinGrid';
import Loader from '../components/Loader';
import LimitDialog from '../components/LimitDialog';

const Home: React.FC = () => {
  const dispatch = useDispatch();
  const { coins, loading } = useSelector((state: RootState) => state.coins);

  useEffect(() => {
    const loadCoins = async () => {
      if (coins.length > 0) return; // Prevent double fetching if already in Redux
      
      dispatch(setLoading(true));
      try {
        const data = await fetchTopCoins();
        dispatch(setCoins(data));
      } catch (error) {
        dispatch(setError('שגיאה בחיבור לשרת CoinGecko. אנא נסה שוב מאוחר יותר.'));
      }
    };

    loadCoins();
  }, [dispatch, coins.length]);

  return (
    <div className="page-home fade-in">
      <ParallaxHeader />
      
      <main className="main-content">
        <div className="section-title-wrapper">
          <h2 className="section-title">שוק המטבעות הדיגיטליים</h2>
          <p className="section-desc">
        סמן/י את המטבעות המועדפים עליך כדי לצפות בדוחות בזמן אמת ולקבל המלצות מבוססות בינה מלאכותית
          </p>
          <p className="section-desc"> (שים לב כי לצורך יציבות המערכת נתוני המטבעות יעודנו כל 10 דק׳) </p>
        </div>

        {loading && coins.length === 0 ? (
          <Loader />
        ) : (
          <CoinGrid />
        )}
      </main>

      <LimitDialog />
    </div>
  );
};

export default Home;
