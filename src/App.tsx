import React from 'react';
import { Provider, useSelector } from 'react-redux';
import { store } from './store';
import type { RootState } from './store';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Reports from './pages/Reports';
import AIRecommendationPage from './pages/AIRecommendation';
import About from './pages/About';
import './App.css';

const AppContent: React.FC = () => {
  const activeTab = useSelector((state: RootState) => state.coins.activeTab);

  return (
    <div className="app-layout">
      {/* Sleek top navigation */}
      <Navbar />

      {/* Main Tab View wrapper */}
      <div className="tab-viewport">
        {activeTab === 'home' && <Home />}
        {activeTab === 'reports' && <Reports />}
        {activeTab === 'ai' && <AIRecommendationPage />}
        {activeTab === 'about' && <About />}
      </div>

      <footer className="app-footer">
        <p>© כל הזכויות שמורות ליהודה חכמוב </p>
        <p className="student-sig">  פותח ביולי 2026 במסגרת פרויקט להגשה בקורס פיתוח   Full Stack - ג׳ון ברייס </p>
      </footer>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
};

export default App;
