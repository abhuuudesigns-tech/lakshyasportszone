import { useEffect, useRef, useState, useMemo } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';

// Sports Equipment SVGs
function SoccerBall({ className = '', style = {} }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style}>
      <defs>
        <radialGradient id="soccerGradient" cx="30%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#d0d0d0" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="48" fill="url(#soccerGradient)" stroke="#999" strokeWidth="1"/>
      <polygon points="50,15 60,25 56,38 44,38 40,25" fill="#1a1a1a"/>
      <polygon points="22,35 32,25 42,32 38,45 26,45" fill="#1a1a1a"/>
      <polygon points="78,35 68,25 58,32 62,45 74,45" fill="#1a1a1a"/>
      <polygon points="30,70 38,58 50,58 50,72 38,78" fill="#1a1a1a"/>
      <polygon points="70,70 62,58 50,58 50,72 62,78" fill="#1a1a1a"/>
    </svg>
  );
}

function CricketBat({ className = '', style = {} }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 50 120" className={className} style={style}>
      <defs>
        <linearGradient id="batGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#c4956a" />
          <stop offset="50%" stopColor="#e8d5b7" />
          <stop offset="100%" stopColor="#c4956a" />
        </linearGradient>
      </defs>
      <rect x="21" y="0" width="8" height="28" fill="#5D3A1A" rx="2"/>
      <rect x="19" y="25" width="12" height="8" fill="#3d2a1a" rx="1"/>
      <path d="M14 33 L36 33 L40 105 Q40 118 25 118 Q10 118 10 105 L14 33" fill="url(#batGrad)" stroke="#b8956a" strokeWidth="1"/>
      <line x1="25" y1="40" x2="25" y2="110" stroke="#d4c4a8" strokeWidth="0.5" opacity="0.5"/>
    </svg>
  );
}

function TennisBall({ className = '', style = {} }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style}>
      <defs>
        <radialGradient id="tennisGrad" cx="30%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#dcff00" />
          <stop offset="100%" stopColor="#a8c000" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="46" fill="url(#tennisGrad)"/>
      <path d="M12 30 Q50 50 12 70" fill="none" stroke="#fff" strokeWidth="4" opacity="0.9"/>
      <path d="M88 30 Q50 50 88 70" fill="none" stroke="#fff" strokeWidth="4" opacity="0.9"/>
    </svg>
  );
}

function Basketball({ className = '', style = {} }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style}>
      <defs>
        <radialGradient id="basketGrad" cx="30%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ff7b00" />
          <stop offset="100%" stopColor="#cc4400" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="46" fill="url(#basketGrad)"/>
      <line x1="4" y1="50" x2="96" y2="50" stroke="#1a1a1a" strokeWidth="2"/>
      <line x1="50" y1="4" x2="50" y2="96" stroke="#1a1a1a" strokeWidth="2"/>
      <path d="M15 18 Q50 35 85 18" fill="none" stroke="#1a1a1a" strokeWidth="2"/>
      <path d="M15 82 Q50 65 85 82" fill="none" stroke="#1a1a1a" strokeWidth="2"/>
    </svg>
  );
}

function Shuttlecock({ className = '', style = {} }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 50 80" className={className} style={style}>
      <ellipse cx="25" cy="68" rx="10" ry="9" fill="#f5f5dc" stroke="#d4c4a8" strokeWidth="1"/>
      <path d="M25 58 L8 8 L16 12 L25 55" fill="#fff" stroke="#ddd" strokeWidth="0.5"/>
      <path d="M25 58 L18 5 L25 10 L25 55" fill="#fff" stroke="#ddd" strokeWidth="0.5"/>
      <path d="M25 58 L32 5 L25 10 L25 55" fill="#fff" stroke="#ddd" strokeWidth="0.5"/>
      <path d="M25 58 L42 8 L34 12 L25 55" fill="#fff" stroke="#ddd" strokeWidth="0.5"/>
    </svg>
  );
}

function TennisRacket({ className = '', style = {} }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 60 120" className={className} style={style}>
      <rect x="26" y="75" width="8" height="42" fill="#222" rx="2"/>
      <rect x="24" y="70" width="12" height="8" fill="#1a1a1a" rx="1"/>
      <ellipse cx="30" cy="38" rx="26" ry="36" fill="none" stroke="#333" strokeWidth="3"/>
      <ellipse cx="30" cy="38" rx="22" ry="32" fill="none" stroke="#666" strokeWidth="1"/>
      {[14, 22, 30, 38, 46].map((x, i) => (
        <line key={`v${i}`} x1={x} y1="8" x2={x} y2="68" stroke="#888" strokeWidth="0.8"/>
      ))}
      {[12, 22, 32, 42, 52, 62].map((y, i) => (
        <line key={`h${i}`} x1="6" y1={y} x2="54" y2={y} stroke="#888" strokeWidth="0.8"/>
      ))}
    </svg>
  );
}

