import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="loader-container">
      <div className="glow-spinner"></div>
      <span className="loader-text">טוען נתונים מהגלקסיה...</span>
    </div>
  );
};

export default Loader;
