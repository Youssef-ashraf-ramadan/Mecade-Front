import React, { useState, useEffect } from 'react';
import styles from './Loader.module.css';

const Loader = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if loader was shown before using sessionStorage
    const hasShownLoader = sessionStorage.getItem('hasShownLoader');
    
    if (!hasShownLoader) {
      setIsVisible(true);
      
      // Hide loader after 3 seconds
      const timer = setTimeout(() => {
        setIsVisible(false);
        sessionStorage.setItem('hasShownLoader', 'true');
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, []);

  if (!isVisible) return null;

  return (
    <div className={styles.loaderOverlay}>
      <div className={styles.loaderContainer}>
        {/* Game Controller Animation */}
        <div className={styles.gameController}>
          <div className={styles.controllerBody}>
            <div className={styles.dPad}>
              <div className={styles.dPadUp}></div>
              <div className={styles.dPadDown}></div>
              <div className={styles.dPadLeft}></div>
              <div className={styles.dPadRight}></div>
            </div>
            <div className={styles.buttons}>
              <div className={styles.buttonA}></div>
              <div className={styles.buttonB}></div>
              <div className={styles.buttonX}></div>
              <div className={styles.buttonY}></div>
            </div>
          </div>
          <div className={styles.controllerGrip}></div>
          <div className={styles.controllerGrip}></div>
        </div>

        {/* Floating Game Elements */}
        <div className={styles.floatingElements}>
          <div className={styles.floatingIcon}>🎮</div>
          <div className={styles.floatingIcon}>🕹️</div>
          <div className={styles.floatingIcon}>🎯</div>
          <div className={styles.floatingIcon}>🎲</div>
          <div className={styles.floatingIcon}>🃏</div>
        </div>

        {/* Loading Text */}
        <div className={styles.loadingText}>
          <h2 className={styles.title}>MeCarde</h2>
          <p className={styles.subtitle}>جاري تحميل أفضل الألعاب...</p>
          <div className={styles.progressBar}>
            <div className={styles.progressFill}></div>
          </div>
        </div>

        {/* Background Particles */}
        <div className={styles.particles}>
          {[...Array(20)].map((_, i) => (
            <div key={i} className={styles.particle}></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Loader;
