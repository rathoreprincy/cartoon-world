import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Flag,
  Gamepad2,
  Pause,
  Play,
  RotateCcw,
  Star,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';

interface FallingStar {
  x: number;
  y: number;
  vy: number;
  radius: number;
  rotation: number;
  spin: number;
  kind: 'gold' | 'pink' | 'rainbow';
}

interface CatchParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
  size: number;
}

interface FloatingScore {
  x: number;
  y: number;
  text: string;
  life: number;
  color: string;
}

const CANVAS_W = 860;
const CANVAS_H = 440;
const GAME_DURATION = 60;
const BEST_SCORE_KEY = 'cartoon-world-stars-best';

function drawStarShape(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerRadius: number,
  innerRadius: number,
  rotation: number,
  fill: string,
  stroke: string
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rotation);
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerRadius : innerRadius;
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = stroke;
  ctx.stroke();
  ctx.restore();
}

function drawCatcherCharacter(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  bounce: number
) {
  ctx.save();
  ctx.translate(x, y - bounce * 8);

  // Cute Woven Star Basket
  ctx.fillStyle = '#F59E0B';
  ctx.strokeStyle = '#182542';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-w / 2, -16);
  ctx.lineTo(w / 2, -16);
  ctx.lineTo(w / 2 - 14, 24);
  ctx.lineTo(-w / 2 + 14, 24);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Basket Rim
  ctx.fillStyle = '#FDE047';
  ctx.beginPath();
  ctx.roundRect(-w / 2 - 6, -24, w + 12, 13, 6);
  ctx.fill();
  ctx.stroke();

  // Woven lines
  ctx.strokeStyle = '#B45309';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-w / 2 + 10, -2);
  ctx.lineTo(w / 2 - 10, -2);
  ctx.moveTo(-w / 2 + 16, 11);
  ctx.lineTo(w / 2 - 16, 11);
  ctx.stroke();

  // Adorable smiling eyes & rosy cheeks
  ctx.fillStyle = '#182542';
  ctx.beginPath();
  ctx.arc(-16, 2, 4.2, 0, Math.PI * 2);
  ctx.arc(16, 2, 4.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(-14.5, 0.5, 1.6, 0, Math.PI * 2);
  ctx.arc(17.5, 0.5, 1.6, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#FB7185';
  ctx.globalAlpha = 0.7;
  ctx.beginPath();
  ctx.ellipse(-28, 7, 6, 3.8, 0, 0, Math.PI * 2);
  ctx.ellipse(28, 7, 6, 3.8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  ctx.strokeStyle = '#182542';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(0, 4, 8, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  ctx.restore();
}

export function FallingStarsGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number | null>(null);
  const keysRef = useRef<{ left: boolean; right: boolean }>({ left: false, right: false });
  const basketXRef = useRef(CANVAS_W / 2);
  const basketBounceRef = useRef(0);
  const starsRef = useRef<FallingStar[]>([]);
  const particlesRef = useRef<CatchParticle[]>([]);
  const floatingTextsRef = useRef<FloatingScore[]>([]);
  const spawnTimerRef = useRef(0);
  const scoreRef = useRef(0);
  const caughtCountRef = useRef(0);
  const timeLeftRef = useRef(GAME_DURATION);
  const lastFrameRef = useRef(0);
  const gameStateRef = useRef<GameState>('TITLE_MENU');

  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [score, setScore] = useState(0);
  const [caughtCount, setCaughtCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [endReason, setEndReason] = useState<'time' | 'manual'>('time');
  const [bestScore, setBestScore] = useState<number>(() => {
    if (typeof window === 'undefined') return 0;
    const saved = window.localStorage.getItem(BEST_SCORE_KEY);
    return saved ? Number.parseInt(saved, 10) || 0 : 0;
  });
  const [gameSfxOn, setGameSfxOn] = useState(true);

  const gameSfxRef = useRef(gameSfxOn);
  useEffect(() => {
    gameSfxRef.current = gameSfxOn;
  }, [gameSfxOn]);

  useEffect(() => {
    gameStateRef.current = gameState;
  }, [gameState]);

  const stopLoop = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const endGame = useCallback(
    (reason: 'time' | 'manual' = 'time') => {
      stopLoop();
      keysRef.current.left = false;
      keysRef.current.right = false;
      setEndReason(reason);
      setGameState('GAME_OVER');
      setScore(scoreRef.current);
      setCaughtCount(caughtCountRef.current);
      setBestScore((prev) => {
        const next = Math.max(prev, scoreRef.current);
        try {
          window.localStorage.setItem(BEST_SCORE_KEY, String(next));
        } catch {
          // Ignore storage quota errors
        }
        return next;
      });
      if (gameSfxRef.current) {
        soundEngine.playGameOver();
      }
    },
    [stopLoop]
  );

  const renderScene = useCallback((ctx: CanvasRenderingContext2D, isNight: boolean) => {
    const sky = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
    if (isNight) {
      sky.addColorStop(0, '#0F1B3D');
      sky.addColorStop(0.65, '#1E2D5F');
      sky.addColorStop(1, '#312E81');
    } else {
      sky.addColorStop(0, '#7DD3FC');
      sky.addColorStop(0.55, '#E0F2FE');
      sky.addColorStop(1, '#FEF3C7');
    }
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    // Decorative soft background clouds
    ctx.fillStyle = isNight ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.82)';
    const drawCloud = (cx: number, cy: number, s: number) => {
      ctx.beginPath();
      ctx.arc(cx, cy, 24 * s, 0, Math.PI * 2);
      ctx.arc(cx + 24 * s, cy - 10 * s, 28 * s, 0, Math.PI * 2);
      ctx.arc(cx + 50 * s, cy, 22 * s, 0, Math.PI * 2);
      ctx.fill();
    };
    drawCloud(90, 92, 1);
    drawCloud(410, 74, 0.85);
    drawCloud(700, 108, 1.1);

    // Rolling pastel hills at the bottom
    ctx.fillStyle = isNight ? '#1E3A5F' : '#86EFAC';
    ctx.beginPath();
    ctx.moveTo(0, CANVAS_H);
    ctx.lineTo(0, CANVAS_H - 48);
    ctx.quadraticCurveTo(220, CANVAS_H - 96, 460, CANVAS_H - 46);
    ctx.quadraticCurveTo(680, CANVAS_H - 12, CANVAS_W, CANVAS_H - 54);
    ctx.lineTo(CANVAS_W, CANVAS_H);
    ctx.closePath();
    ctx.fill();

    // Falling stars
    starsRef.current.forEach((star) => {
      let fill: string | CanvasGradient = '#FACC15';
      let stroke = '#92400E';
      if (star.kind === 'pink') {
        fill = '#F472B6';
        stroke = '#9D174D';
      } else if (star.kind === 'rainbow') {
        const rainbow = ctx.createLinearGradient(
          star.x - star.radius,
          star.y - star.radius,
          star.x + star.radius,
          star.y + star.radius
        );
        rainbow.addColorStop(0, '#FF5D8F');
        rainbow.addColorStop(0.5, '#FFE066');
        rainbow.addColorStop(1, '#38BDF8');
        fill = rainbow;
        stroke = '#182542';
      }
      drawStarShape(
        ctx,
        star.x,
        star.y,
        star.radius,
        star.radius * 0.48,
        star.rotation,
        fill as string,
        stroke
      );
    });

    // Catch sparkle particles
    particlesRef.current.forEach((p) => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Player basket character
    drawCatcherCharacter(ctx, basketXRef.current, CANVAS_H - 48, 108, basketBounceRef.current);

    // Floating score popups
    floatingTextsRef.current.forEach((ft) => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, ft.life);
      ctx.font = '700 22px Fredoka, sans-serif';
      ctx.textAlign = 'center';
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 4;
      ctx.strokeText(ft.text, ft.x, ft.y);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    });
  }, []);

  const runGameLoop = useCallback(() => {
    stopLoop();
    lastFrameRef.current = performance.now();

    const tick = (now: number) => {
      if (gameStateRef.current !== 'PLAYING') {
        rafRef.current = null;
        return;
      }

      const dt = Math.min(0.05, (now - lastFrameRef.current) / 1000);
      lastFrameRef.current = now;

      // Countdown timer
      timeLeftRef.current -= dt;
      if (timeLeftRef.current <= 0) {
        timeLeftRef.current = 0;
        setTimeLeft(0);
        endGame('time');
        return;
      }
      setTimeLeft(Math.ceil(timeLeftRef.current));

      // Move basket smoothly
      const speed = 510;
      if (keysRef.current.left) basketXRef.current -= speed * dt;
      if (keysRef.current.right) basketXRef.current += speed * dt;
      basketXRef.current = Math.max(66, Math.min(CANVAS_W - 66, basketXRef.current));

      // Decay catch bounce
      basketBounceRef.current = Math.max(0, basketBounceRef.current - dt * 5);

      // Spawn stars
      const progress = 1 - timeLeftRef.current / GAME_DURATION;
      const spawnInterval = Math.max(0.38, 0.85 - progress * 0.38);
      spawnTimerRef.current -= dt;
      if (spawnTimerRef.current <= 0) {
        spawnTimerRef.current = spawnInterval;
        const roll = Math.random();
        const kind: FallingStar['kind'] =
          roll > 0.86 ? 'rainbow' : roll > 0.6 ? 'pink' : 'gold';
        starsRef.current.push({
          x: 45 + Math.random() * (CANVAS_W - 90),
          y: -26,
          vy: (kind === 'rainbow' ? 235 : 155 + Math.random() * 85) + progress * 80,
          radius: kind === 'rainbow' ? 23 : kind === 'pink' ? 19 : 18,
          rotation: Math.random() * Math.PI,
          spin: (Math.random() - 0.5) * 4,
          kind,
        });
      }

      // Update falling stars & collision
      const basketTopY = CANVAS_H - 72;
      const catchHalfW = 62;
      const remaining: FallingStar[] = [];

      for (const s of starsRef.current) {
        s.y += s.vy * dt;
        s.rotation += s.spin * dt;

        const caught =
          s.y + s.radius * 0.6 >= basketTopY &&
          s.y - s.radius * 0.4 <= basketTopY + 34 &&
          Math.abs(s.x - basketXRef.current) <= catchHalfW;

        if (caught) {
          const points = s.kind === 'rainbow' ? 3 : s.kind === 'pink' ? 2 : 1;
          scoreRef.current += points;
          caughtCountRef.current += 1;
          basketBounceRef.current = 1;
          setScore(scoreRef.current);
          setCaughtCount(caughtCountRef.current);

          if (gameSfxRef.current) {
            soundEngine.playStarCatch(s.kind === 'rainbow');
          }

          const burstColor =
            s.kind === 'rainbow' ? '#38BDF8' : s.kind === 'pink' ? '#EC4899' : '#F59E0B';
          floatingTextsRef.current.push({
            x: s.x,
            y: basketTopY - 8,
            text: `+${points}`,
            life: 1,
            color: burstColor,
          });
          for (let i = 0; i < 8; i++) {
            const angle = (Math.PI * 2 * i) / 8 + Math.random() * 0.4;
            particlesRef.current.push({
              x: s.x,
              y: basketTopY,
              vx: Math.cos(angle) * (90 + Math.random() * 80),
              vy: Math.sin(angle) * (90 + Math.random() * 80) - 40,
              life: 0.7 + Math.random() * 0.3,
              color: i % 2 === 0 ? '#FDE047' : burstColor,
              size: 4 + Math.random() * 3.5,
            });
          }
          continue;
        }

        if (s.y < CANVAS_H + 40) {
          remaining.push(s);
        }
      }
      starsRef.current = remaining;

      // Update particles & floating popups
      particlesRef.current = particlesRef.current
        .map((p) => ({
          ...p,
          x: p.x + p.vx * dt,
          y: p.y + p.vy * dt,
          vy: p.vy + 220 * dt,
          life: p.life - dt * 1.6,
        }))
        .filter((p) => p.life > 0);

      floatingTextsRef.current = floatingTextsRef.current
        .map((ft) => ({
          ...ft,
          y: ft.y - 52 * dt,
          life: ft.life - dt * 1.35,
        }))
        .filter((ft) => ft.life > 0);

      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (ctx) {
        const isNight = document.documentElement.classList.contains('dark');
        renderScene(ctx, isNight);
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [endGame, renderScene, stopLoop]);

  const startGame = useCallback(() => {
    soundEngine.playClick();
    stopLoop();
    basketXRef.current = CANVAS_W / 2;
    basketBounceRef.current = 0;
    starsRef.current = [];
    particlesRef.current = [];
    floatingTextsRef.current = [];
    spawnTimerRef.current = 0.25;
    scoreRef.current = 0;
    caughtCountRef.current = 0;
    timeLeftRef.current = GAME_DURATION;
    keysRef.current.left = false;
    keysRef.current.right = false;

    setScore(0);
    setCaughtCount(0);
    setTimeLeft(GAME_DURATION);
    gameStateRef.current = 'PLAYING';
    setGameState('PLAYING');
    runGameLoop();
  }, [runGameLoop, stopLoop]);

  const pauseGame = useCallback(() => {
    if (gameStateRef.current !== 'PLAYING') return;
    soundEngine.playClick();
    stopLoop();
    keysRef.current.left = false;
    keysRef.current.right = false;
    gameStateRef.current = 'PAUSED';
    setGameState('PAUSED');
  }, [stopLoop]);

  const resumeGame = useCallback(() => {
    if (gameStateRef.current !== 'PAUSED') return;
    soundEngine.playClick();
    gameStateRef.current = 'PLAYING';
    setGameState('PLAYING');
    runGameLoop();
  }, [runGameLoop]);

  const handleEndGame = useCallback(() => {
    if (gameStateRef.current !== 'PLAYING' && gameStateRef.current !== 'PAUSED') return;
    soundEngine.playClick();
    gameStateRef.current = 'GAME_OVER';
    endGame('manual');
  }, [endGame]);

  // Draw initial idle canvas preview
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;
    starsRef.current = [
      { x: 180, y: 120, vy: 0, radius: 20, rotation: 0.2, spin: 0, kind: 'gold' },
      { x: 430, y: 175, vy: 0, radius: 24, rotation: -0.3, spin: 0, kind: 'rainbow' },
      { x: 670, y: 130, vy: 0, radius: 19, rotation: 0.4, spin: 0, kind: 'pink' },
    ];
    const isNight = document.documentElement.classList.contains('dark');
    renderScene(ctx, isNight);
  }, [renderScene]);

  // Keyboard controls (Arrows / A-D to move, P to Pause/Resume)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'p' || e.key === 'P') {
        if (gameStateRef.current === 'PLAYING') {
          e.preventDefault();
          pauseGame();
        } else if (gameStateRef.current === 'PAUSED') {
          e.preventDefault();
          resumeGame();
        }
        return;
      }

      if (gameStateRef.current !== 'PLAYING') return;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        keysRef.current.left = true;
      }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        keysRef.current.right = true;
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        keysRef.current.left = false;
      }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        keysRef.current.right = false;
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [pauseGame, resumeGame]);

  useEffect(() => () => stopLoop(), [stopLoop]);

  const handlePointerMove = (clientX: number) => {
    if (gameStateRef.current !== 'PLAYING') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const relX = ((clientX - rect.left) / rect.width) * CANVAS_W;
    basketXRef.current = Math.max(66, Math.min(CANVAS_W - 66, relX));
  };

  return (
    <section
      id="games"
      className="relative z-10 py-16 sm:py-20 bg-gradient-to-b from-[#EEF6FF] via-[#FFF9E6] to-[#F3ECFF] dark:from-[#0F1830] dark:via-[#191E40] dark:to-[#101830] border-y border-[#DCE9FA] dark:border-[#24345C]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 text-sm font-extrabold text-[#7C3AED] dark:text-[#C4B5FD] mb-1.5">
            <Gamepad2 className="w-4 h-4" aria-hidden="true" />
            <span>Fun Mini-Game</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#182542] dark:text-[#F8FAFF] tracking-tight">
            Catch the Falling Stars
          </h2>
          <p className="mt-2 text-[15px] sm:text-base font-semibold text-[#4E648E] dark:text-[#B9C9F0]">
            Move left and right with arrow keys, mouse drag, or touch buttons! Press P to pause anytime. Golden = 1 pt · Pink = 2 pts · Rainbow = 3 pts.
          </p>
        </div>

        <div className="rounded-[2rem] bg-white dark:bg-[#152142] border-2 border-[#D4E6FA] dark:border-[#2A3B66] p-4 sm:p-6 toon-shadow">
          {/* Top Game HUD */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex flex-wrap items-center gap-4 sm:gap-5 text-sm sm:text-base font-bold text-[#182542] dark:text-[#F8FAFF] tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <Star className="w-4 h-4 fill-[#FACC15] text-[#D97706]" />
                Score: <strong className="text-[#0284C7] dark:text-[#7DD3FC]">{score}</strong>
              </span>
              <span>
                Time: <strong className={timeLeft <= 10 ? 'text-[#E11D48]' : ''}>{timeLeft}s</strong>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Trophy className="w-4 h-4 text-[#D97706] dark:text-[#FCD34D]" />
                Best: <strong>{bestScore}</strong>
              </span>
            </div>

            {/* Game Action Buttons: Start / Pause / Resume / Game Over / Restart / Sound */}
            <div className="flex flex-wrap items-center gap-2">
              {gameState === 'TITLE_MENU' || gameState === 'GAME_OVER' ? (
                <button
                  type="button"
                  onClick={startGame}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#0EA5E9] to-[#6366F1] text-white text-xs sm:text-sm font-display font-semibold cursor-pointer hover:opacity-95 toon-btn-press"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Start Game
                </button>
              ) : null}

              {gameState === 'PLAYING' && (
                <button
                  type="button"
                  onClick={pauseGame}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FEF3C7] dark:bg-[#3F3114] text-[#B45309] dark:text-[#FCD34D] text-xs sm:text-sm font-display font-semibold cursor-pointer hover:opacity-90 toon-btn-press"
                >
                  <Pause className="w-4 h-4 fill-current" />
                  Pause
                </button>
              )}

              {gameState === 'PAUSED' && (
                <button
                  type="button"
                  onClick={resumeGame}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#DCFCE7] dark:bg-[#143B28] text-[#15803D] dark:text-[#86EFAC] text-xs sm:text-sm font-display font-semibold cursor-pointer hover:opacity-90 toon-btn-press"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Resume
                </button>
              )}

              {(gameState === 'PLAYING' || gameState === 'PAUSED') && (
                <>
                  <button
                    type="button"
                    onClick={handleEndGame}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FFE4E6] dark:bg-[#491D2A] text-[#BE123C] dark:text-[#FDA4AF] text-xs sm:text-sm font-display font-semibold cursor-pointer hover:opacity-90 toon-btn-press"
                  >
                    <Flag className="w-4 h-4" />
                    End Game
                  </button>

                  <button
                    type="button"
                    onClick={startGame}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F2F7FF] dark:bg-[#1E2E58] text-[#182542] dark:text-[#F8FAFF] text-xs sm:text-sm font-bold cursor-pointer hover:bg-[#E1EFFF] dark:hover:bg-[#273B70]"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Restart
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => setGameSfxOn((prev) => !prev)}
                aria-pressed={gameSfxOn}
                aria-label={gameSfxOn ? 'Mute game sounds' : 'Unmute game sounds'}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F2F7FF] dark:bg-[#1E2E58] text-[#182542] dark:text-[#F8FAFF] text-xs sm:text-sm font-bold cursor-pointer hover:bg-[#E1EFFF] dark:hover:bg-[#273B70]"
              >
                {gameSfxOn ? (
                  <Volume2 className="w-4 h-4 text-[#0284C7] dark:text-[#7DD3FC]" />
                ) : (
                  <VolumeX className="w-4 h-4 text-[#94A3B8]" />
                )}
              </button>
            </div>
          </div>

          {/* Interactive Canvas Arena */}
          <div className="relative rounded-2xl overflow-hidden border border-[#C9E2FA] dark:border-[#2B4073] select-none touch-none">
            <canvas
              ref={canvasRef}
              width={CANVAS_W}
              height={CANVAS_H}
              onPointerMove={(e) => {
                if (e.buttons === 1 || e.pointerType === 'touch') {
                  handlePointerMove(e.clientX);
                }
              }}
              onPointerDown={(e) => handlePointerMove(e.clientX)}
              className="block w-full h-auto cursor-pointer"
            />

            {/* Title Overlay */}
            {gameState === 'TITLE_MENU' && (
              <div className="absolute inset-0 bg-[#0D152B]/32 backdrop-blur-[2px] flex flex-col items-center justify-center p-6 text-center">
                <h3 className="font-display font-bold text-3xl sm:text-4xl text-white drop-shadow">
                  Ready to Catch Stars?
                </h3>
                <p className="mt-2 text-sm sm:text-base font-bold text-white/95 max-w-md drop-shadow">
                  Catch as many twinkling stars as you can in 60 seconds!
                </p>
                <button
                  type="button"
                  onClick={startGame}
                  className="mt-6 inline-flex items-center gap-2.5 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-[#FF5D8F] to-[#F59E0B] text-white font-display font-bold text-lg toon-shadow toon-btn-press cursor-pointer"
                >
                  <Play className="w-5 h-5 fill-current" />
                  Start Game
                </button>
              </div>
            )}

            {/* Paused Overlay */}
            {gameState === 'PAUSED' && (
              <div className="absolute inset-0 bg-[#0D152B]/50 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center">
                <h3 className="font-display font-bold text-3xl sm:text-4xl text-white">
                  Game Paused
                </h3>
                <p className="mt-2 text-sm sm:text-base font-bold text-white/90 tabular-nums">
                  Score: {score} · Time left: {timeLeft}s
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={resumeGame}
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-2xl bg-gradient-to-r from-[#10B981] to-[#0EA5E9] text-white font-display font-bold text-base toon-shadow toon-btn-press cursor-pointer"
                  >
                    <Play className="w-5 h-5 fill-current" />
                    Resume Game
                  </button>
                  <button
                    type="button"
                    onClick={handleEndGame}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#FF5D8F] text-white font-display font-bold text-base toon-shadow toon-btn-press cursor-pointer"
                  >
                    <Flag className="w-4 h-4" />
                    End Game
                  </button>
                  <button
                    type="button"
                    onClick={startGame}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white/95 text-[#182542] font-display font-bold text-base toon-shadow toon-btn-press cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Restart
                  </button>
                </div>
              </div>
            )}

            {/* Game Over Overlay */}
            {gameState === 'GAME_OVER' && (
              <div className="absolute inset-0 bg-[#0D152B]/58 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center">
                <h3 className="font-display font-bold text-3xl sm:text-4xl text-white">
                  {endReason === 'manual' ? 'Game Over!' : 'Time\u2019s Up! Awesome Job!'}
                </h3>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-6 text-white font-bold text-base sm:text-lg tabular-nums">
                  <span>Final Score: <strong className="text-[#FDE047]">{score}</strong></span>
                  <span>Stars Caught: <strong className="text-[#7DD3FC]">{caughtCount}</strong></span>
                  <span>Best Score: <strong className="text-[#F9A8D4]">{bestScore}</strong></span>
                </div>
                <button
                  type="button"
                  onClick={startGame}
                  className="mt-6 inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-[#0EA5E9] to-[#6366F1] text-white font-display font-bold text-base toon-shadow toon-btn-press cursor-pointer"
                >
                  <RotateCcw className="w-5 h-5" />
                  Play Again
                </button>
              </div>
            )}
          </div>

          {/* Mobile & Tablet Touch Controls */}
          <div className="mt-4 grid grid-cols-2 gap-4 max-w-md mx-auto">
            <button
              type="button"
              onPointerDown={() => {
                keysRef.current.left = true;
              }}
              onPointerUp={() => {
                keysRef.current.left = false;
              }}
              onPointerLeave={() => {
                keysRef.current.left = false;
              }}
              onPointerCancel={() => {
                keysRef.current.left = false;
              }}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-2xl bg-[#E0F2FE] dark:bg-[#1E335C] text-[#0369A1] dark:text-[#7DD3FC] font-display font-bold text-base active:scale-95 transition-transform select-none cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
              Left
            </button>
            <button
              type="button"
              onPointerDown={() => {
                keysRef.current.right = true;
              }}
              onPointerUp={() => {
                keysRef.current.right = false;
              }}
              onPointerLeave={() => {
                keysRef.current.right = false;
              }}
              onPointerCancel={() => {
                keysRef.current.right = false;
              }}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-2xl bg-[#E0F2FE] dark:bg-[#1E335C] text-[#0369A1] dark:text-[#7DD3FC] font-display font-bold text-base active:scale-95 transition-transform select-none cursor-pointer"
            >
              Right
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