function BadmintonRacket({ className = '', style = {} }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 80 180" className={className} style={style}>
      <defs>
        <linearGradient id="racketHandleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1a1a1a" />
          <stop offset="50%" stopColor="#444" />
          <stop offset="100%" stopColor="#1a1a1a" />
        </linearGradient>
      </defs>
      {/* Handle */}
      <rect x="35" y="110" width="10" height="65" fill="url(#racketHandleGrad)" rx="3"/>
      {/* Shaft */}
      <rect x="38" y="70" width="4" height="45" fill="#666"/>
      {/* Head Frame */}
      <ellipse cx="40" cy="40" rx="32" ry="38" fill="none" stroke="#333" strokeWidth="4"/>
      {/* Strings vertical */}
      {[20, 28, 36, 44, 52, 60].map((x, i) => (
        <line key={`v${i}`} x1={x} y1="8" x2={x} y2="72" stroke="#ccc" strokeWidth="0.5"/>
      ))}
      {/* Strings horizontal */}
      {[10, 20, 30, 40, 50, 60, 70].map((y, i) => (
        <line key={`h${i}`} x1="10" y1={y} x2="70" y2={y} stroke="#ccc" strokeWidth="0.5"/>
      ))}
    </svg>
  );
}

function Dumbbell({ className = '', style = {} }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 120 50" className={className} style={style}>
      <rect x="40" y="20" width="40" height="10" fill="#444" rx="2"/>
      <rect x="8" y="10" width="12" height="30" fill="#333" rx="2"/>
      <rect x="20" y="15" width="8" height="20" fill="#555" rx="1"/>
      <rect x="100" y="10" width="12" height="30" fill="#333" rx="2"/>
      <rect x="92" y="15" width="8" height="20" fill="#555" rx="1"/>
      <rect x="28" y="22" width="12" height="6" fill="#666"/>
      <rect x="80" y="22" width="12" height="6" fill="#666"/>
    </svg>
  );
}

