import React, { useEffect, useRef, useState, useMemo } from 'react';
import { LumieChat } from './components/LumieChat';
import { content, languages, Language } from './utils/translations';
import { 
  Lightbulb, 
  Cpu, 
  Mic, 
  Move, 
  ArrowRight, 
  Users, 
  Globe, 
  Moon, 
  Coffee,
  ChevronDown,
  Play,
  Loader2,
  Film,
  GraduationCap,
  Palette,
  Music,
  Terminal,
  Home,
  Eye,
  Flag,
  Facebook,
  Mail,
  Copy,
  Check,
  Sparkles,
  X,
  Twitter,
  Linkedin,
  Menu
} from 'lucide-react';

// --- Constants ---
const DEFAULT_LUMIE_IMG = "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&q=80&w=800";
const FALLBACK_IMG = "https://images.unsplash.com/photo-1507473888900-52e1ad145959?auto=format&fit=crop&q=80&w=800";

const DEFAULT_SCENARIOS = {
  focus: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=1000", 
  creative: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=1000", 
  wellness: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=1000", 
  party: "https://images.unsplash.com/photo-1514525253440-b393452e8d26?auto=format&fit=crop&q=80&w=1000",
  dev: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&q=80&w=1000",
  smart: "https://images.unsplash.com/photo-1558002038-1091a166111c?auto=format&fit=crop&q=80&w=1000"
};

// --- Utilities ---
const isObject = (item: any) => {
  return (item && typeof item === 'object' && !Array.isArray(item));
};

const deepMerge = (target: any, source: any) => {
  const output = { ...target };
  if (isObject(target) && isObject(source)) {
    Object.keys(source).forEach(key => {
      if (isObject(source[key])) {
        if (!(key in target)) {
          Object.assign(output, { [key]: source[key] });
        } else {
          output[key] = deepMerge(target[key], source[key]);
        }
      } else {
        Object.assign(output, { [key]: source[key] });
      }
    });
  }
  return output;
};

// Helper to check if a source string is likely a video
const isVideoSource = (src?: string) => {
  if (!src) return false;
  const lower = src.toLowerCase();
  return lower.startsWith('data:video') || 
         lower.startsWith('blob:') || 
         lower.includes('.mp4') || 
         lower.includes('.webm') || 
         lower.includes('.ogg') || 
         lower.includes('.mov') ||
         lower.includes('.mkv');
};

// Helper to generate a safe key from a potentially long source string
const getSafeKey = (src?: string) => {
  if (!src) return 'empty';
  // Use first 50 chars + length to create a unique enough but short key
  // This avoids passing massive base64 strings as React keys
  return `${src.substring(0, 50)}_${src.length}`;
};

// --- Components ---

const XIcon = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
    aria-hidden="true"
  >
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
  </svg>
);

const LumieHeroLogo: React.FC<{ className?: string, style?: React.CSSProperties }> = ({ className, style }) => (
  <svg viewBox="0 0 320 80" className={className} style={style} fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Lumie AI Logo">
    {/* Hexagon */}
    <path d="M37.5 5L10 22.5V57.5L37.5 75L65 57.5V22.5L37.5 5Z" fill="#c1ff00" />
    {/* L Shape */}
    <path d="M30 25V53H50" stroke="black" strokeWidth="8" strokeLinecap="square" />
    {/* Text: umie */}
    <path d="M85 30V55C85 62 89 65 94 65C99 65 103 62 103 55V30" stroke="white" strokeWidth="8" strokeLinecap="round" />
    <path d="M120 30V65" stroke="white" strokeWidth="8" strokeLinecap="round" />
    <path d="M120 35V30C120 28 122 26 125 26C128 26 130 28 130 30V65" stroke="white" strokeWidth="8" strokeLinecap="round" />
    <path d="M130 35V30C130 28 132 26 135 26C138 26 140 28 140 30V65" stroke="white" strokeWidth="8" strokeLinecap="round" />
    <path d="M155 30V65" stroke="white" strokeWidth="8" strokeLinecap="round" />
    <circle cx="155" cy="20" r="5" fill="white" />
    <path d="M175 48H195C197 48 198 46 198 44V40C198 35 194 30 186 30C178 30 174 36 174 44V48C174 58 179 65 188 65C194 65 198 62 200 58" stroke="white" strokeWidth="8" strokeLinecap="round" />
    {/* Text: AI */}
    <path d="M230 65L240 25L250 65" stroke="#c1ff00" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M233 52H247" stroke="#c1ff00" strokeWidth="6" />
    <path d="M265 25V65" stroke="#c1ff00" strokeWidth="8" strokeLinecap="round" />
  </svg>
);

const MouseEffect: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (ref.current) {
        // Using translate3d for performance
        ref.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    const handleHoverCheck = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Check if the element or its parent is interactive
      const isInteractive = target.closest('a, button, input, textarea, select, [role="button"], .cursor-pointer');
      setIsHovering(!!isInteractive);
    };

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseover', handleHoverCheck);
    
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseover', handleHoverCheck);
    };
  }, []);

  return (
    <div 
      ref={ref} 
      className="fixed top-0 left-0 z-[9999] pointer-events-none hidden lg:block"
      style={{ left: 0, top: 0, willChange: 'transform' }}
    >
       <div className={`relative -translate-x-1/2 -translate-y-[60%] transition-transform duration-300 ease-out ${isHovering ? 'scale-[2]' : 'scale-100'}`}>
          <div className="w-10 h-10 animate-[spin_8s_linear_infinite]">
            <svg viewBox="0 0 40 40" className="w-full h-full overflow-visible">
              <circle 
                cx="20" cy="20" r="16" 
                fill="none" 
                stroke="#c1ff00" 
                strokeWidth="1.5" 
                strokeDasharray="1 5" 
                strokeLinecap="round"
                className="opacity-80"
              />
            </svg>
          </div>
          <div className="absolute inset-0 animate-[spin_3s_linear_infinite_reverse]">
             <div className={`absolute -top-0.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#c1ff00] rounded-full blur-[2px] shadow-[0_0_10px_#c1ff00] opacity-90 transition-transform duration-300 ${isHovering ? 'scale-50' : 'scale-100'}`}></div>
          </div>
       </div>
    </div>
  );
};

const SimpleParticles: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
  
    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
  
      const updateSize = () => {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
      };
      updateSize();
      const resizeObserver = new ResizeObserver(updateSize);
      resizeObserver.observe(canvas);
  
      interface Particle {
        x: number; y: number; vx: number; vy: number; size: number; alpha: number;
      }
      
      const particleCount = 40; 
      const particles: Particle[] = [];
      const mouse = { x: -1000, y: -1000 };

      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          size: Math.random() * 2 + 1,
          alpha: Math.random() * 0.15 + 0.05
        });
      }

      const handleMouseMove = (e: MouseEvent) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
      };
      window.addEventListener('mousemove', handleMouseMove);
  
      let animId: number;
      const render = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(p => {
          p.x += p.vx;
          p.y += p.vy;
  
          if (p.x < 0) p.x = canvas.width;
          if (p.x > canvas.width) p.x = 0;
          if (p.y < 0) p.y = canvas.height;
          if (p.y > canvas.height) p.y = 0;
          
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const repulsionRadius = 150;

          if (dist < repulsionRadius) {
             const angle = Math.atan2(dy, dx);
             const force = (repulsionRadius - dist) / repulsionRadius;
             const repulsionStrength = 2;
             p.x += Math.cos(angle) * force * repulsionStrength;
             p.y += Math.sin(angle) * force * repulsionStrength;
          }

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
          ctx.fill();
        });
  
        animId = requestAnimationFrame(render);
      };
      render();
  
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        resizeObserver.disconnect();
        cancelAnimationFrame(animId);
      };
    }, []);
  
    return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-60" />;
};

