import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FlaskConical, Sparkles, RotateCcw, ChevronRight, BookOpen, Zap, Atom } from 'lucide-react';
import { useElements } from '@/contexts/ElementsContext';
import { findCompoundByElements } from '@/data/compounds';
import type { Compound } from '@/types';

// Firework particle type
interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
  isSparkle: boolean;
}

export default function SynthesisLab() {
  const { selectedElements, clearElements } = useElements();
  const [isReacting, setIsReacting] = useState(false);
  const [result, setResult] = useState<Compound | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [compoundNameChars, setCompoundNameChars] = useState<string[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationRef = useRef<number | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const hasElements = selectedElements.length > 0;

  const elementSymbols = selectedElements.map((se) => se.element.symbol);
  const matchedCompound = findCompoundByElements(elementSymbols);

  const handleReact = useCallback(() => {
    if (!hasElements) return;
    setIsReacting(true);
    setShowResult(false);

    // Launch fireworks
    const canvas = canvasRef.current;
    if (canvas) {
      launchFireworks(canvas);
    }

    // Show result after animation
    setTimeout(() => {
      const compound = matchedCompound || generateGenericCompound();
      setResult(compound);
      setShowResult(true);
      setCompoundNameChars(compound.name.split(''));
    }, 1500);

    setTimeout(() => {
      setIsReacting(false);
    }, 3000);
  }, [hasElements, matchedCompound]);

  const generateGenericCompound = (): Compound => {
    const formula = selectedElements
      .map((se) => {
        if (se.quantity === 1) return se.element.symbol;
        return `${se.element.symbol}${se.quantity}`;
      })
      .join('');

    const totalMass = selectedElements.reduce(
      (sum, se) => sum + se.element.atomicMass * se.quantity,
      0
    );

    const names = selectedElements.map((se) => se.element.name);

    return {
      formula,
      name: `${names.join('-')} Compound`,
      description: `A chemical compound formed by the combination of ${names.join(', ')}. This unique molecular structure emerges from the chemical bonding between these elements, creating new properties distinct from the individual elements.`,
      elements: elementSymbols,
      bondType: determineBondType(),
      molecularWeight: Math.round(totalMass * 1000) / 1000,
      uses: ['Scientific research', 'Educational purposes'],
      funFact: 'This compound was created in the AtomicArchitect lab! Real-world compounds follow specific bonding rules based on valence electrons.',
      structure: 'other',
    };
  };

  const determineBondType = (): string => {
    const hasMetal = selectedElements.some(
      (se) =>
        se.element.category === 'alkali-metal' ||
        se.element.category === 'alkaline-earth-metal' ||
        se.element.category === 'transition-metal' ||
        se.element.category === 'metal'
    );
    const hasNonmetal = selectedElements.some(
      (se) =>
        se.element.category === 'nonmetal' ||
        se.element.category === 'halogen'
    );

    if (hasMetal && hasNonmetal) return 'Ionic';
    if (!hasMetal && hasNonmetal) return 'Covalent';
    if (hasMetal && !hasNonmetal) return 'Metallic';
    return 'Covalent';
  };

  // Fireworks system
  const launchFireworks = useCallback((canvas: HTMLCanvasElement) => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.offsetWidth * 2;
    canvas.height = canvas.offsetHeight * 2;
    ctx.scale(2, 2);

    particlesRef.current = [];
    const colors = ['#FF3D00', '#00B8D4', '#FFD600', '#FFFFFF', '#FF6B35', '#00E5FF'];

    // Create burst particles
    const centerX = canvas.offsetWidth / 2;
    const centerY = canvas.offsetHeight / 2;

    for (let i = 0; i < 80; i++) {
      const angle = (Math.PI * 2 * i) / 80 + (Math.random() - 0.5) * 0.5;
      const speed = 3 + Math.random() * 8;
      particlesRef.current.push({
        x: centerX,
        y: centerY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        maxLife: 0.6 + Math.random() * 0.4,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 2 + Math.random() * 4,
        isSparkle: Math.random() > 0.7,
      });
    }

    // Create secondary bursts
    for (let b = 0; b < 3; b++) {
      const bx = centerX + (Math.random() - 0.5) * 300;
      const by = centerY + (Math.random() - 0.5) * 200;
      setTimeout(() => {
        for (let i = 0; i < 40; i++) {
          const angle = (Math.PI * 2 * i) / 40;
          const speed = 2 + Math.random() * 6;
          particlesRef.current.push({
            x: bx,
            y: by,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 1,
            maxLife: 0.4 + Math.random() * 0.3,
            color: colors[Math.floor(Math.random() * colors.length)],
            size: 1.5 + Math.random() * 3,
            isSparkle: Math.random() > 0.6,
          });
        }
      }, 300 + b * 400);
    }

    const animate = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.fillStyle = 'rgba(0, 0, 0, 0.12)';
      ctx.fillRect(0, 0, w, h);

      particlesRef.current = particlesRef.current.filter((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.15; // gravity
        p.vx *= 0.96; // friction
        p.vy *= 0.96;
        p.life -= 0.015;

        if (p.life <= 0) return false;

        const alpha = Math.min(1, p.life / p.maxLife);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;

        if (p.isSparkle) {
          // Draw diamond shape
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((Date.now() / 50) % (Math.PI * 2));
          ctx.fillRect(-p.size, -p.size * 0.3, p.size * 2, p.size * 0.6);
          ctx.fillRect(-p.size * 0.3, -p.size, p.size * 0.6, p.size * 2);
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * alpha, 0, Math.PI * 2);
          ctx.fill();
        }

        return true;
      });

      if (particlesRef.current.length > 0) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        ctx.clearRect(0, 0, w, h);
      }
    };

    animate();
  }, []);

  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Fireworks Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-10"
      />

      {/* Content */}
      <div className="relative z-20 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-32">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
              Synthesis Lab
            </h1>
            <p className="text-gray-400 mt-2 text-base">
              Combine elements to discover compounds and witness chemical reactions.
            </p>
          </div>
          {result && (
            <button
              onClick={() => {
                setResult(null);
                setShowResult(false);
                clearElements();
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-white/20 text-sm font-medium hover:bg-white/10 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              New Reaction
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Panel - Selected Elements */}
          <div className="lg:col-span-1">
            <div className="bg-white/5 border border-white/10 rounded-xl p-5">
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <FlaskConical className="w-5 h-5" />
                Selected Elements
              </h2>

              {!hasElements ? (
                <div className="text-center py-8">
                  <Atom className="w-12 h-12 text-white/20 mx-auto mb-3" />
                  <p className="text-white/40 text-sm">
                    Select elements from the periodic table to start building a compound.
                  </p>
                  <button
                    onClick={() => window.location.href = '/'}
                    className="mt-4 text-sm text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-1 mx-auto"
                  >
                    Go to Periodic Table <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {selectedElements.map((se) => (
                    <motion.div
                      key={se.element.symbol}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center gap-3 bg-white/5 rounded-lg p-3"
                    >
                      <span
                        className="w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold font-mono"
                        style={{
                          backgroundColor: `${se.element.color}20`,
                          color: se.element.color,
                          border: `1px solid ${se.element.color}40`,
                        }}
                      >
                        {se.element.symbol}
                      </span>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{se.element.name}</p>
                        <p className="text-xs text-white/40 font-mono">
                          x{se.quantity} atom{se.quantity > 1 ? 's' : ''}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-white/40 font-mono">
                          {se.element.atomicMass} u
                        </p>
                      </div>
                    </motion.div>
                  ))}

                  <div className="border-t border-white/10 pt-3 mt-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-white/40">Total Mass</span>
                      <span className="font-mono font-medium">
                        {selectedElements
                          .reduce((sum, se) => sum + se.element.atomicMass * se.quantity, 0)
                          .toFixed(3)}{' '}
                        u
                      </span>
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleReact}
                    disabled={isReacting}
                    className="w-full mt-4 bg-white text-black py-3 rounded-lg font-bold text-sm flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors disabled:opacity-50"
                  >
                    <Sparkles className="w-4 h-4" />
                    {isReacting ? 'Reacting...' : 'Initiate Reaction'}
                  </motion.button>
                </div>
              )}
            </div>

            {/* Common Compounds Suggestions */}
            {hasElements && matchedCompound && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/5 border border-white/10 rounded-xl p-5 mt-4"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="w-4 h-4 text-yellow-400" />
                  <span className="text-sm font-medium text-yellow-400">Known Compound Detected</span>
                </div>
                <p className="text-sm text-white/60">
                  This combination can form{' '}
                  <span className="text-white font-medium">{matchedCompound.name}</span> ({matchedCompound.formula})
                </p>
              </motion.div>
            )}
          </div>

          {/* Center - Reaction Stage */}
          <div className="lg:col-span-2" ref={resultRef}>
            <AnimatePresence mode="wait">
              {!showResult ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full min-h-[400px] flex items-center justify-center"
                >
                  <div className="text-center">
                    <div className="relative w-32 h-32 mx-auto mb-6">
                      <motion.div
                        animate={{
                          rotate: [0, 360],
                        }}
                        transition={{
                          duration: 20,
                          repeat: Infinity,
                          ease: 'linear',
                        }}
                        className="absolute inset-0 border border-white/10 rounded-full"
                      />
                      <motion.div
                        animate={{
                          rotate: [360, 0],
                        }}
                        transition={{
                          duration: 15,
                          repeat: Infinity,
                          ease: 'linear',
                        }}
                        className="absolute inset-2 border border-white/10 rounded-full"
                      />
                      <motion.div
                        animate={{
                          scale: [1, 1.1, 1],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        className="absolute inset-0 flex items-center justify-center"
                      >
                        <FlaskConical className="w-12 h-12 text-white/20" />
                      </motion.div>
                    </div>
                    <p className="text-white/30 text-sm font-mono">
                      {hasElements
                        ? 'Click "Initiate Reaction" to begin'
                        : 'Add elements from the periodic table'}
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="result"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-6"
                >
                  {/* Compound Name with Staggered Animation */}
                  <div className="text-center py-8">
                    <div className="flex items-center justify-center flex-wrap">
                      {compoundNameChars.map((char, i) => (
                        <motion.span
                          key={i}
                          initial={{
                            opacity: 0,
                            filter: 'blur(20px)',
                            transform: 'translate(-30px, -30px) scale(2)',
                          }}
                          animate={{
                            opacity: 1,
                            filter: 'blur(0px)',
                            transform: 'translate(0, 0) scale(1)',
                          }}
                          transition={{
                            duration: 0.8,
                            delay: Math.min(i, 18) * 0.05 + Math.floor(i / 6) * 0.3,
                            ease: 'easeOut',
                          }}
                          className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight inline-block"
                          style={{
                            textShadow: '0 0 40px rgba(255,255,255,0.3)',
                          }}
                        >
                          {char === ' ' ? '\u00A0' : char}
                        </motion.span>
                      ))}
                    </div>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1 }}
                      className="mt-4"
                    >
                      <span className="font-mono text-2xl md:text-3xl font-bold text-white/80">
                        {result?.formula}
                      </span>
                    </motion.div>
                  </div>

                  {/* Compound Details */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5 }}
                    className="bg-white/5 border border-white/10 rounded-xl p-6 space-y-6"
                  >
                    {/* Description */}
                    <div>
                      <h3 className="text-sm font-medium text-white/40 uppercase tracking-wider mb-2 font-mono">
                        About
                      </h3>
                      <p className="text-white/80 leading-relaxed">{result?.description}</p>
                    </div>

                    {/* Properties Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <PropertyCard
                        label="Bond Type"
                        value={result?.bondType || ''}
                        icon={Zap}
                        delay={1.8}
                      />
                      <PropertyCard
                        label="Molecular Weight"
                        value={`${result?.molecularWeight} u`}
                        icon={Atom}
                        delay={2}
                      />
                      <PropertyCard
                        label="Structure"
                        value={result?.structure || ''}
                        icon={BookOpen}
                        delay={2.2}
                      />
                      <PropertyCard
                        label="Formula"
                        value={result?.formula || ''}
                        icon={FlaskConical}
                        delay={2.4}
                      />
                    </div>

                    {/* Uses */}
                    {result?.uses && result.uses.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 2.6 }}
                      >
                        <h3 className="text-sm font-medium text-white/40 uppercase tracking-wider mb-3 font-mono">
                          Common Uses
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {result.uses.map((use, i) => (
                            <span
                              key={i}
                              className="bg-white/10 px-3 py-1.5 rounded-lg text-sm font-mono"
                            >
                              {use}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {/* Fun Fact */}
                    {result?.funFact && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 3 }}
                        className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-xl p-4"
                      >
                        <div className="flex items-start gap-3">
                          <Sparkles className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                          <div>
                            <h4 className="text-sm font-medium text-cyan-400 mb-1">Did you know?</h4>
                            <p className="text-sm text-white/70">{result.funFact}</p>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* Element Composition */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 2.8 }}
                    >
                      <h3 className="text-sm font-medium text-white/40 uppercase tracking-wider mb-3 font-mono">
                        Composition
                      </h3>
                      <div className="flex items-center gap-4">
                        {selectedElements.map((se, i) => (
                          <div key={se.element.symbol} className="flex items-center gap-2">
                            <div
                              className="w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold font-mono border"
                              style={{
                                backgroundColor: `${se.element.color}15`,
                                color: se.element.color,
                                borderColor: `${se.element.color}40`,
                              }}
                            >
                              {se.element.symbol}
                              <sub className="text-[10px] -mb-2 -ml-0.5">{se.quantity > 1 ? se.quantity : ''}</sub>
                            </div>
                            {i < selectedElements.length - 1 && (
                              <span className="text-white/30 text-lg">+</span>
                            )}
                          </div>
                        ))}
                        <span className="text-white/30 text-lg">=</span>
                        <div className="w-16 h-16 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-xl font-bold font-mono">
                          {result?.formula}
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

function PropertyCard({
  label,
  value,
  icon: Icon,
  delay,
}: {
  label: string;
  value: string;
  icon: React.ElementType;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-white/5 rounded-lg p-3 border border-white/10"
    >
      <Icon className="w-4 h-4 text-white/40 mb-2" />
      <p className="text-xs text-white/40 font-mono uppercase">{label}</p>
      <p className="text-sm font-medium mt-0.5">{value}</p>
    </motion.div>
  );
}