// Custom Cursor with changing sports equipment
function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [currentEquipment, setCurrentEquipment] = useState(0);

  const equipment = [
    SoccerBall,
    CricketBat,
    TennisBall,
    Basketball,
    Shuttlecock,
    TennisRacket,
  ];

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactiveElement = target.closest('button, a, [data-hover]');
      setIsHovering(!!interactiveElement);
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  // Change equipment every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentEquipment((prev) => (prev + 1) % equipment.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [equipment.length]);

  const CurrentIcon = equipment[currentEquipment];

  return (
    <>
      {/* Main cursor with sports equipment */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        animate={{
          x: mousePosition.x - 20,
          y: mousePosition.y - 20,
          scale: isHovering ? 1.5 : 1,
          rotate: isHovering ? 15 : 0,
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 28 }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentEquipment}
            initial={{ scale: 0, rotate: -180, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            exit={{ scale: 0, rotate: 180, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-10 h-10"
          >
            <CurrentIcon className="w-full h-full drop-shadow-lg" />
          </motion.div>
        </AnimatePresence>
      </motion.div>
      
      {/* Trailing ring */}
      <motion.div
        className="fixed top-0 left-0 w-16 h-16 rounded-full border border-white/20 pointer-events-none z-[9998]"
        animate={{
          x: mousePosition.x - 32,
          y: mousePosition.y - 32,
          scale: isHovering ? 1.5 : 1,
          opacity: isHovering ? 0.5 : 0.2,
        }}
        transition={{ type: 'spring', stiffness: 150, damping: 15 }}
      />
    </>
  );
}

// Epic Badminton Smash Scroll Animation - Professional & Interactive
function BadmintonSmashAnimation() {
  const { scrollYProgress } = useScroll();
  const [hasSmashed, setHasSmashed] = useState(false);
  
  // Track smash moment for screen shake
  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      if (v > 0.18 && v < 0.22 && !hasSmashed) {
        setHasSmashed(true);
        setTimeout(() => setHasSmashed(false), 300);
      }
    });
  }, [scrollYProgress, hasSmashed]);
  
  // Racket swing animation - BIGGER and more dramatic
  const racketRotate = useTransform(scrollYProgress, [0, 0.08, 0.15, 0.18, 0.22], [60, 60, 30, -45, -80]);
  const racketX = useTransform(scrollYProgress, [0, 0.12, 0.18, 0.25], ['15%', '40%', '50%', '55%']);
  const racketY = useTransform(scrollYProgress, [0, 0.08, 0.15, 0.18, 0.25], ['70%', '55%', '40%', '35%', '30%']);
  const racketOpacity = useTransform(scrollYProgress, [0, 0.03, 0.28, 0.38], [0, 1, 1, 0]);
  const racketScale = useTransform(scrollYProgress, [0, 0.15, 0.18, 0.22], [1.2, 1.4, 1.8, 1.5]);
  
  // Shuttlecock animation - starts floating, gets SMASHED
  const shuttlecockX = useTransform(scrollYProgress, [0, 0.15, 0.18, 0.25, 0.4, 0.55], ['52%', '52%', '55%', '70%', '95%', '130%']);
  const shuttlecockY = useTransform(scrollYProgress, [0, 0.15, 0.18, 0.25, 0.4, 0.55], ['8%', '30%', '35%', '55%', '85%', '130%']);
  const shuttlecockRotate = useTransform(scrollYProgress, [0, 0.18, 0.55], [180, 180, 720]);
  const shuttlecockOpacity = useTransform(scrollYProgress, [0, 0.03, 0.5, 0.58], [0, 1, 1, 0]);
  const shuttlecockScale = useTransform(scrollYProgress, [0.15, 0.18, 0.22, 0.35], [1.2, 1.8, 2.5, 1.5]);
  
  // SMASH text animation
  const smashTextOpacity = useTransform(scrollYProgress, [0.16, 0.18, 0.22, 0.28], [0, 1, 1, 0]);
  const smashTextScale = useTransform(scrollYProgress, [0.16, 0.18, 0.22], [0.5, 1.2, 1.5]);
  const smashTextY = useTransform(scrollYProgress, [0.16, 0.28], ['0%', '-30%']);
  
  // Multiple impact rings
  const impactScale1 = useTransform(scrollYProgress, [0.17, 0.19, 0.26], [0, 2, 3]);
  const impactScale2 = useTransform(scrollYProgress, [0.18, 0.20, 0.27], [0, 2.5, 4]);
  const impactScale3 = useTransform(scrollYProgress, [0.19, 0.21, 0.28], [0, 3, 5]);
  const impactOpacity = useTransform(scrollYProgress, [0.17, 0.19, 0.26], [0, 0.9, 0]);
  const impactOpacity2 = useTransform(scrollYProgress, [0.18, 0.20, 0.27], [0, 0.6, 0]);
  const impactOpacity3 = useTransform(scrollYProgress, [0.19, 0.21, 0.28], [0, 0.4, 0]);
  
  // Speed lines
  const speedLinesOpacity = useTransform(scrollYProgress, [0.18, 0.2, 0.35, 0.45], [0, 1, 1, 0]);
  const speedLinesX = useTransform(scrollYProgress, [0.18, 0.45], ['0%', '50%']);
  
  // Flash effect
  const flashOpacity = useTransform(scrollYProgress, [0.175, 0.185, 0.21], [0, 0.3, 0]);
  
  // Particles
  const particleProgress = useTransform(scrollYProgress, [0.18, 0.4], [0, 1]);

  return (
    <>
      {/* Screen shake wrapper */}
      <motion.div 
        className="fixed inset-0 pointer-events-none z-30"
        animate={hasSmashed ? { x: [0, -10, 10, -5, 5, 0], y: [0, 5, -5, 3, -3, 0] } : {}}
        transition={{ duration: 0.3 }}
      >
        {/* Full screen flash on impact */}
        <motion.div
          className="absolute inset-0 bg-white"
          style={{ opacity: flashOpacity }}
        />
        
        {/* Speed Lines Background */}
        <motion.div
          className="absolute inset-0 overflow-hidden"
          style={{ opacity: speedLinesOpacity }}
        >
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute h-[2px] bg-gradient-to-r from-transparent via-white to-transparent"
              style={{
                top: `${10 + (i * 4)}%`,
                left: '-20%',
                right: '-20%',
                x: speedLinesX,
                opacity: 0.3 + (i % 3) * 0.2,
                rotate: 35,
              }}
            />
          ))}
        </motion.div>

        {/* SMASH Text */}
        <motion.div
          className="absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2"
          style={{
            opacity: smashTextOpacity,
            scale: smashTextScale,
            y: smashTextY,
          }}
        >
          <h2 className="text-6xl md:text-9xl lg:text-[12rem] font-black text-white tracking-tighter select-none"
            style={{
              textShadow: '0 0 60px rgba(255,255,255,0.5), 0 0 120px rgba(255,255,255,0.3)',
            }}
          >
            SMASH!
          </h2>
        </motion.div>

        {/* Badminton Racket - MUCH BIGGER */}
        <motion.div
          className="absolute w-48 h-96 md:w-72 md:h-[500px] lg:w-80 lg:h-[550px]"
          style={{
            left: racketX,
            top: racketY,
            rotate: racketRotate,
            opacity: racketOpacity,
            scale: racketScale,
            translateX: '-50%',
            translateY: '-50%',
            filter: 'drop-shadow(0 0 30px rgba(255,255,255,0.3))',
          }}
        >
          <BadmintonRacket className="w-full h-full" />
        </motion.div>
        
        {/* Shuttlecock - BIGGER with glow */}
        <motion.div
          className="absolute w-20 h-32 md:w-28 md:h-44 lg:w-32 lg:h-52"
          style={{
            left: shuttlecockX,
            top: shuttlecockY,
            rotate: shuttlecockRotate,
            opacity: shuttlecockOpacity,
            scale: shuttlecockScale,
            translateX: '-50%',
            translateY: '-50%',
            filter: 'drop-shadow(0 0 20px rgba(255,255,255,0.5))',
          }}
        >
          <Shuttlecock className="w-full h-full" />
        </motion.div>
        
        {/* Multiple Impact Rings */}
        <motion.div
          className="absolute w-32 h-32 md:w-48 md:h-48 rounded-full border-4 border-white"
          style={{
            left: '54%',
            top: '34%',
            scale: impactScale1,
            opacity: impactOpacity,
            translateX: '-50%',
            translateY: '-50%',
          }}
        />
        <motion.div
          className="absolute w-32 h-32 md:w-48 md:h-48 rounded-full border-2 border-white"
          style={{
            left: '54%',
            top: '34%',
            scale: impactScale2,
            opacity: impactOpacity2,
            translateX: '-50%',
            translateY: '-50%',
          }}
        />
        <motion.div
          className="absolute w-32 h-32 md:w-48 md:h-48 rounded-full border border-white"
          style={{
            left: '54%',
            top: '34%',
            scale: impactScale3,
            opacity: impactOpacity3,
            translateX: '-50%',
            translateY: '-50%',
          }}
        />
        
        {/* Impact Core Glow */}
        <motion.div
          className="absolute w-24 h-24 md:w-40 md:h-40 rounded-full bg-white blur-xl"
          style={{
            left: '54%',
            top: '34%',
            scale: useTransform(scrollYProgress, [0.17, 0.19, 0.24], [0, 1, 0]),
            opacity: useTransform(scrollYProgress, [0.17, 0.19, 0.24], [0, 0.8, 0]),
            translateX: '-50%',
            translateY: '-50%',
          }}
        />
        
        {/* Particle Explosion */}
        {[...Array(12)].map((_, i) => {
          const angle = (i / 12) * Math.PI * 2 + Math.PI / 4;
          const distance = 150 + (i % 3) * 80;
          return (
            <motion.div
              key={i}
              className="absolute w-2 h-2 md:w-3 md:h-3 bg-white rounded-full"
              style={{
                left: '54%',
                top: '34%',
                x: useTransform(particleProgress, [0, 1], [0, Math.cos(angle) * distance]),
                y: useTransform(particleProgress, [0, 1], [0, Math.sin(angle) * distance]),
                opacity: useTransform(scrollYProgress, [0.18, 0.2, 0.35, 0.4], [0, 1, 0.5, 0]),
                scale: useTransform(scrollYProgress, [0.18, 0.2, 0.4], [0, 1, 0]),
              }}
            />
          );
        })}
        
        {/* Motion Trail for Shuttlecock */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={`trail-${i}`}
            className="absolute w-12 h-20 md:w-16 md:h-28 opacity-20"
            style={{
              left: useTransform(scrollYProgress, 
                [0.18, 0.25, 0.4, 0.55], 
                ['52%', `${60 - i * 5}%`, `${85 - i * 8}%`, `${120 - i * 10}%`]
              ),
              top: useTransform(scrollYProgress, 
                [0.18, 0.25, 0.4, 0.55], 
                ['32%', `${48 - i * 4}%`, `${75 - i * 6}%`, `${110 - i * 8}%`]
              ),
              rotate: useTransform(scrollYProgress, [0.18, 0.55], [180, 720 - i * 50]),
              opacity: useTransform(scrollYProgress, [0.2, 0.22, 0.4, 0.5], [0, 0.3 - i * 0.05, 0.2 - i * 0.03, 0]),
              scale: 1 - i * 0.15,
              translateX: '-50%',
              translateY: '-50%',
            }}
          >
            <Shuttlecock className="w-full h-full" />
          </motion.div>
        ))}
      </motion.div>
      
      {/* Progress indicator */}
      <motion.div
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-2"
        style={{
          opacity: useTransform(scrollYProgress, [0, 0.02, 0.15, 0.2], [0, 1, 1, 0]),
        }}
      >
        <span className="text-white/40 text-xs tracking-[0.3em] uppercase">Keep Scrolling</span>
        <div className="w-32 h-1 bg-white/10 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-white rounded-full"
            style={{ 
              width: useTransform(scrollYProgress, [0, 0.18], ['0%', '100%'])
            }}
          />
        </div>
      </motion.div>
    </>
  );
}