const ParticleSwarm: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles: {x: number, y: number, vx: number, vy: number, alpha: number, size: number}[] = [];
    const count = 40;

    for (let i = 0; i < count; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.2,
            vy: (Math.random() - 0.5) * 0.2,
            alpha: Math.random() * 0.3 + 0.1,
            size: Math.random() * 2
        });
    }

    let frameId: number;
    const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            
            if (p.x < 0) p.x = canvas.width;
            else if (p.x > canvas.width) p.x = 0;
            if (p.y < 0) p.y = canvas.height;
            else if (p.y > canvas.height) p.y = 0;
            
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha * 0.4})`;
            ctx.fill();
        });
        
        frameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
        window.removeEventListener('resize', resize);
        cancelAnimationFrame(frameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none z-0" />;
};

const Section: React.FC<{
  id: string;
  className?: string;
  children: React.ReactNode;
  withParticles?: boolean;
}> = ({ id, className = "", children, withParticles = false }) => (
  <section id={id} className={`relative flex flex-col justify-center items-center px-6 md:px-12 lg:px-20 py-16 md:py-24 lg:py-32 overflow-hidden scroll-mt-40 text-left ${className}`}>
    {withParticles && <SimpleParticles />}
    {children}
  </section>
);

const GlowText: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => (
  <span className={`text-gradient-gold drop-shadow-[0_0_15px_rgba(251,191,36,0.3)] ${className}`}>
    {children}
  </span>
);

const RevealOnScroll: React.FC<{ children: React.ReactNode; delay?: number; className?: string }> = ({ children, delay = 0, className = "" }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const checkVisibility = () => {
      if (!element) return false;
      const rect = element.getBoundingClientRect();
      const windowHeight = window.innerHeight || document.documentElement.clientHeight;
      if (rect.top <= windowHeight && rect.bottom >= 0) {
        setIsVisible(true);
        return true;
      }
      return false;
    };

    if (checkVisibility()) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0 } 
    );
    
    observer.observe(element);
    
    const timer = setTimeout(() => {
       checkVisibility();
    }, 500);

    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-1000 cubic-bezier(0.17, 0.55, 0.55, 1) transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      } ${className}`}
    >
      {children}
    </div>
  );
};

const TextReveal = () => {
  const [hovering, setHovering] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<any[]>([]);
  
  const [sweep, setSweep] = useState({ active: false, direction: 'ltr' });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
        if(containerRef.current) {
            canvas.width = containerRef.current.offsetWidth;
            canvas.height = containerRef.current.offsetHeight;
        }
    };
    resize();
    window.addEventListener('resize', resize);

    let animationFrameId: number;

    const render = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        if (Math.random() < 0.4) { 
             const x = Math.random() * canvas.width;
             const y = Math.random() * canvas.height;
             const size = Math.random() * 1.5 + 0.5; 
             starsRef.current.push({
                x, y,
                vx: (Math.random() - 0.5) * 0.3, 
                vy: (Math.random() - 0.5) * 0.3,
                size: size, 
                life: 0,
                maxLife: Math.random() * 150 + 90, 
                rotation: Math.random() * Math.PI * 2,
                vRot: (Math.random() - 0.5) * 0.1,
                type: 'ambient'
             });
        }

        starsRef.current = starsRef.current.filter(star => star.life < star.maxLife);

        starsRef.current.forEach(star => {
            star.life++;
            star.x += star.vx;
            star.y += star.vy;
            star.rotation += star.vRot;
            
            const progress = star.life / star.maxLife;
            const ease = Math.sin(progress * Math.PI); 
            
            ctx.save();
            ctx.translate(star.x, star.y);
            ctx.rotate(star.rotation);
            ctx.scale(ease, ease);
            
            ctx.fillStyle = `rgba(251, 191, 36, ${ease})`; 
            
            const size = star.size;
            ctx.beginPath();
            ctx.moveTo(0, -size);
            ctx.quadraticCurveTo(size * 0.1, -size * 0.1, size, 0); 
            ctx.quadraticCurveTo(size * 0.1, size * 0.1, 0, size);
            ctx.quadraticCurveTo(-size * 0.1, size * 0.1, -size, 0);
            ctx.quadraticCurveTo(-size * 0.1, -size * 0.1, 0, -size);
            ctx.fill();
            
            ctx.restore();
        });

        animationFrameId = requestAnimationFrame(render);
    };
    render();

    return () => {
        window.removeEventListener('resize', resize);
        cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const [hasInView, setHasInView] = useState(false);

  useEffect(() => {
    if (hasInView) return; 
    const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
            setHasInView(true);
        }
    }, { threshold: 0.3 }); 
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [hasInView]);

  useEffect(() => {
    if (!hasInView) return;

    let activeTimeout: ReturnType<typeof setTimeout>;
    let idleTimeout: ReturnType<typeof setTimeout>;

    const runCycle = (isFirstRun: boolean) => {
        const delay = isFirstRun ? 100 : (Math.random() * 1000 + 2000);
        idleTimeout = setTimeout(() => {
            const dir = isFirstRun ? 'ltr' : (Math.random() > 0.5 ? 'ltr' : 'rtl');
            setSweep({ active: true, direction: dir });
            activeTimeout = setTimeout(() => {
                setSweep(prev => ({ ...prev, active: false }));
                runCycle(false); 
            }, 6000);
        }, delay);
    };

    runCycle(true);

    return () => {
        clearTimeout(idleTimeout);
        clearTimeout(activeTimeout);
    };
  }, [hasInView]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        setMousePos({ x, y });

        if (Math.random() < 0.5) { 
            starsRef.current.push({
                x: x + (Math.random() - 0.5) * 40, 
                y: y + (Math.random() - 0.5) * 40,
                vx: (Math.random() - 0.5) * 2, 
                vy: (Math.random() - 0.5) * 2,
                size: Math.random() * 2 + 1.5, 
                life: 0,
                maxLife: Math.random() * 90 + 45, 
                rotation: Math.random() * Math.PI * 2,
                vRot: (Math.random() - 0.5) * 0.1,
                type: 'cursor'
            });
        }
    }
  };

  const sweepStyle: React.CSSProperties = useMemo(() => {
      const gradient = `linear-gradient(115deg, transparent 40%, black 50%, transparent 60%)`;
      const size = '300% 100%';
      let startPos = sweep.direction === 'ltr' ? '100% 0' : '0% 0';
      let endPos = sweep.direction === 'ltr' ? '0% 0' : '100% 0';
      
      return {
          maskImage: gradient,
          WebkitMaskImage: gradient,
          maskSize: size,
          WebkitMaskSize: size,
          maskPosition: sweep.active ? endPos : startPos,
          WebkitMaskPosition: sweep.active ? endPos : startPos,
          opacity: sweep.active ? 1 : 0,
          transition: `mask-position 6s ease-in-out, -webkit-mask-position 6s ease-in-out, opacity ${sweep.active ? '0.2s' : '0.5s'} ease-in-out`
      };
  }, [sweep]);

  return (
    <div 
        ref={containerRef} 
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        onMouseMove={handleMouseMove}
        className="relative w-full h-[200px] sm:h-[250px] md:h-[300px] flex items-center justify-center overflow-hidden bg-black select-none cursor-default group rounded-3xl border border-white/5"
    >
        <div className="absolute inset-0 flex items-center justify-center">
             <h2 className="text-[4rem] sm:text-[6rem] md:text-[9rem] lg:text-[12rem] leading-none font-aesthetic font-light text-[#1a1a1a] tracking-tighter">
                LUMIE AI
             </h2>
        </div>
        <div 
            className="absolute inset-0 flex items-center justify-center transition-opacity duration-300"
            style={{
                opacity: hovering ? 1 : 0,
                maskImage: `radial-gradient(300px circle at ${mousePos.x}px ${mousePos.y}px, black, transparent)`,
                WebkitMaskImage: `radial-gradient(300px circle at ${mousePos.x}px ${mousePos.y}px, black, transparent)`
            }}
        >
             <h2 className="text-[4rem] sm:text-[6rem] md:text-[9rem] lg:text-[12rem] leading-none font-aesthetic font-bold text-amber-500 tracking-tighter drop-shadow-[0_0_30px_rgba(245,158,11,0.5)]">
                LUMIE AI
             </h2>
        </div>
        <div 
            className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-10"
            style={sweepStyle}
        >
             <h2 className="text-[4rem] sm:text-[6rem] md:text-[9rem] lg:text-[12rem] leading-none font-aesthetic font-bold text-amber-500 tracking-tighter drop-shadow-[0_0_30px_rgba(245,158,11,0.5)]">
                LUMIE AI
             </h2>
        </div>
        <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />
    </div>
  );
};

const AssetRenderer: React.FC<{ 
  assetKey?: string; 
  fallback: React.ElementType | string | null; 
  className?: string; 
  assetsConfig?: any;
  iconSize?: number;
  style?: React.CSSProperties;
}> = ({ assetKey, fallback: Fallback, className = "", assetsConfig, iconSize = 24, style }) => {
  const uploadedAsset = assetKey ? assetsConfig?.[assetKey] : null;

  if (uploadedAsset) {
    const finalStyle = style !== undefined ? style : { width: iconSize, height: iconSize };
    return <img src={uploadedAsset} alt="" className={`object-contain ${className}`} style={finalStyle} />;
  }
  
  if (!Fallback) return null;

  if (typeof Fallback === 'string') {
    return <div className={className} style={{ fontSize: iconSize, ...style }}>{Fallback}</div>;
  }
  
  if (Fallback) {
    // @ts-ignore
    return <Fallback className={className} size={iconSize} style={style} />;
  }

  return null;
};

