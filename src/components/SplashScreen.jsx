import React, { useState, useEffect } from 'react';

const GalaxySplashScreen = ({ onEnter }) => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // Generate random particles
    const newParticles = [];
    for (let i = 0; i < 20; i++) {
      newParticles.push({
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        delay: Math.random() * 6,
        duration: 3 + Math.random() * 6
      });
    }
    setParticles(newParticles);

    // Auto unmount after 2 seconds
    const timer = setTimeout(() => {
      if (onEnter) onEnter();
    }, 2000);

    return () => clearTimeout(timer);
  }, [onEnter]);

  const styles = {
    splashContainer: {
      position: 'fixed',
      width: '100vw',
      height: '100vh',
      top: 0,
      left: 0,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'radial-gradient(ellipse at center, #1a1a2e 0%, #16213e 25%, #0f0f23 50%, #000 100%)',
      overflow: 'hidden',
      fontFamily: 'sans-serif',
      color: '#fff',
      zIndex: 9999
    },
    particle: {
      position: 'absolute',
      width: '4px',
      height: '4px',
      background: 'rgba(255, 255, 255, 0.6)',
      borderRadius: '50%',
      animation: 'float 2s infinite ease-in-out'
    },
    mainContent: {
      zIndex: 10,
      textAlign: 'center'
    },
    title: {
      fontSize: '3rem',
      fontWeight: 800,
      marginBottom: '0.5rem'
    },
    subtitle: {
      fontSize: '1.2rem',
      fontWeight: 300,
      opacity: 0.8
    }
  };

  const keyframes = `
    @keyframes float {
      0%, 100% { transform: translateY(0px); opacity: 0.5; }
      50% { transform: translateY(-20px); opacity: 1; }
    }
  `;

  return (
    <>
      <style>{keyframes}</style>
      <div style={styles.splashContainer}>
        <div style={styles.mainContent}>
          <h1 style={styles.title}>Personal Galaxy</h1>
          <p style={styles.subtitle}>Everything You Will Need</p>
        </div>

        {particles.map((p) => (
          <div
            key={p.id}
            style={{
              ...styles.particle,
              top: `${p.top}%`,
              left: `${p.left}%`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`
            }}
          />
        ))}
      </div>
    </>
  );
};

export default GalaxySplashScreen;