// Floating Equipment Component - More visible
function FloatingEquipment() {
  const { scrollY } = useScroll();
  
  const heroEquipment = useMemo(() => [
    { Component: CricketBat, x: '3%', y: '20%', size: 'w-28 md:w-44', rotation: -20, speed: 0.3, opacity: 0.25 },
    { Component: TennisBall, x: '88%', y: '15%', size: 'w-20 md:w-32', rotation: 0, speed: 0.5, opacity: 0.3 },
    { Component: Basketball, x: '6%', y: '65%', size: 'w-24 md:w-36', rotation: 15, speed: 0.4, opacity: 0.2 },
    { Component: TennisRacket, x: '80%', y: '75%', size: 'w-24 md:w-32', rotation: 35, speed: 0.35, opacity: 0.18 },
    { Component: SoccerBall, x: '12%', y: '85%', size: 'w-20 md:w-28', rotation: 0, speed: 0.45, opacity: 0.22 },
    { Component: Dumbbell, x: '75%', y: '90%', size: 'w-24 md:w-32', rotation: -10, speed: 0.3, opacity: 0.15 },
  ], []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {heroEquipment.map((item, index) => {
        const yTransform = useTransform(scrollY, [0, 3000], [0, -600 * item.speed]);
        const rotateTransform = useTransform(scrollY, [0, 3000], [item.rotation, item.rotation + 360 * item.speed]);
        
        return (
          <motion.div
            key={index}
            className={`absolute ${item.size}`}
            style={{ 
              left: item.x, 
              top: item.y,
              y: yTransform,
              rotate: rotateTransform,
              opacity: item.opacity,
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: item.opacity, scale: 1 }}
            transition={{ delay: 0.5 + index * 0.15, duration: 1, ease: 'easeOut' }}
          >
            <item.Component className="w-full h-full" />
          </motion.div>
        );
      })}
    </div>
  );
}

