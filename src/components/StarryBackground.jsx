import React, { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

const StarryBackground = () => {
  const canvasRef = useRef(null);
  const { isDark } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let stars = [];
    const numStars = isDark ? 600 : 200; // Fewer particles in light mode

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resize);
    resize();

    // Init stars
    stars = [];
    for (let i = 0; i < numStars; i++) {
      stars.push({
        x: Math.random() * canvas.width - canvas.width / 2,
        y: Math.random() * canvas.height - canvas.height / 2,
        z: Math.random() * canvas.width
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      const particleColor = isDark ? '255, 255, 255' : '0, 100, 200'; // White for dark, blue for light

      for (let i = 0; i < numStars; i++) {
        const star = stars[i];

        // Move stars closer
        star.z -= 0.5; // Speed

        if (star.z <= 0) {
          star.x = Math.random() * canvas.width - cx;
          star.y = Math.random() * canvas.height - cy;
          star.z = canvas.width;
        }

        // Perspective projection
        const px = cx + (star.x / star.z) * canvas.width;
        const py = cy + (star.y / star.z) * canvas.width;

        // Size based on depth
        const s = Math.max(0.1, (1 - star.z / canvas.width) * 2.5);

        // Alpha fade out when far
        const alpha = (1 - (star.z / canvas.width)) * (isDark ? 1 : 0.3);

        ctx.fillStyle = `rgba(${particleColor}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(px, py, s, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isDark]); // Re-run effect when theme changes

  return (
    <div className={`absolute inset-0 z-[-1] overflow-hidden transition-colors duration-1000 ${isDark ? 'bg-[#030305]' : 'bg-gradient-to-b from-[#e0f2fe] to-[#f8fafc]'}`}>
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      
      {/* Glowing Planet Horizon */}
      <div 
        className="absolute w-[200vw] h-[60vh] left-1/2 -translate-x-1/2 rounded-[50%] transition-all duration-1000"
        style={{
          bottom: '-45vh',
          background: isDark ? '#030305' : '#ffffff',
          boxShadow: isDark 
            ? '0 -15px 120px 40px rgba(255, 60, 40, 0.25), 0 -2px 15px 2px rgba(255, 255, 255, 0.6), inset 0 10px 50px rgba(0,0,0,1)'
            : '0 -20px 150px 20px rgba(56, 189, 248, 0.2), 0 -2px 20px rgba(0,0,0,0.05)',
          borderTop: isDark ? '1px solid rgba(255, 255, 255, 0.4)' : '1px solid rgba(0, 0, 0, 0.05)'
        }}
      />
    </div>
  );
};

export default StarryBackground;