const ProductImage: React.FC<{ src?: string; className?: string; showGlow?: boolean }> = ({ src, className = "", showGlow = true }) => {
  const [currentSrc, setCurrentSrc] = useState(src || DEFAULT_LUMIE_IMG);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (src) {
      setCurrentSrc(src);
      setHasError(false);
    }
  }, [src]);

  const isVideo = useMemo(() => isVideoSource(currentSrc) && !hasError, [currentSrc, hasError]);
  const videoKey = useMemo(() => getSafeKey(currentSrc), [currentSrc]);

  return (
    <div className={`relative z-10 w-full h-full ${className}`}>
      {showGlow && <div className="absolute inset-0 bg-amber-500/20 blur-3xl rounded-full transform scale-75 translate-y-4 -z-10"></div>}
      
      {isVideo ? (
        <video 
            key={videoKey}
            src={currentSrc} 
            autoPlay
            loop
            muted
            playsInline
            onError={() => setHasError(true)}
            className="w-full h-full object-contain animate-float drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
            style={{
            filter: 'contrast(1.1) saturate(1.1)' 
            }}
        />
      ) : (
        <img 
            src={hasError ? FALLBACK_IMG : currentSrc} 
            onError={() => setHasError(true)}
            alt="Lumie Robotic Lamp" 
            className="w-full h-full object-contain animate-float drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
            style={{
            filter: 'contrast(1.1) saturate(1.1)' 
            }}
        />
      )}
    </div>
  );
};

const LifeMedia: React.FC<{ src: string; alt: string }> = ({ src, alt }) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  const isVideo = useMemo(() => {
    if (!src || hasError) return false;
    return isVideoSource(src);
  }, [src, hasError]);

  const videoKey = useMemo(() => getSafeKey(src), [src]);

  if (isVideo) {
    return (
      <video 
        key={videoKey}
        src={src} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        autoPlay 
        loop 
        muted 
        playsInline
        onError={() => setHasError(true)}
      />
    );
  }
  return (
    <img 
      src={src} 
      alt={alt} 
      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
      onError={(e) => {
        e.currentTarget.src = FALLBACK_IMG;
      }}
    />
  );
};