// Hero Section - Stable title with dynamic background
function HeroSection() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <motion.section
      style={{ opacity }}
      className="h-[200vh] relative bg-black"
    >
      {/* Sticky container for hero content */}
      <div className="sticky top-0 h-screen overflow-hidden flex items-center justify-center">
        {/* Animated Grid that moves with mouse */}
        <motion.div 
          className="absolute inset-0"
          style={{
            x: mousePos.x * 0.5,
            y: mousePos.y * 0.5,
          }}
        >
          <div 
            className="absolute inset-[-50px] opacity-[0.04]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)
              `,
              backgroundSize: '60px 60px',
            }}
          />
        </motion.div>

        {/* Radial gradient that follows mouse */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(circle at ${50 + mousePos.x}% ${50 + mousePos.y}%, rgba(255,255,255,0.03) 0%, transparent 50%)`,
          }}
        />

        {/* Main Content - STABLE */}
        <div className="relative z-20 text-center px-4">
          {/* Pre-title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mb-8"
          >
            <span className="text-white/40 text-xs md:text-sm tracking-[0.5em] uppercase font-light">
              Premium Sports Destination
            </span>
          </motion.div>

          {/* Main Title - STABLE */}
          <div className="overflow-hidden mb-2">
            <motion.h1
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1.2, delay: 0.5, ease: [0.25, 1, 0.5, 1] }}
              className="text-6xl md:text-9xl lg:text-[11rem] font-black text-white tracking-tighter leading-none"
            >
              LAKSHYA
            </motion.h1>
          </div>

          <div className="overflow-hidden mb-8">
            <motion.h1
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1.2, delay: 0.7, ease: [0.25, 1, 0.5, 1] }}
              className="text-4xl md:text-7xl lg:text-8xl font-black text-white tracking-tight leading-none"
            >
              SPORTZ ZONE
            </motion.h1>
          </div>

          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="flex items-center justify-center gap-6 mb-14"
          >
            <motion.div
              animate={{ scaleX: [0, 1, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="h-px w-16 md:w-24 bg-white/30 origin-left"
            />
            <span className="text-white/50 text-sm tracking-[0.4em] uppercase font-light">
              Noida, India
            </span>
            <motion.div
              animate={{ scaleX: [0, 1, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay: 2 }}
              className="h-px w-16 md:w-24 bg-white/30 origin-right"
            />
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="flex flex-col sm:flex-row gap-5 justify-center items-center"
          >
            <motion.a
              href="#about"
              data-hover
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-12 py-4 border border-white/40 text-white tracking-[0.3em] text-sm font-medium overflow-hidden"
            >
              <motion.span
                className="absolute inset-0 bg-white"
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.4 }}
              />
              <span className="relative z-10 group-hover:text-black transition-colors">
                EXPLORE
              </span>
            </motion.a>

            <motion.a
              href="tel:09811244113"
              data-hover
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-4 bg-white text-black tracking-[0.3em] text-sm font-medium hover:bg-white/90 transition-colors"
            >
              CALL NOW
            </motion.a>
          </motion.div>
        </div>

        {/* Scroll Indicator with smash instruction */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-3"
          >
            <motion.span 
              className="text-white/50 text-sm md:text-base tracking-[0.3em] uppercase font-medium"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Scroll to Smash
            </motion.span>
            <div className="flex items-center gap-3">
              <motion.div
                animate={{ scaleY: [1, 0.5, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1 h-8 bg-white/30 rounded-full"
              />
              <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
                <motion.div
                  animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="w-1.5 h-3 bg-white rounded-full"
                />
              </div>
              <motion.div
                animate={{ scaleY: [1, 0.5, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                className="w-1 h-8 bg-white/30 rounded-full"
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Animated Corner Lines */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute top-8 left-8 w-20 h-20 border-l-2 border-t-2 border-white/15"
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="absolute top-8 right-8 w-20 h-20 border-r-2 border-t-2 border-white/15"
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-8 left-8 w-20 h-20 border-l-2 border-b-2 border-white/15"
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="absolute bottom-8 right-8 w-20 h-20 border-r-2 border-b-2 border-white/15"
        />

        {/* Side text decorations */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute left-8 top-1/2 -translate-y-1/2 hidden lg:block"
        >
          <span className="text-white/10 text-xs tracking-[0.5em] uppercase font-medium writing-vertical">
            Since 2010
          </span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:block"
        >
          <span className="text-white/10 text-xs tracking-[0.5em] uppercase font-medium writing-vertical">
            Sector 12
          </span>
        </motion.div>
      </div>
    </motion.section>
  );
}

// About Section
function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [150, -150]);

  return (
    <section ref={ref} id="about" className="py-28 md:py-40 bg-white relative overflow-hidden">
      {/* Section floating equipment */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute -left-10 top-[20%] w-36 md:w-52 opacity-[0.12]"
      >
        <Basketball className="w-full h-full" />
      </motion.div>
      <motion.div 
        style={{ y: y2 }}
        className="absolute -right-5 top-[50%] w-32 md:w-44 opacity-[0.1]"
      >
        <CricketBat className="w-full h-full" />
      </motion.div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-black/30 text-sm tracking-[0.4em] uppercase mb-6 block font-medium">
              About Us
            </span>

            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-black mb-8 leading-[1.05]">
              Where Champions
              <br />
              <span className="text-black/25">Get Equipped</span>
            </h2>

            <p className="text-black/50 font-light leading-relaxed text-lg mb-12 max-w-lg">
              For over a decade, Lakshya Sportz Zone has been Noida's premier destination 
              for athletes. We curate only the finest equipment for those who demand excellence.
            </p>

            <div className="flex gap-16 md:gap-20">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <span className="text-5xl md:text-7xl font-black text-black block">431+</span>
                <p className="text-black/30 text-sm tracking-[0.2em] mt-2 font-medium">HAPPY ATHLETES</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <span className="text-5xl md:text-7xl font-black text-black block">4.0</span>
                <p className="text-black/30 text-sm tracking-[0.2em] mt-2 font-medium">STAR RATING</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Sports Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { name: 'CRICKET', Icon: CricketBat, tall: true },
              { name: 'FOOTBALL', Icon: SoccerBall, tall: false },
              { name: 'TENNIS', Icon: TennisRacket, tall: false },
              { name: 'BASKETBALL', Icon: Basketball, tall: true },
            ].map((sport, i) => (
              <motion.div
                key={sport.name}
                whileHover={{ scale: 1.03, y: -8 }}
                data-hover
                className={`bg-neutral-100 relative overflow-hidden flex flex-col items-center justify-center cursor-pointer group ${sport.tall ? 'aspect-[3/4]' : 'aspect-square'} ${i === 1 ? 'mt-8' : ''} ${i === 2 ? '-mt-8' : ''}`}
              >
                <motion.div
                  whileHover={{ rotate: 12, scale: 1.2 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="w-16 h-16 md:w-24 md:h-24 opacity-50 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <sport.Icon className="w-full h-full" />
                </motion.div>
                <motion.span 
                  className="absolute bottom-6 text-black/60 text-xs tracking-[0.25em] font-medium opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  {sport.name}
                </motion.span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Categories Section
function CategoriesSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);

  const categories = [
    { name: 'Cricket', icon: CricketBat },
    { name: 'Football', icon: SoccerBall },
    { name: 'Tennis', icon: TennisBall },
    { name: 'Basketball', icon: Basketball },
    { name: 'Badminton', icon: Shuttlecock },
  ];

  return (
    <section ref={containerRef} className="py-28 bg-black relative overflow-hidden">
      {/* Moving Text */}
      <motion.div
        style={{ x }}
        className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap pointer-events-none"
      >
        <span className="text-[10rem] md:text-[18rem] font-black text-white/[0.02] tracking-tighter">
          SPORTS SPORTS SPORTS
        </span>
      </motion.div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="text-white/30 text-sm tracking-[0.4em] uppercase font-medium">Our Sports</span>
          <h2 className="text-4xl md:text-6xl font-black text-white mt-4">What We Offer</h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -12, scale: 1.02 }}
              data-hover
              className="group aspect-square border border-white/10 p-6 flex flex-col items-center justify-center cursor-pointer hover:border-white/40 hover:bg-white/5 transition-all duration-500"
            >
              <motion.div
                whileHover={{ rotate: 15, scale: 1.25 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="w-12 h-12 md:w-16 md:h-16 mb-5 opacity-40 group-hover:opacity-100 transition-opacity duration-500"
              >
                <category.icon className="w-full h-full" />
              </motion.div>
              <h3 className="text-white text-xs md:text-sm tracking-[0.2em] font-medium group-hover:tracking-[0.3em] transition-all">
                {category.name.toUpperCase()}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Testimonials
function TestimonialsSection() {
  const testimonials = [
    { quote: "Good experience at the shop. They have variety of products.", author: "Atul Jangra" },
    { quote: "Great customer satisfaction by the owner. Professional service.", author: "Verified Customer" },
    { quote: "Good place to buy sports stuff. Quality products available.", author: "Local Athlete" },
  ];

  return (
    <section className="py-28 bg-neutral-50 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-black/30 text-sm tracking-[0.4em] uppercase font-medium">Testimonials</span>
          <h2 className="text-4xl md:text-6xl font-black text-black mt-4">What Athletes Say</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -8 }}
              className="p-8 bg-white border border-black/5 hover:shadow-xl transition-all duration-500"
            >
              <div className="flex gap-1.5 mb-6">
                {[...Array(5)].map((_, j) => (
                  <motion.div
                    key={j}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + j * 0.08 }}
                    className="w-2 h-2 bg-black"
                  />
                ))}
              </div>
              <p className="text-black/55 font-light text-lg leading-relaxed mb-6">"{t.quote}"</p>
              <p className="text-black font-bold tracking-wide text-sm">{t.author}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Epic Contact Section
function ContactSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  const rotate1 = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.2, 1]);

  const springConfig = { stiffness: 100, damping: 20 };
  const mouseX = useSpring(0, springConfig);
  const mouseY = useSpring(0, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left - rect.width / 2) / 30);
    mouseY.set((e.clientY - rect.top - rect.height / 2) / 30);
  };

  return (
    <section 
      ref={ref} 
      onMouseMove={handleMouseMove}
      className="min-h-screen bg-black relative overflow-hidden flex items-center py-28"
    >
      {/* Animated Background - Giant rotating equipment */}
      <motion.div 
        style={{ y: y1, rotate: rotate1, scale }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] md:w-[900px] md:h-[900px] opacity-[0.06]"
      >
        <SoccerBall className="w-full h-full" />
      </motion.div>

      {/* More floating equipment */}
      <motion.div 
        style={{ y: y2 }}
        className="absolute right-[5%] top-[10%] w-24 md:w-40 opacity-[0.2]"
      >
        <TennisBall className="w-full h-full" />
      </motion.div>
      <motion.div 
        style={{ y: y1 }}
        className="absolute left-[5%] top-[20%] w-20 md:w-36 opacity-[0.15]"
      >
        <CricketBat className="w-full h-full" />
      </motion.div>
      <motion.div 
        style={{ y: y2 }}
        className="absolute right-[10%] bottom-[15%] w-24 md:w-36 opacity-[0.18]"
      >
        <Basketball className="w-full h-full" />
      </motion.div>
      <motion.div 
        style={{ y: y1 }}
        className="absolute left-[10%] bottom-[20%] w-16 md:w-28 opacity-[0.15]"
      >
        <Shuttlecock className="w-full h-full" />
      </motion.div>
      <motion.div 
        style={{ y: y2 }}
        className="absolute right-[30%] top-[5%] w-20 md:w-32 opacity-[0.12]"
      >
        <TennisRacket className="w-full h-full" />
      </motion.div>
      <motion.div 
        style={{ y: y1 }}
        className="absolute left-[20%] top-[70%] w-28 md:w-44 opacity-[0.1]"
      >
        <Dumbbell className="w-full h-full" />
      </motion.div>

      {/* Grid Lines */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `
          linear-gradient(rgba(255,255,255,1) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)
        `,
        backgroundSize: '80px 80px',
      }} />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-white/30 text-sm tracking-[0.5em] uppercase font-medium mb-4 block">
              Visit Us
            </span>
            <h2 className="text-5xl md:text-7xl lg:text-9xl font-black text-white leading-none">
              LET'S CONNECT
            </h2>
          </motion.div>

          {/* Interactive Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {/* Phone Card */}
            <motion.a
              href="tel:09811244113"
              data-hover
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, y: -5 }}
              style={{ rotateX: mouseY, rotateY: mouseX, transformPerspective: 1000 }}
              className="group relative p-8 md:p-10 border border-white/10 bg-white/[0.02] backdrop-blur-sm overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              />
              <span className="text-white/30 text-xs tracking-[0.4em] uppercase font-medium block mb-3">
                Call Us
              </span>
              <span className="text-2xl md:text-4xl lg:text-5xl font-black text-white group-hover:text-white/80 transition-colors">
                098112 44113
              </span>
              <motion.div
                className="absolute bottom-4 right-4 w-10 h-10 border border-white/15 rounded-full flex items-center justify-center group-hover:border-white/40 group-hover:bg-white/10 transition-all"
                whileHover={{ scale: 1.15, rotate: 45 }}
              >
                <svg className="w-4 h-4 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </motion.div>
            </motion.a>

            {/* Location Card */}
            <motion.a
              href="https://maps.google.com/?q=N-194,+Block+N,+Sector+12,+Noida"
              target="_blank"
              data-hover
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, y: -5 }}
              style={{ rotateX: mouseY, rotateY: mouseX, transformPerspective: 1000 }}
              className="group relative p-8 md:p-10 border border-white/10 bg-white/[0.02] backdrop-blur-sm overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              />
              <span className="text-white/30 text-xs tracking-[0.4em] uppercase font-medium block mb-3">
                Visit Us
              </span>
              <span className="text-xl md:text-2xl font-bold text-white group-hover:text-white/80 transition-colors leading-relaxed block">
                N-194, Block N, Sector 12
                <br />
                Noida, UP 201301
              </span>
              <motion.div
                className="absolute bottom-4 right-4 w-10 h-10 border border-white/15 rounded-full flex items-center justify-center group-hover:border-white/40 group-hover:bg-white/10 transition-all"
                whileHover={{ scale: 1.15, rotate: 45 }}
              >
                <svg className="w-4 h-4 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </motion.div>
            </motion.a>
          </div>

          {/* Hours Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-10 md:p-12 border border-white/10 bg-white/[0.02] backdrop-blur-sm mb-12"
          >
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10">
              <span className="text-white/40 text-lg font-light tracking-wide">Opens Daily at</span>
              <span className="text-5xl md:text-7xl font-black text-white">11:00 AM</span>
            </div>
          </motion.div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-center"
          >
            <motion.a
              href="https://maps.google.com/?q=N-194,+Block+N,+Sector+12,+Noida"
              target="_blank"
              data-hover
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-4 px-14 py-5 bg-white text-black tracking-[0.3em] text-sm font-bold hover:bg-white/90 transition-all"
            >
              GET DIRECTIONS
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </motion.a>
          </motion.div>
        </div>
      </div>

      {/* Decorative Corners */}
      <div className="absolute top-8 left-8 w-24 h-24 border-l-2 border-t-2 border-white/5" />
      <div className="absolute top-8 right-8 w-24 h-24 border-r-2 border-t-2 border-white/5" />
      <div className="absolute bottom-8 left-8 w-24 h-24 border-l-2 border-b-2 border-white/5" />
      <div className="absolute bottom-8 right-8 w-24 h-24 border-r-2 border-b-2 border-white/5" />
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="py-8 bg-black border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-white/25 text-sm tracking-[0.2em] font-medium">
            2024 LAKSHYA SPORTZ ZONE
          </span>
          <div className="flex gap-8">
            {['Instagram', 'Facebook', 'Google'].map((s) => (
              <a key={s} href="#" data-hover className="text-white/20 hover:text-white text-sm tracking-[0.15em] font-medium transition-colors">
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// Navigation
function Navigation() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    return scrollY.on('change', (v) => setScrolled(v > 80));
  }, [scrollY]);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-black/95 backdrop-blur-md py-4' : 'py-5'}`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <a href="#" data-hover className="text-white font-black tracking-[0.1em] text-lg">
          LAKSHYA SPORTZ ZONE
        </a>
        <a href="tel:09811244113" data-hover className="text-white/50 hover:text-white text-sm tracking-[0.2em] font-medium transition-colors hidden md:block">
          098112 44113
        </a>
      </div>
    </motion.nav>
  );
}

// Scroll Progress
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] bg-white origin-left z-[60]"
      style={{ scaleX }}
    />
  );
}

