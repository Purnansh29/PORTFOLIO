import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import profileImg from '../assets/profile.jpg';

const IntroAnimation = ({ onComplete }) => {
  const [phase, setPhase] = useState('enter'); // 'enter' | 'hold' | 'exit'
  const canvasRef = useRef(null);
  const animFrameRef = useRef(null);

  // Particle canvas effect (glowing ember/lava streaks)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 80 }, () => createParticle(canvas));

    function createParticle(canvas) {
      return {
        x: Math.random() * canvas.width,
        y: canvas.height + Math.random() * 200,
        vx: (Math.random() - 0.5) * 0.6,
        vy: -(Math.random() * 1.5 + 0.5),
        size: Math.random() * 3 + 1,
        alpha: Math.random(),
        life: Math.random(),
        decay: Math.random() * 0.005 + 0.002,
        color: Math.random() > 0.4 ? '#ff4500' : Math.random() > 0.5 ? '#ff6a00' : '#fff',
      };
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Ambient red glow at bottom
      const grad = ctx.createRadialGradient(
        canvas.width / 2, canvas.height, 0,
        canvas.width / 2, canvas.height, canvas.height * 0.7
      );
      grad.addColorStop(0, 'rgba(255, 60, 0, 0.25)');
      grad.addColorStop(0.5, 'rgba(180, 20, 0, 0.08)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw particles
      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.decay;
        p.alpha = p.life;

        if (p.life <= 0) {
          particles[i] = createParticle(canvas);
          return;
        }

        ctx.save();
        ctx.globalAlpha = Math.min(p.alpha, 0.9);
        ctx.shadowBlur = 12;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.restore();

        // Draw trailing streak
        ctx.save();
        ctx.globalAlpha = p.alpha * 0.3;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.size * 0.5;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx * 12, p.y - p.vy * 12);
        ctx.stroke();
        ctx.restore();
      });

      animFrameRef.current = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  // Animation phases timeline
  useEffect(() => {
    // Phase 1: Name enters (0 - 1.2s handled by framer)
    // Phase 2: Hold (1.2s - 2.5s)
    // Phase 3: Exit sweep upwards (2.5s - 3.8s)
    const holdTimer = setTimeout(() => setPhase('exit'), 2600);
    const completeTimer = setTimeout(() => onComplete(), 4000);

    return () => {
      clearTimeout(holdTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  // Staggered letter animation for "PURNANSH"
  const name = 'PURNANSH';
  const letters = name.split('');

  const containerVariants = {
    exit: {
      y: '-100%',
      transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] },
    },
  };

  const letterVariants = {
    hidden: { y: 120, opacity: 0 },
    visible: (i) => ({
      y: 0,
      opacity: 1,
      transition: {
        delay: i * 0.06 + 0.2,
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
    exit: (i) => ({
      y: -80,
      opacity: 0,
      transition: {
        delay: i * 0.03,
        duration: 0.5,
        ease: [0.76, 0, 0.24, 1],
      },
    }),
  };

  const subtitleVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { delay: 0.9, duration: 0.6, ease: 'easeOut' },
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: { duration: 0.4 },
    },
  };

  // Horizontal glow line
  const lineVariants = {
    hidden: { scaleX: 0, opacity: 0 },
    visible: {
      scaleX: 1,
      opacity: 1,
      transition: { delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
    exit: {
      scaleX: 0,
      opacity: 0,
      transition: { duration: 0.3 },
    },
  };

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black overflow-hidden"
          variants={containerVariants}
          animate={phase === 'exit' ? 'exit' : undefined}
        >
          {/* Blurred Background Image */}
          <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            animate={phase === 'exit' ? { opacity: 0, scale: 1.2 } : { opacity: 0.6, scale: 1 }}
            transition={{ duration: 2.5, ease: "easeOut" }}
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: `url(${profileImg})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center 30%',
              filter: 'blur(8px) brightness(0.7) contrast(1.1)',
            }}
          />

          {/* Particle Canvas */}
          <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

          {/* Subtle dark vignette overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.7) 100%)',
            }}
          />

          {/* Content */}
          <div className="relative z-10 text-center select-none px-4">
            {/* Main Name */}
            <div className="overflow-hidden flex items-center justify-center flex-wrap gap-x-1 md:gap-x-2">
              {letters.map((letter, i) => (
                <motion.span
                  key={i}
                  custom={i}
                  initial="hidden"
                  animate={phase === 'exit' ? 'exit' : 'visible'}
                  variants={letterVariants}
                  className="inline-block font-black uppercase tracking-tighter leading-none"
                  style={{
                    fontFamily: "'Outfit', sans-serif",
                    fontSize: 'clamp(4rem, 14vw, 14rem)',
                    color: '#ffffff',
                    textShadow:
                      '0 0 40px rgba(255,80,0,0.4), 0 0 80px rgba(255,40,0,0.2)',
                    WebkitTextStroke: '1px rgba(255,120,50,0.15)',
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            {/* Glowing divider line */}
            <motion.div
              initial="hidden"
              animate={phase === 'exit' ? 'exit' : 'visible'}
              variants={lineVariants}
              className="mx-auto my-4 md:my-6"
              style={{
                height: '2px',
                width: '60%',
                background:
                  'linear-gradient(90deg, transparent, #ff4500, #ff6a00, #ff4500, transparent)',
                boxShadow: '0 0 20px rgba(255, 100, 0, 0.8), 0 0 40px rgba(255, 60, 0, 0.4)',
                transformOrigin: 'center',
              }}
            />

            {/* Subtitle */}
            <motion.p
              initial="hidden"
              animate={phase === 'exit' ? 'exit' : 'visible'}
              variants={subtitleVariants}
              className="text-base md:text-lg tracking-[0.35em] uppercase"
              style={{
                fontFamily: "'Inter', sans-serif",
                color: 'rgba(255,255,255,0.5)',
                letterSpacing: '0.35em',
              }}
            >
              Software Developer &nbsp;·&nbsp; Portfolio
            </motion.p>
          </div>

          {/* Bottom edge glow */}
          <div
            className="absolute bottom-0 left-0 right-0 pointer-events-none"
            style={{
              height: '200px',
              background:
                'linear-gradient(to top, rgba(255, 50, 0, 0.2), transparent)',
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default IntroAnimation;
