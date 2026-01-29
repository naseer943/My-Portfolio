// src/main.jsx
import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import Preloader from './components/Preloader.jsx'; // Import Preloader
import './index.css';


const Main = () => {
  // State to track whether the preloader is still active
  const [isLoading, setIsLoading] = useState(true);

  // Callback function that will be called by the Preloader when the animation is finished
  const handlePreloaderFinished = () => {
    setIsLoading(false);
  };

  return (
    <>
      {/* Conditionally render Preloader or App based on 'isLoading' state. */}
      {isLoading ? (
        <Preloader onFinished={handlePreloaderFinished} />
      ) : (
        <App />
      )}
    </>
  );
};

// Render Main component into the DOM
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Main />
  </React.StrictMode>,
);