// Loading Screen
function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [currentIcon, setCurrentIcon] = useState(0);
  const icons = [SoccerBall, CricketBat, TennisBall, Basketball, Shuttlecock];

  useEffect(() => {
    const iconInterval = setInterval(() => {
      setCurrentIcon((prev) => (prev + 1) % icons.length);
    }, 400);

    const timer = setTimeout(onComplete, 2200);
    return () => {
      clearTimeout(timer);
      clearInterval(iconInterval);
    };
  }, [onComplete, icons.length]);

  const CurrentIcon = icons[currentIcon];

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-[9999] bg-black flex items-center justify-center"
    >
      <div className="text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
          className="w-16 h-16 mx-auto mb-8"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIcon}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="w-full h-full"
            >
              <CurrentIcon className="w-full h-full" />
            </motion.div>
          </AnimatePresence>
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-white/25 text-xs tracking-[0.5em] font-medium"
        >
          LOADING
        </motion.p>
      </div>
    </motion.div>
  );
}

// Main App
export function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="bg-black min-h-screen cursor-none">
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <>
          <CustomCursor />
          <ScrollProgress />
          <Navigation />
          <BadmintonSmashAnimation />
          <FloatingEquipment />
          <HeroSection />
          <AboutSection />
          <CategoriesSection />
          <TestimonialsSection />
          <ContactSection />
          <Footer />
        </>
      )}
    </div>
  );
}