const TeamCard: React.FC<{ name: string; title: string; bio: string[]; delay?: number }> = ({ name, title, bio, delay }) => (
  <RevealOnScroll delay={delay}>
    <div className="bg-neutral-900/50 team-card border border-neutral-800 p-5 rounded-2xl hover:border-[#f59e0b] transition-all duration-300 h-full group">
      <div className="team-badge inline-block px-3 py-1 rounded-full bg-[#394b00] text-white font-bold text-base mb-3 shadow-lg shadow-[#394b00]/20 group-hover:scale-105 transition-transform">
        {name}
      </div>
      {title && <div className="team-role text-[#c1ff00] text-xs font-semibold mb-5 uppercase tracking-wider">{title}</div>}
      <ul className="space-y-1.5">
        {bio.map((item, i) => (
          <li key={i} className="text-slate-400 text-slate-[11px] text-xs leading-relaxed flex items-start gap-2">
            <span className="team-bullet w-1 h-1 bg-[#c1ff00] rounded-full mt-1.5 shrink-0"></span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  </RevealOnScroll>
);

const ShinyButton = ({ text, onClick, href, className = "" }: any) => {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`shiny-cta ${className}`}
    >
      <span>{text}</span>
    </a>
  );
};

const LimelightNav = ({ items, activeSection, onSelect, className }: any) => {
  return (
    <div className={`flex items-center gap-1 p-1 rounded-full border border-white/10 bg-neutral-900/80 backdrop-blur-xl shadow-2xl shadow-black/50 overflow-hidden ${className}`}>
        {items.map((item: any) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => onSelect(e, item.id)}
              className={`relative flex items-center justify-center h-9 px-3 rounded-full transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group ${isActive ? 'pr-5' : 'hover:bg-white/5'}`}
            >
              <div className="relative flex items-center justify-center">
                {isActive && (
                    <div className="absolute -top-[18px] left-1/2 -translate-x-1/2 flex justify-center pointer-events-none w-16 h-16">
                       <div className="absolute top-2 w-8 h-[2px] bg-[#fbbf24] rounded-full shadow-[0_0_12px_2px_rgba(251,191,36,1)] z-20"></div>
                       <div className="absolute top-[10px] w-12 h-12 bg-gradient-to-b from-amber-500/30 via-amber-500/5 to-transparent blur-[4px] z-10" 
                            style={{ clipPath: 'polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)' }}>
                       </div>
                    </div>
                )}
                <item.icon 
                    size={20} 
                    strokeWidth={isActive ? 2 : 1.5}
                    className={`relative z-30 transition-all duration-300 ${isActive ? 'text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]' : 'text-neutral-500 group-hover:text-neutral-300'}`} 
                />
              </div>
              
              <div className={`overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${isActive ? 'max-w-[200px] opacity-100 ml-2' : 'max-w-0 opacity-0'}`}>
                  <span className="text-amber-500 font-bold text-sm whitespace-nowrap drop-shadow-[0_0_5px_rgba(251,191,36,0.3)]">
                    {item.label}
                  </span>
              </div>
            </a>
          );
        })}
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [language, setLanguage] = useState<Language>('en');
  
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);

  const [isEmailPopupOpen, setIsEmailPopupOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  // App Config with safe default merging
  const [appConfig, setAppConfig] = useState(() => {
    const defaults = { 
        images: {}, 
        assets: {}, 
        text: {}, 
        style: {}, 
        colors: {},
        social: { 
            twitter: "https://x.com/lumiebot", 
            facebook: "https://www.facebook.com/profile.php?id=61584205282436", 
            email: "team@lumie.bot" 
        } 
    };

    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('lumie_config');
        const parsed = saved ? JSON.parse(saved) : {};
        return deepMerge(defaults, parsed);
      } catch (e) {
        console.error("Failed to load config", e);
        return defaults;
      }
    }
    return defaults;
  });

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setIsLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const { style, colors } = appConfig;
    
    if (style) {
      const updateLink = (id: string, href: string | undefined) => {
        let link = document.getElementById(id) as HTMLLinkElement;
        if (href) {
          if (!link) {
            link = document.createElement('link');
            link.id = id;
            link.rel = 'stylesheet';
            document.head.appendChild(link);
          }
          link.href = href;
        } else if (link) {
          link.remove();
        }
      };

      updateLink('custom-font-heading-link', style.fontHeadingUrl);
      updateLink('custom-font-body-link', style.fontBodyUrl);
    }

    const headingFamily = style?.fontHeadingFamily;
    const bodyFamily = style?.fontBodyFamily;
    
    const primary = colors?.primary;
    const secondary = colors?.secondary;
    const background = colors?.background;
    const surface = colors?.surface;

    let styleEl = document.getElementById('custom-theme-styles');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'custom-theme-styles';
      document.head.appendChild(styleEl);
    }

    let css = '';
    
    // NEW SHINY BUTTON CSS (Adapted from 21st.dev)
    // Converted individual transform properties to standard 'transform' for better cross-browser compatibility
    css += `
      @property --gradient-angle {
        syntax: "<angle>";
        initial-value: 0deg;
        inherits: false;
      }

      @property --gradient-angle-offset {
        syntax: "<angle>";
        initial-value: 0deg;
        inherits: false;
      }

      @property --gradient-percent {
        syntax: "<percentage>";
        initial-value: 5%;
        inherits: false;
      }

      @property --gradient-shine {
        syntax: "<color>";
        initial-value: white;
        inherits: false;
      }

      .shiny-cta {
        --shiny-cta-bg: rgba(23, 23, 23, 0.8); /* Semi-transparent black-gray (matching nav) */
        --shiny-cta-bg-subtle: #1a1818;
        --shiny-cta-fg: #ffffff;
        --shiny-cta-highlight: #c1ff00;
        --shiny-cta-highlight-subtle: #d4ff33;
        --animation: gradient-angle linear infinite;
        --duration: 3s;
        --shadow-size: 2px;
        --transition: 800ms cubic-bezier(0.25, 1, 0.5, 1);
        
        isolation: isolate;
        position: relative;
        overflow: hidden;
        cursor: pointer;
        outline-offset: 4px;
        font-family: inherit;
        font-weight: 600;
        border-radius: 9999px; /* Pill shape */
        color: var(--shiny-cta-fg);
        
        /* Main background with transparency and subtle dots texture */
        background: 
          radial-gradient(
            circle at var(--position) var(--position),
            rgba(255,255,255,0.05) calc(var(--position) / 4),
            transparent 0
          ) padding-box,
          var(--shiny-cta-bg) padding-box;
          
        backdrop-filter: blur(12px); /* Glassmorphism blur */
        box-shadow: inset 0 0 0 1px rgba(255,255,255,0.1);
        
        transition: var(--transition);
        transition-property: --gradient-angle-offset, --gradient-percent, --gradient-shine;
        
        display: inline-flex;
        align-items: center;
        justify-content: center;
        
        /* Defining CSS variables for the texture */
        --position: 2px;
        --space: calc(var(--position) * 2);
        background-size: var(--space) var(--space), 100% 100%;
      }

      /* The Rotating Gradient Border - Implemented as a pseudo-element behind/around */
      .shiny-cta::before {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        padding: 1px; /* Defines border width */
        background: conic-gradient(
            from calc(var(--gradient-angle) - var(--gradient-angle-offset)),
            transparent,
            var(--shiny-cta-highlight) var(--gradient-percent),
            var(--gradient-shine) calc(var(--gradient-percent) * 2),
            var(--shiny-cta-highlight) calc(var(--gradient-percent) * 3),
            transparent calc(var(--gradient-percent) * 4)
          ) border-box;
          
        /* Mask to create a hole in the center so transparency works */
        -webkit-mask: 
           linear-gradient(#fff 0 0) content-box, 
           linear-gradient(#fff 0 0);
        mask: 
           linear-gradient(#fff 0 0) content-box, 
           linear-gradient(#fff 0 0);
        -webkit-mask-composite: xor;
        mask-composite: exclude;
        
        pointer-events: none;
        z-index: 2; /* Sits on top of the semi-transparent background */
      }

      /* Inner shimmer/glow effect - REMOVED */
      .shiny-cta::after {
        display: none;
      }

      .shiny-cta span {
        z-index: 3;
        position: relative;
        display: block;
        transition: color 0.3s ease;
      }

      /* REMOVED span::before to eliminate hard-edged rectangle artifact */
      /* The glow is now handled entirely by the .shiny-cta::after pseudo-element */

      /* Animate Border Only */
      .shiny-cta::before {
        animation: var(--animation) var(--duration),
          var(--animation) calc(var(--duration) / 0.4) reverse paused;
        animation-composition: add;
      }

      .shiny-cta:is(:hover, :focus-visible) {
        --gradient-percent: 20%;
        --gradient-angle-offset: 95deg;
        --gradient-shine: var(--shiny-cta-highlight-subtle);
        
        /* Solid Hover Fill */
        background: #c1ff00 !important;
        color: #000000 !important;
        transition: background 0.3s ease, color 0.3s ease;
      }
      
      /* Ensure text turns black on hover */
      .shiny-cta:is(:hover, :focus-visible) span {
        color: #000000 !important;
      }

      .shiny-cta:is(:hover, :focus-visible)::before {
        animation-play-state: running;
        /* Optional: Hide border on hover if it clashes with solid fill, 
           but keeping it for now as per "maintain default state" instruction implies 
           default state is what matters when NOT hovering. 
           On hover, the solid fill might cover it or sit below. 
           Since ::before is z-index: 2 and main bg is on the element, 
           the border sits ON TOP. 
           If the fill is bright, the border might be invisible or subtle. */
      }
      
      .shiny-cta:is(:hover, :focus-visible) span::before {
        opacity: 1;
      }

      @keyframes gradient-angle {
        to {
          --gradient-angle: 360deg;
        }
      }

      @keyframes breathe {
        from, to {
          transform: translate(-50%, -50%) scale(1);
        }
        50% {
          transform: translate(-50%, -50%) scale(1.2);
        }
      }
    `;

    if (headingFamily) {
      css += `.font-serif { font-family: '${headingFamily}', serif !important; }\n`;
    }
    if (bodyFamily) {
      css += `body, .font-sans { font-family: '${bodyFamily}', sans-serif !important; }\n`;
    }

    if (primary) {
      css += `
        .text-amber-500, .text-amber-400, .text-amber-300, .group-hover\\:text-amber-400:hover, .group-hover\\:text-amber-300:hover { color: ${primary} !important; }
        .bg-amber-500, .bg-amber-400, .bg-amber-600, .hover\\:bg-amber-400:hover, .hover\\:bg-amber-500:hover { background-color: ${primary} !important; }
        .border-amber-500, .border-amber-400, .hover\\:border-amber-500:hover { border-color: ${primary} !important; }
        .bg-amber-500\\/10 { background-color: ${primary}1A !important; }
        .bg-amber-500\\/20 { background-color: ${primary}33 !important; }
        .border-amber-500\\/50, .border-amber-500\\/30, .border-amber-500\\/20 { border-color: ${primary}80 !important; }
      `;
    }

    if (secondary) {
      css += `
        .text-sky-400, .text-sky-500, .text-sky-600, .group-hover\\:text-sky-400:hover { color: ${secondary} !important; }
        .bg-sky-500, .bg-sky-600, .hover\\:bg-sky-500:hover { background-color: ${secondary} !important; }
        .border-sky-500, .border-sky-500\\/30, .hover\\:border-sky-500:hover { border-color: ${secondary} !important; }
        .bg-sky-500\\/10 { background-color: ${secondary}1A !important; }
        .shadow-sky-500\\/20 { --tw-shadow-color: ${secondary}33 !important; }
      `;
    }

    if (background) {
      css += `
        .bg-lumie-dark, .bg-slate-950, body { background-color: ${background} !important; }
        .from-slate-950 { --tw-gradient-from: ${background} !important; }
        .to-slate-950 { --tw-gradient-to: ${background} !important; }
      `;
    }

    if (surface) {
       css += `
         .bg-slate-900, .bg-lumie-panel, .glass-panel { background-color: ${surface} !important; }
         .from-slate-900 { --tw-gradient-from: ${surface} !important; }
       `;
    }
    
    const sections = ['hero', 'promo-video', 'solution', 'demo', 'lifestyle', 'tech', 'problem', 'team', 'roadmap', 'contact'];
    sections.forEach(id => {
       const bgKey = `section_${id}_bg`;
       const bgVal = colors?.[bgKey];
       if (bgVal) {
          css += `#${id} { background-color: ${bgVal} !important; background-image: none !important; }\n`;
       }
    });

    if (colors?.problem_card_bg) css += `.problem-card { background-color: ${colors.problem_card_bg} !important; background-image: none !important; }\n`;
    if (colors?.problem_card_border) css += `.problem-card { border-color: ${colors.problem_card_border} !important; }\n`;
    if (colors?.problem_icon_bg) css += `.problem-icon-box { background-color: ${colors.problem_icon_bg} !important; border-color: transparent !important; }\n`;

    if (colors?.solution_icon_bg) css += `.solution-icon-box { background-color: ${colors.solution_icon_bg} !important; }\n`;

    if (colors?.tech_card_bg) css += `.tech-card { background-color: ${colors.tech_card_bg} !important; background-image: none !important; }\n`;
    if (colors?.tech_card_border) css += `.tech-card { border-color: ${colors.tech_card_border} !important; }\n`;

    if (colors?.team_card_bg) css += `.team-card { background-color: ${colors.team_card_bg} !important; background-image: none !important; }\n`;
    if (colors?.team_card_border) css += `.team-card { border-color: ${colors.team_card_border} !important; }\n`;
    
    if (colors?.team_accent) {
      const c = colors.team_accent;
      css += `.team-badge { background-image: none !important; background-color: ${c} !important; --tw-shadow-color: ${c}33 !important; }\n`;
      css += `.team-role { color: ${c} !important; }\n`;
      css += `.team-bullet { background-color: ${c} !important; }\n`;
      css += `.team-divider { background-color: ${c} !important; }\n`;
      css += `.team-card:hover { border-color: ${c}80 !important; }\n`;
    }

    if (colors?.team_title) {
        css += `.team-role { color: ${colors.team_title} !important; }\n`;
    }

    if (colors?.journey_card_bg) css += `.journey-card { background-color: ${colors.journey_card_bg} !important; background-image: none !important; }\n`;
    if (colors?.journey_card_border) css += `.journey-card { border-color: ${colors.journey_card_border} !important; }\n`;
    if (colors?.journey_icon_bg) css += `.journey-icon-box { background-color: ${colors.journey_icon_bg} !important; }\n`;

    css += `.text-sky-400.professional-flow-icon { color: #c1ff00 !important; }`;
    css += `.lifestyle-icon-focus { color: #c1ff00 !important; }`;

    styleEl.textContent = css;

  }, [appConfig.style, appConfig.colors]);

  const t = useMemo(() => deepMerge(content[language], appConfig.text?.[language] || {}), [language, appConfig.text]);

  const images = {
    hero: appConfig.images?.['hero.webm'] || DEFAULT_LUMIE_IMG,
    product: appConfig.images?.['Product.webm'] || DEFAULT_LUMIE_IMG,
    lifestyle_focus: appConfig.images?.['Focus.webm'] || DEFAULT_SCENARIOS.focus,
    lifestyle_creative: appConfig.images?.['Creative.webm'] || DEFAULT_SCENARIOS.creative,
    lifestyle_wellness: appConfig.images?.['Wellness.webm'] || DEFAULT_SCENARIOS.wellness,
    lifestyle_party: appConfig.images?.['Party.webm'] || DEFAULT_SCENARIOS.party,
    lifestyle_dev: appConfig.images?.['Dev.webm'] || DEFAULT_SCENARIOS.dev,
    lifestyle_smart: appConfig.images?.['Smart.webm'] || DEFAULT_SCENARIOS.smart,
    demoVideo: appConfig.images?.['DV Override.webm'],
  };

  const dir = languages.find(l => l.code === language)?.dir || 'ltr';

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'promo-video', 'solution', 'demo', 'lifestyle', 'tech', 'problem', 'team', 'roadmap', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top >= -300 && rect.top <= 300) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 120;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const navItems = [
    { id: 'hero', label: t.nav.intro, icon: Home },
    { id: 'promo-video', label: 'Vision', icon: Eye },
    { id: 'solution', label: t.nav.product, icon: Lightbulb },
    { id: 'demo', label: t.nav.demo, icon: Play },
    { id: 'lifestyle', label: t.nav.lifestyle, icon: Coffee },
    { id: 'tech', label: t.nav.tech, icon: Cpu },
    { id: 'problem', label: t.nav.problem, icon: Sparkles }, 
    { id: 'team', label: t.nav.team, icon: Users },
    { id: 'roadmap', label: t.nav.journey, icon: Flag },
  ];

  const primaryCtaStyle = "bg-[#c1ff00] text-black font-bold rounded-full hover:bg-[#d4ff33] hover:shadow-[0_0_20px_rgba(193,255,0,0.6)] transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center justify-center";

  return (
    <div dir={dir} className="bg-lumie-dark text-lumie-text font-sans selection:bg-amber-500/30 selection:text-amber-100 overflow-x-hidden">
      
      <MouseEffect />
      <ParticleSwarm />

      {/* Top Floating Dock Navigation & Controls */}
      <div className="fixed top-6 left-0 right-0 z-[110] flex justify-center items-center pointer-events-none px-8 lg:px-16">
         <div className="relative flex items-center gap-6 pointer-events-auto w-full justify-between">
            {/* Logo */}
            <div className="shrink-0 cursor-pointer group flex items-center">
              {appConfig.assets?.['logo.svg'] ? (
                <img 
                    src={appConfig.assets['logo.svg']} 
                    alt="Logo" 
                    className="h-10 w-10 object-contain transition-transform duration-300 group-hover:scale-105" 
                />
              ) : (
                <div className="h-10 w-10 rounded-xl bg-[#c1ff00] flex items-center justify-center shadow-[0_0_15px_rgba(193,255,0,0.3)]">
                   <div className="w-6 h-6 border-2 border-black rounded-md rotate-45"></div>
                </div>
              )}
            </div>



            {/* Nav Pill */}
            <div className="hidden lg:flex items-center gap-3 shrink min-w-0">
               <LimelightNav items={navItems} activeSection={activeSection} onSelect={handleNavClick} />
               <div className="hidden lg:flex">
                  <ShinyButton 
                    href="#contact" 
                    text={t.nav.preorder || "Pre-order"} 
                    className="h-9 lg:h-12 px-6 text-xs lg:text-sm uppercase tracking-widest"
                  />
               </div>
            </div>

            {/* Language & Controls */}
            <div className="shrink-0 flex items-center gap-3">

              {appConfig.style?.showInvestButton && (
                <a href="#contact" className="hidden lg:block text-[10px] font-bold uppercase tracking-widest text-amber-500 border border-amber-500/30 bg-neutral-900/80 backdrop-blur-md px-4 py-3 rounded-full hover:bg-amber-500 hover:text-slate-900 transition-all hover:shadow-[0_0_20px_rgba(251,191,36,0.4)]">
                  {t.nav.invest}
                </a>
              )}

              <div className="relative group hidden lg:block">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-300 hover:text-white cursor-pointer bg-neutral-900/80 backdrop-blur-md border border-white/10 px-4 py-3 rounded-full transition-all hover:bg-neutral-800">
                  <Globe size={16} />
                  <span className="uppercase">{language}</span>
                </div>
                <select 
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as Language)}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                >
                  {languages.map(lang => (
                    <option key={lang.code} value={lang.code}>{lang.label}</option>
                  ))}
                </select>
              </div>

              {/* Mobile & Tablet Pre-order Button */}
              <div className="lg:hidden absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 md:static md:transform-none">
                  <ShinyButton 
                      href="#contact" 
                      text={t.nav.preorder || "Pre-order"} 
                      className="h-10 md:h-11 px-5 md:px-6 text-[10px] md:text-xs uppercase tracking-widest whitespace-nowrap"
                  />
              </div>

              {/* Mobile Menu Toggle */}
              <button className="lg:hidden text-white w-10 h-10 flex items-center justify-center rounded-full bg-neutral-900/80 backdrop-blur-md border border-white/10" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                 {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
         </div>
      </div>

      {/* Mobile Menu Modal - Bottom Sheet */}
      {mobileMenuOpen && (
         <>
             {/* Backdrop */}
             <div 
                className="lg:hidden fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm animate-in fade-in duration-300"
                onClick={() => setMobileMenuOpen(false)}
             ></div>
             
             {/* Bottom Sheet */}
             <div className="lg:hidden fixed bottom-0 left-0 right-0 z-[201] bg-neutral-900/95 backdrop-blur-xl border-t border-white/10 rounded-t-[2rem] flex flex-col max-h-[85vh] h-auto shadow-2xl animate-in slide-in-from-bottom duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]">
                
                {/* Handle Bar Area */}
                <div className="w-full flex justify-center pt-4 pb-2 shrink-0 cursor-pointer" onClick={() => setMobileMenuOpen(false)}>
                    <div className="w-12 h-1.5 bg-white/20 rounded-full"></div>
                </div>

                {/* Header */}
                <div className="flex items-center justify-between px-8 py-4 border-b border-white/5 shrink-0">
                    <div className="text-amber-500 font-serif text-2xl font-bold tracking-wider">LUMIE</div>
                    <button 
                        onClick={() => setMobileMenuOpen(false)}
                        className="text-slate-500 hover:text-white transition-colors p-2"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto overflow-x-hidden pb-8 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
                    <div className="flex flex-col items-center gap-4 p-5">
                        <nav className="flex flex-col gap-1 w-full text-center">
                            {navItems.map((item) => (
                            <a 
                                key={item.id} 
                                href={`#${item.id}`}
                                onClick={(e) => {
                                    setMobileMenuOpen(false);
                                    handleNavClick(e, item.id);
                                }}
                                className="text-lg font-medium text-slate-300 hover:text-amber-400 transition-colors py-2.5 border-b border-white/5 last:border-0"
                            >
                                {item.label}
                            </a>
                            ))}
                        </nav>

                        <div className="w-full h-px bg-white/5 my-1"></div>

                        <div className="flex flex-wrap justify-center gap-2 w-full">
                            {languages.map(l => (
                                <button 
                                key={l.code}
                                onClick={() => { setLanguage(l.code); setMobileMenuOpen(false); }}
                                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${language === l.code ? 'border-amber-500 text-amber-500 bg-amber-500/10' : 'border-slate-800 text-slate-500 hover:border-slate-600 hover:text-slate-300'}`}
                                >
                                {l.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
             </div>
         </>
      )}

      {/* Main Content Sections */}
      <div className="relative w-full text-left">
        
        {/* Hero Section */}
        <Section id="hero" className="pt-32 !pb-0 min-h-screen bg-lumie-dark transition-opacity duration-300 !overflow-visible">
            
            <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
                {isVideoSource(images.hero) ? (
                    <video 
                        src={images.hero} 
                        className="w-full h-full object-cover"
                        autoPlay 
                        loop 
                        muted 
                        playsInline
                    />
                ) : (
                    <img 
                        src={images.hero} 
                        alt="Hero Background" 
                        className="w-full h-full object-cover"
                    />
                )}
                <div className="absolute inset-0 bg-black/60"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-lumie-dark via-transparent to-transparent"></div>
            </div>

            <div id="hero-content" className="w-full flex-1 flex flex-col justify-center items-center relative z-10">
              <div className="relative w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                
                <div className={`relative z-30 order-2 lg:order-1 ${dir === 'rtl' ? 'text-center md:text-right md:pr-28 lg:pr-0' : 'text-center md:text-left md:pl-28 lg:pl-0'}`}>
                  
                  <RevealOnScroll>
                    <div className="flex flex-col items-center md:items-start w-fit mx-auto md:mx-0 mb-6">
                      <AssetRenderer 
                        assetKey="hero_top_image"
                        fallback={LumieHeroLogo}
                        assetsConfig={appConfig.assets}
                        className="w-[66%] mb-3 object-contain self-center md:self-start"
                        style={{}} 
                      />
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm font-medium whitespace-nowrap">
                        <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
                        {t.hero.tagline}
                      </div>
                    </div>
                  </RevealOnScroll>
                  
                  <RevealOnScroll delay={150}>
                    <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-[1.1] tracking-tight font-serif text-center md:text-left">
                      <span className="block text-slate-100">{t.hero.title1}</span>
                      <span className="block text-slate-100">{t.hero.title2}</span>
                      <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-400 to-amber-500 drop-shadow-[0_0_35px_rgba(245,158,11,0.4)]">
                        {t.hero.title3}
                      </span>
                    </h1>
                  </RevealOnScroll>

                  <RevealOnScroll delay={300}>
                    <p className="text-base sm:text-lg md:text-xl text-slate-400 mb-10 max-w-lg leading-relaxed tracking-wide mx-auto md:mx-0 text-center md:text-left">
                      {t.hero.desc}
                    </p>
                  </RevealOnScroll>

                  <RevealOnScroll delay={450}>
                    {appConfig.style?.showHeroButtons && (
                      <div className="flex flex-col sm:flex-row gap-5 justify-center md:justify-start">
                        <button className={`px-8 py-4 gap-2 ${primaryCtaStyle}`}>
                           {t.hero.reserve || "Reserve Yours"}
                           <ArrowRight size={20} />
                        </button>
                        
                        <button className="group px-8 py-4 bg-amber-500 text-slate-950 font-bold rounded-full hover:bg-amber-400 transition-all shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_40px_rgba(245,158,11,0.5)] animate-pulse-gentle flex items-center justify-center gap-3">
                          {t.hero.ctaPrimary} 
                          <ArrowRight size={20} className={`transition-transform ${dir === 'rtl' ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
                        </button>
                        <button className="group px-8 py-4 bg-transparent text-white rounded-full hover:bg-white/5 transition-all border border-white/20 flex items-center justify-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Play size={12} fill="currentColor" className={dir === 'rtl' ? 'rotate-180' : ''} />
                          </div>
                          {t.hero.ctaSecondary}
                        </button>
                      </div>
                    )}
                  </RevealOnScroll>
                </div>

                <div className="relative z-0 order-1 lg:order-2 hidden lg:block"></div>
                
              </div>
              
              <div className="absolute bottom-8 animate-bounce text-slate-700 z-30">
                <ChevronDown size={24} />
              </div>
            </div>
        </Section>

        {/* Promo Video Section */}
        <section 
          id="promo-video" 
          className="relative w-full bg-black flex flex-col lg:block group lg:h-screen lg:overflow-hidden"
        >
            <div className="relative w-full aspect-video lg:absolute lg:inset-0 lg:w-full lg:h-full lg:aspect-auto">
                <iframe 
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/DNEfkSlAxis?autoplay=1&mute=1&controls=1&loop=1&playlist=DNEfkSlAxis&playsinline=1&rel=0&iv_load_policy=3" 
                  title="Vision Video" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                  referrerPolicy="strict-origin-when-cross-origin" 
                  allowFullScreen
                ></iframe>
                
                <div className="absolute top-0 left-0 w-full h-16 lg:h-32 bg-gradient-to-b from-lumie-dark to-transparent z-10 pointer-events-none hidden lg:block"></div>
                <div className="absolute bottom-0 left-0 w-full h-16 lg:h-32 bg-gradient-to-t from-black/50 to-transparent z-10 pointer-events-none hidden lg:block"></div>
                
            </div>
        </section>
      </div>

      {/* Solution Section */}
      <Section id="solution" withParticles={true}>
        <div className="max-w-7xl mx-auto w-full text-left">
          <RevealOnScroll>
            <div className="mb-12 text-left">
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-serif">{t.solution.title}</h2>
              <div className="h-1.5 w-24 bg-amber-500 rounded-full"></div>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center justify-items-center lg:items-center lg:justify-items-start text-left">
            <RevealOnScroll delay={200} className="w-full">
               <div className="relative w-full aspect-square max-w-md mx-auto lg:mx-0 group text-left">
                  <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/10 to-blue-500/10 rounded-full blur-[80px] group-hover:opacity-100 transition-opacity duration-700"></div>
                  <div className="relative h-full w-full flex items-center justify-center">
                    <div className="absolute w-[120%] h-[120%] border border-slate-800/50 rounded-full animate-[spin_20s_linear_infinite]"></div>
                    <div className="absolute w-[110%] h-[110%] border border-slate-800/30 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
                    <ProductImage src={images.product} className="hover:scale-105 transition-transform duration-700 ease-out" />
                  </div>
               </div>
            </RevealOnScroll>

            <div className="flex flex-col gap-4 w-full lg:-ml-16 relative z-10">
              <div className="group relative bg-neutral-900/60 backdrop-blur-md border border-white/5 rounded-2xl p-6 hover:bg-neutral-900/90 hover:border-amber-500/30 transition-all duration-300 hover:shadow-[0_0_30px_-10px_rgba(245,158,11,0.2)] hover:-translate-x-2 cursor-default">
                <div className="flex gap-5 items-start">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <AssetRenderer assetKey="icon_solution_1" fallback={Move} assetsConfig={appConfig.assets} className="text-[#7d5a00] group-hover:text-amber-400 transition-colors" iconSize={24} />
                  </div>
                  <div>
                    <h3 className="text-base md:text-lg font-bold text-white mb-1 group-hover:text-amber-400 transition-colors uppercase tracking-wide">{t.solution.feature1Title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed tracking-wide">{t.solution.feature1Desc}</p>
                  </div>
                </div>
              </div>

              <div className="group relative bg-neutral-900/60 backdrop-blur-md border border-white/5 rounded-2xl p-6 hover:bg-neutral-900/90 hover:border-sky-500/30 transition-all duration-300 hover:shadow-[0_0_30px_-10px_rgba(14,165,233,0.2)] hover:-translate-x-2 cursor-default">
                <div className="flex gap-5 items-start">
                  <div className="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <AssetRenderer assetKey="icon_solution_2" fallback={Cpu} assetsConfig={appConfig.assets} className="text-[#19759d] group-hover:text-sky-400 transition-colors" iconSize={24} />
                  </div>
                  <div>
                    <h3 className="text-base md:text-lg font-bold text-white mb-1 group-hover:text-sky-400 transition-colors uppercase tracking-wide">{t.solution.feature2Title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed tracking-wide">{t.solution.feature2Desc}</p>
                  </div>
                </div>
              </div>

              <div className="group relative bg-neutral-900/60 backdrop-blur-md border border-white/5 rounded-2xl p-6 hover:bg-neutral-900/90 hover:border-green-500/30 transition-all duration-300 hover:shadow-[0_0_30px_-10px_rgba(34,197,94,0.2)] hover:-translate-x-2 cursor-default">
                <div className="flex gap-5 items-start">
                  <div className="w-12 h-12 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <AssetRenderer assetKey="icon_solution_3" fallback={Home} assetsConfig={appConfig.assets} className="text-[#177d3c] group-hover:text-green-400 transition-colors" iconSize={24} />
                  </div>
                  <div>
                    <h3 className="text-base md:text-lg font-bold text-white mb-1 group-hover:text-green-400 transition-colors uppercase tracking-wide">{t.solution.feature3Title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed tracking-wide">{t.solution.feature3Desc}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Video Demo Section */}
      <Section id="demo" className="bg-gradient-to-b from-black to-black" withParticles={true}>
         <div className="max-w-[1400px] mx-auto w-full px-4">
          <RevealOnScroll>
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#c1ff00]/10 border border-[#c1ff00]/20 text-[#c1ff00] text-sm font-medium mb-4">
                <Film size={14} />
                {t.demo.tag}
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">{t.demo.title}</h2>
              <p className="text-sm md:text-base text-slate-400 max-w-xl mx-auto leading-relaxed tracking-wide">
                {t.demo.desc}
                <br/>
                <span className="text-xs text-slate-600 mt-2 block">{t.demo.subtext}</span>
              </p>
            </div>
          </RevealOnScroll>

          <div className="flex flex-col items-center justify-center w-full">
            <RevealOnScroll delay={400} className="w-full max-w-5xl">
              <div className="w-full aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl shadow-amber-500/5 group relative h-full border-none">
                 <iframe 
                    width="100%" 
                    height="100%" 
                    src="https://www.youtube.com/embed/uvVYfczgYk8?si=1Qzkna_xNtiUtKis" 
                    title="YouTube video player" 
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                    referrerPolicy="strict-origin-when-cross-origin" 
                    allowFullScreen
                    className="w-full h-full"
                 ></iframe>
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-500/50 to-transparent"></div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </Section>

      {/* Lifestyle Section */}
      <Section id="lifestyle" className="bg-black" withParticles={true}>
        <div className="max-w-7xl mx-auto w-full">
          <RevealOnScroll>
            <div className="mb-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">{t.lifestyle.title}</h2>
              <p className="text-sm md:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed tracking-wide">{t.lifestyle.desc}</p>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
             <RevealOnScroll delay={100} className="col-span-2 md:col-span-1">
              <div className="relative group aspect-video rounded-2xl overflow-hidden transition-all border-none h-full">
                <LifeMedia src={images.lifestyle_focus} alt="Focus Mode" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent opacity-80"></div>
                <div className="absolute bottom-6 left-6 right-6 pointer-events-none">
                  <div className="flex items-center gap-2 text-[#c1ff00] lifestyle-icon-focus mb-1">
                    <GraduationCap size={18} />
                    <span className="text-sm font-bold uppercase tracking-wider">{t.lifestyle.scenes[0].title}</span>
                  </div>
                  <p className="text-white font-medium text-sm">{t.lifestyle.scenes[0].desc}</p>
                </div>
              </div>
            </RevealOnScroll>

             <RevealOnScroll delay={150} className="col-span-1">
              <div className="relative group aspect-square md:aspect-video rounded-2xl overflow-hidden transition-all border-none h-full">
                <LifeMedia src={images.lifestyle_creative} alt="Creative Play" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent opacity-80"></div>
                <div className="absolute bottom-3 left-3 right-3 md:bottom-6 md:left-6 md:right-6 pointer-events-none">
                  <div className="flex items-center gap-1.5 md:gap-2 text-amber-400 mb-1">
                    <Palette className="w-4 h-4 md:w-[18px] md:h-[18px]" />
                    <span className="text-xs md:text-sm font-bold uppercase tracking-wider truncate">{t.lifestyle.scenes[1].title}</span>
                  </div>
                  <p className="text-white font-medium text-xs md:text-sm line-clamp-2 md:line-clamp-none">{t.lifestyle.scenes[1].desc}</p>
                </div>
              </div>
            </RevealOnScroll>

             <RevealOnScroll delay={200} className="col-span-1">
              <div className="relative group aspect-square md:aspect-video rounded-2xl overflow-hidden transition-all border-none h-full">
                <LifeMedia src={images.lifestyle_wellness} alt="Wellness" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent opacity-80"></div>
                <div className="absolute bottom-3 left-3 right-3 md:bottom-6 md:left-6 md:right-6 pointer-events-none">
                  <div className="flex items-center gap-1.5 md:gap-2 text-[#c1ff00] lifestyle-icon-focus mb-1">
                    <Moon className="w-4 h-4 md:w-[18px] md:h-[18px]" />
                    <span className="text-xs md:text-sm font-bold uppercase tracking-wider truncate">{t.lifestyle.scenes[2].title}</span>
                  </div>
                  <p className="text-white font-medium text-xs md:text-sm line-clamp-2 md:line-clamp-none">{t.lifestyle.scenes[2].desc}</p>
                </div>
              </div>
            </RevealOnScroll>

             <RevealOnScroll delay={250} className="col-span-1">
              <div className="relative group aspect-square md:aspect-video rounded-2xl overflow-hidden transition-all border-none h-full">
                <LifeMedia src={images.lifestyle_party} alt="Party" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent opacity-80"></div>
                <div className="absolute bottom-3 left-3 right-3 md:bottom-6 md:left-6 md:right-6 pointer-events-none">
                  <div className="flex items-center gap-1.5 md:gap-2 text-amber-400 mb-1">
                    <Music className="w-4 h-4 md:w-[18px] md:h-[18px]" />
                    <span className="text-xs md:text-sm font-bold uppercase tracking-wider truncate">{t.lifestyle.scenes[3].title}</span>
                  </div>
                  <p className="text-white font-medium text-xs md:text-sm line-clamp-2 md:line-clamp-none">{t.lifestyle.scenes[3].desc}</p>
                </div>
              </div>
            </RevealOnScroll>

             <RevealOnScroll delay={300} className="col-span-1">
              <div className="relative group aspect-square md:aspect-video rounded-2xl overflow-hidden transition-all border-none h-full">
                <LifeMedia src={images.lifestyle_dev} alt="Developer" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent opacity-80"></div>
                <div className="absolute bottom-3 left-3 right-3 md:bottom-6 md:left-6 md:right-6 pointer-events-none">
                  <div className="flex items-center gap-1.5 md:gap-2 text-[#c1ff00] lifestyle-icon-focus mb-1">
                    <Terminal className="w-4 h-4 md:w-[18px] md:h-[18px]" />
                    <span className="text-xs md:text-sm font-bold uppercase tracking-wider truncate">{t.lifestyle.scenes[4].title}</span>
                  </div>
                  <p className="text-white font-medium text-xs md:text-sm line-clamp-2 md:line-clamp-none">{t.lifestyle.scenes[4].desc}</p>
                </div>
              </div>
            </RevealOnScroll>

             <RevealOnScroll delay={350} className="col-span-2 md:col-span-1">
              <div className="relative group aspect-video rounded-2xl overflow-hidden transition-all border-none h-full">
                <LifeMedia src={images.lifestyle_smart} alt="Smart Home" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent opacity-80"></div>
                <div className="absolute bottom-6 left-6 right-6 pointer-events-none">
                  <div className="flex items-center gap-2 text-amber-400 mb-1">
                    <Home size={18} />
                    <span className="text-sm font-bold uppercase tracking-wider">{t.lifestyle.scenes[5].title}</span>
                  </div>
                  <p className="text-white font-medium text-sm">{t.lifestyle.scenes[5].desc}</p>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </Section>

      {/* Tech Section */}
      <Section id="tech" withParticles={true}>
        <div className="max-w-5xl mx-auto w-full">
           <RevealOnScroll>
            <div className="text-center mb-24 md:mb-28">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#c1ff00]">{t.tech.title}</h2>
              <p className="text-sm md:text-lg text-slate-400 leading-relaxed tracking-wide">{t.tech.subtitle}</p>
            </div>
           </RevealOnScroll>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             <RevealOnScroll delay={100}>
               <div className="border border-[#86b100]/10 bg-gradient-to-b from-sky-900/10 to-transparent tech-card p-8 rounded-3xl text-center hover:border-[#86b100]/30 transition-colors">
                 <div className="text-4xl mb-6 flex justify-center">
                    <AssetRenderer assetKey="icon_tech_1" fallback="🧠" assetsConfig={appConfig.assets} iconSize={40} />
                 </div>
                 <h3 className="text-lg md:text-xl font-bold text-sky-100 mb-3">{t.tech.card1.title}</h3>
                 <p className="text-sky-200/60 text-sm leading-relaxed tracking-wide">{t.tech.card1.desc}</p>
               </div>
             </RevealOnScroll>
             
             <RevealOnScroll delay={200}>
               <div className="border border-amber-500/20 bg-gradient-to-b from-amber-900/20 to-transparent tech-card p-10 rounded-3xl text-center transform md:-translate-y-6 md:scale-110 shadow-2xl shadow-black/50 z-10 relative">
                 <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-amber-500 text-slate-950 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Core</div>
                 <div className="text-5xl mb-6 flex justify-center">
                    <AssetRenderer assetKey="icon_tech_2" fallback="⚡" assetsConfig={appConfig.assets} iconSize={48} />
                 </div>
                 <h3 className="text-xl md:text-2xl font-bold text-amber-100 mb-3">{t.tech.card2.title}</h3>
                 <p className="text-amber-100/70 text-sm leading-relaxed tracking-wide">{t.tech.card2.desc}</p>
               </div>
             </RevealOnScroll>

             <RevealOnScroll delay={300}>
               <div className="border border-[#86b100]/10 bg-gradient-to-b from-sky-900/10 to-transparent tech-card p-8 rounded-3xl text-center hover:border-[#86b100]/30 transition-colors">
                 <div className="text-4xl mb-6 flex justify-center">
                    <AssetRenderer assetKey="icon_tech_3" fallback="🚀" assetsConfig={appConfig.assets} iconSize={40} />
                 </div>
                 <h3 className="text-lg md:text-xl font-bold text-sky-100 mb-3">{t.tech.card3.title}</h3>
                 <p className="text-sky-200/60 text-sm leading-relaxed tracking-wide">{t.tech.card3.desc}</p>
               </div>
             </RevealOnScroll>
           </div>
        </div>
      </Section>

      {/* Problem Section */}
      <Section id="problem" className="bg-black/50" withParticles={true}>
        <div className="max-w-6xl mx-auto w-full relative">
          <RevealOnScroll>
            <div className="mb-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4"><GlowText>{t.problem.title}</GlowText></h2>
              <p className="text-sm md:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed tracking-wide">{t.problem.desc}</p>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative max-w-5xl mx-auto">
            <RevealOnScroll delay={100}>
              <div className="h-full bg-neutral-900 border border-white/10 rounded-3xl p-8 flex flex-col items-center text-center">
                 <div className="mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mx-auto">
                        <AssetRenderer assetKey="icon_problem_1" fallback={Mic} assetsConfig={appConfig.assets} iconSize={28} className="text-amber-500" />
                    </div>
                 </div>
                 <h3 className="text-lg font-bold text-white mb-3">{t.problem.card1Title}</h3>
                 <p className="text-slate-400 text-sm leading-relaxed tracking-wide">{t.problem.card1Desc}</p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={200}>
              <div className="h-full bg-neutral-900 border border-white/10 rounded-3xl p-8 flex flex-col items-center text-center">
                 <div className="mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mx-auto">
                       <AssetRenderer assetKey="icon_problem_2" fallback={Loader2} assetsConfig={appConfig.assets} iconSize={28} className="text-amber-500" />
                    </div>
                 </div>
                 <h3 className="text-lg font-bold text-white mb-3">{t.problem.card2Title}</h3>
                 <p className="text-slate-400 text-sm leading-relaxed tracking-wide">{t.problem.card2Desc}</p>
              </div>
            </RevealOnScroll>

            <div className="md:col-span-2">
               <RevealOnScroll delay={300}>
                 <div className="bg-neutral-900 border border-[#f59e0b] rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden shadow-[0_0_40px_-10px_rgba(245,158,11,0.3)] group">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent opacity-50"></div>
                    
                    <div className="shrink-0 w-20 h-20 md:w-24 md:h-24 relative z-10 animate-float">
                        <div className="absolute inset-0 bg-[#f59e0b] rounded-full animate-ping opacity-20"></div>
                        <div className="w-full h-full bg-[#f59e0b] rounded-full flex items-center justify-center shadow-[0_0_30px_#f59e0b] animate-glow">
                            <AssetRenderer assetKey="icon_problem_3" fallback={Lightbulb} assetsConfig={appConfig.assets} iconSize={40} className="text-black" />
                        </div>
                    </div>

                    <div className="text-center md:text-left z-10 flex-1">
                       <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3 flex items-center justify-center md:justify-start gap-3">
                          {t.problem.card3Title}
                          <span className="hidden md:inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-500/20 text-[#f59e0b]">
                            <Check size={14} strokeWidth={3} />
                          </span>
                       </h3>
                       <p className="text-[#f59e0b] text-base md:text-lg font-medium leading-relaxed tracking-wide">{t.problem.card3Desc}</p>
                    </div>
                 </div>
               </RevealOnScroll>
            </div>

          </div>
        </div>
      </Section>

      {/* Team Section */}
      <Section id="team" withParticles={true}>
        <div className="max-w-7xl mx-auto w-full">
           <RevealOnScroll>
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center"><GlowText>{t.team.title}</GlowText></h2>
           </RevealOnScroll>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 relative z-10">
             {t.team.members.map((m: any, i: number) => (
               <TeamCard 
                 key={i} 
                 name={m.name} 
                 title={m.title} 
                 bio={m.bio} 
                 delay={50 * i}
               />
             ))}
           </div>
        </div>
      </Section>

      {/* Roadmap / Journey */}
      <Section id="roadmap" className="bg-black !pb-8" withParticles={true}>
        <div className="max-w-4xl mx-auto w-full">
          <RevealOnScroll>
            <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">{t.journey.title}</h2>
          </RevealOnScroll>

          <div className="relative">
             <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-[#342100] transform md:-translate-x-1/2"></div>
             
             {t.journey.steps.map((step: any, i: number) => (
               <div key={i} className={`relative flex flex-col md:flex-row gap-8 mb-12 ${i % 2 === 0 ? 'md:text-right' : 'md:flex-row-reverse'}`}>
                  <div className={`flex-1 pl-[80px] md:pl-0 ${i % 2 !== 0 ? 'md:text-left' : ''}`}>
                    <RevealOnScroll delay={i * 100}>
                      <div className="journey-card bg-neutral-900 border border-neutral-800 p-6 rounded-2xl hover:border-[#f59e0b] transition-all hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]">
                         <div className={`text-5xl font-bold text-[#4f3200] mb-4 opacity-50 absolute ${i % 2 === 0 ? 'right-4 top-4' : 'left-4 top-4'}`}>{i + 1}</div>
                         <h3 className="text-xl font-bold text-amber-500 mb-2 relative z-10">{step.title}</h3>
                         <p className="text-slate-400 leading-relaxed relative z-10">{step.desc}</p>
                      </div>
                    </RevealOnScroll>
                  </div>
                  
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-slate-900 border-2 border-amber-500 rounded-full transform -translate-x-[7px] md:-translate-x-1/2 mt-6 z-10">
                    <div className="absolute inset-0 bg-amber-500 rounded-full animate-ping opacity-75"></div>
                  </div>

                  <div className="flex-1 hidden md:block text-center pt-4">
                     <div className="inline-block p-4 rounded-full bg-neutral-900/50 journey-icon-box">
                       <AssetRenderer assetKey={`icon_journey_${i}`} fallback="✨" assetsConfig={appConfig.assets} iconSize={24} />
                     </div>
                  </div>
               </div>
             ))}
          </div>
        </div>
        
        <div className="mt-20 relative z-0 w-full">
            <TextReveal />
        </div>
      </Section>

      {/* Footer / Contact */}
      <footer id="contact" className="bg-black py-20 border-t border-[#1b1100] pb-32 md:pb-20">
        <div className="relative">
             <SimpleParticles />
        </div>
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
           <RevealOnScroll>
             <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-8 font-serif">
               {t.footer.title}
             </h2>
             <p className="text-sm md:text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed tracking-wide">
               {t.footer.desc}
             </p>
             
             <div className="flex justify-center mb-16">
                 <ShinyButton 
                    text={t.footer.waitlist || "Join the Waitlist"}
                    className="px-16 py-3 text-2xl"
                 />
             </div>

             <div className="flex justify-center gap-8 mb-16">
               {appConfig.social?.twitter && (
                 <a 
                   href={appConfig.social.twitter} 
                   target="_blank" 
                   rel="noopener noreferrer" 
                   className="text-slate-500 hover:text-amber-500 transition-colors transform hover:scale-110"
                 >
                   <XIcon size={24} />
                 </a>
               )}
               {appConfig.social?.facebook && (
                 <a 
                   href={appConfig.social.facebook} 
                   target="_blank" 
                   rel="noopener noreferrer" 
                   className="text-slate-500 hover:text-amber-500 transition-colors transform hover:scale-110"
                 >
                   <Facebook size={24} />
                 </a>
               )}
               {appConfig.social?.email && (
                 <button
                   onClick={() => setIsEmailPopupOpen(true)}
                   className="text-slate-500 hover:text-amber-500 transition-colors transform hover:scale-110"
                 >
                   <Mail size={24} />
                 </button>
               )}
             </div>
             
             <div className="text-slate-600 text-sm flex flex-col md:flex-row justify-center items-center gap-4 border-t border-[#1b1100] pt-8 relative">
               <p>{t.footer.copyright}</p>
             </div>
           </RevealOnScroll>
        </div>
      </footer>

      {/* Email Popup */}
      {isEmailPopupOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in duration-200 p-4" onClick={(e) => {
            if(e.target === e.currentTarget) setIsEmailPopupOpen(false);
        }}>
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-2xl shadow-amber-500/10 max-w-sm w-full relative animate-in zoom-in-95 duration-200">
                <button
                    onClick={() => setIsEmailPopupOpen(false)}
                    className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors p-1 hover:bg-slate-800 rounded-full"
                >
                    <X size={20} />
                </button>
                <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-full flex items-center justify-center mb-4 border border-amber-500/20">
                        <Mail size={32} className="text-amber-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Get in Touch</h3>
                    <p className="text-slate-400 text-sm mb-6">
                        Copy our email address below to send us a message.
                    </p>

                    <div className="w-full bg-slate-950 border border-slate-800 rounded-xl p-1 pl-4 flex items-center justify-between group hover:border-amber-500/30 transition-colors">
                         <span className="text-slate-200 font-mono text-sm truncate mr-2 select-all">
                            {appConfig.social?.email}
                         </span>
                         <button
                            onClick={() => {
                                navigator.clipboard.writeText(appConfig.social?.email || '');
                                setEmailCopied(true);
                                setTimeout(() => setEmailCopied(false), 2000);
                            }}
                            className={`p-2.5 rounded-lg transition-all duration-300 ${
                                emailCopied
                                 ? 'bg-green-500/20 text-green-400'
                                 : 'bg-slate-800 text-slate-400 hover:bg-amber-500 hover:text-slate-900'
                            }`}
                            title="Copy Address"
                         >
                            {emailCopied ? <Check size={18} /> : <Copy size={18} />}
                         </button>
                    </div>
                    {emailCopied && (
                        <p className="text-xs text-green-400 mt-2 font-medium animate-in fade-in">
                            Copied to clipboard!
                        </p>
                    )}
                </div>
            </div>
        </div>
      )}

      {/* Floating Chat */}
      <LumieChat lang={language} assets={appConfig.assets} />

    </div>
  );
}