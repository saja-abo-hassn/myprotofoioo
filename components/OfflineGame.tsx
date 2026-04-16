import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useLocalization } from '../hooks/useLocalization';

const GRID_SIZE = 20;
const SNAKE_COLOR = '#0ea5e9'; // sky-500
const FOOD_COLOR = '#14b8a6'; // teal-500
const GAME_SPEED = 150; // ms

const OfflineGame: React.FC = () => {
  const { language, t } = useLocalization();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const [snake, setSnake] = useState([{ x: 10, y: 10 }]);
  const [food, setFood] = useState({ x: 15, y: 15 });
  const [direction, setDirection] = useState({ x: 0, y: -1 }); // Start moving up
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [canvasSize, setCanvasSize] = useState(300);
  const touchStartRef = useRef<{ x: number, y: number } | null>(null);

  useEffect(() => {
    setHighScore(Number(localStorage.getItem('snakeHighScore')) || 0);
  }, []);
  
  // Make the canvas responsive
  useEffect(() => {
    const updateCanvasSize = () => {
        if (canvasContainerRef.current) {
            setCanvasSize(canvasContainerRef.current.offsetWidth);
        }
    };
    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);
    return () => window.removeEventListener('resize', updateCanvasSize);
  }, []);


  const triggerHapticFeedback = (type: 'light' | 'heavy' = 'light') => {
    if (navigator.vibrate) {
      navigator.vibrate(type === 'light' ? 10 : 50);
    }
  };
  
  const generateFood = useCallback(() => {
    let newFoodPosition;
    do {
      newFoodPosition = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
    } while (snake.some(segment => segment.x === newFoodPosition.x && segment.y === newFoodPosition.y));
    setFood(newFoodPosition);
  }, [snake]);

  const resetGame = useCallback(() => {
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('snakeHighScore', score.toString());
    }
    setSnake([{ x: 10, y: 10 }]);
    setDirection({ x: 0, y: -1 });
    generateFood();
    setGameOver(false);
    setScore(0);
    setGameStarted(false);
    triggerHapticFeedback('heavy');
  }, [score, highScore, generateFood]);

  // Unified direction change handler
  const handleDirectionChange = useCallback((newDir: { x: number, y: number }) => {
    if (newDir.y !== 0 && direction.y === 0) { // Moving vertically from horizontal
        setDirection(newDir);
    } else if (newDir.x !== 0 && direction.x === 0) { // Moving horizontally from vertical
        setDirection(newDir);
    }
  }, [direction]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    e.preventDefault();
    if (!gameStarted || gameOver) return;
    switch (e.key) {
        case 'ArrowUp': handleDirectionChange({ x: 0, y: -1 }); break;
        case 'ArrowDown': handleDirectionChange({ x: 0, y: 1 }); break;
        case 'ArrowLeft': handleDirectionChange({ x: -1, y: 0 }); break;
        case 'ArrowRight': handleDirectionChange({ x: 1, y: 0 }); break;
    }
  }, [gameStarted, gameOver, handleDirectionChange]);

  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (!gameStarted || gameOver) return;
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (!touchStartRef.current || !gameStarted || gameOver) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    
    if (Math.abs(dx) > Math.abs(dy)) { // Horizontal swipe
      if (dx > 0) handleDirectionChange({ x: 1, y: 0 }); // Right
      else handleDirectionChange({ x: -1, y: 0 }); // Left
    } else { // Vertical swipe
      if (dy > 0) handleDirectionChange({ x: 0, y: 1 }); // Down
      else handleDirectionChange({ x: 0, y: -1 }); // Up
    }
    touchStartRef.current = null;
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const gameLoop = useCallback(() => {
    const newSnake = [...snake];
    const head = { ...newSnake[0] };
    head.x += direction.x;
    head.y += direction.y;

    if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE || newSnake.some(segment => segment.x === head.x && segment.y === head.y)) {
      setGameOver(true);
      return;
    }
    
    newSnake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
      setScore(s => s + 10);
      generateFood();
      triggerHapticFeedback();
    } else {
      newSnake.pop();
    }
    
    setSnake(newSnake);
  }, [snake, direction, food, generateFood]);

  useEffect(() => {
    if (!gameStarted || gameOver) return;
    const interval = setInterval(gameLoop, GAME_SPEED);
    return () => clearInterval(interval);
  }, [gameStarted, gameOver, gameLoop]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!context || canvasSize === 0) return;

    const scale = window.devicePixelRatio || 1;
    canvas.width = canvasSize * scale;
    canvas.height = canvasSize * scale;
    canvas.style.width = `${canvasSize}px`;
    canvas.style.height = `${canvasSize}px`;
    context.scale(scale, scale);

    const TILE_SIZE = canvasSize / GRID_SIZE;

    context.fillStyle = 'rgba(15, 23, 42, 0.5)';
    context.fillRect(0, 0, canvasSize, canvasSize);
    
    context.fillStyle = SNAKE_COLOR;
    context.shadowColor = SNAKE_COLOR;
    context.shadowBlur = 10;
    snake.forEach(segment => {
      context.fillRect(segment.x * TILE_SIZE, segment.y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
    });

    context.fillStyle = FOOD_COLOR;
    context.shadowColor = FOOD_COLOR;
    context.shadowBlur = 10;
    context.beginPath();
    context.arc(food.x * TILE_SIZE + TILE_SIZE / 2, food.y * TILE_SIZE + TILE_SIZE / 2, TILE_SIZE / 2.5, 0, 2 * Math.PI);
    context.fill();
    context.shadowBlur = 0;
  }, [snake, food, gameOver, canvasSize]);
  
  const startGame = () => {
    setGameStarted(true);
  }

  const ControlButton: React.FC<{ icon: string; onClick: () => void; ariaLabel: string }> = ({ icon, onClick, ariaLabel }) => (
    <button
        onClick={onClick}
        className="w-16 h-16 glass-card !rounded-full text-white shadow-lg flex items-center justify-center transition-all duration-300 active:scale-90"
        aria-label={ariaLabel}
    >
        <i className={`fas ${icon} text-xl`}></i>
    </button>
  );

  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-4">
        <h1 className="text-3xl font-bold text-slate-200">{t.OFFLINE_GAME.title}</h1>
        <p className="text-slate-400 mt-2 mb-8">{t.OFFLINE_GAME.subtitle}</p>

        <div className="relative glass-card p-4 sm:p-6 w-full max-w-sm sm:max-w-md mx-auto">
            <div className={`flex justify-between items-center mb-4 text-slate-200 font-mono ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <div>{t.OFFLINE_GAME.score}: {score}</div>
                <div>{t.OFFLINE_GAME.highScore}: {highScore}</div>
            </div>
            <div ref={canvasContainerRef} className="relative w-full aspect-square">
              <canvas
                ref={canvasRef}
                className="absolute top-0 left-0 w-full h-full rounded-md"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              />
              {(!gameStarted || gameOver) && (
                <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-sm flex flex-col items-center justify-center rounded-md animate-fade-in-up">
                  {gameOver && <h2 className="text-4xl font-extrabold text-red-500 mb-2">{t.OFFLINE_GAME.gameOver}</h2>}
                  <button
                    onClick={gameOver ? resetGame : startGame}
                    className="bg-gradient-to-r from-sky-500 to-teal-600 text-white font-bold py-3 px-8 rounded-full hover:from-sky-600 hover:to-teal-700 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-teal-500/20"
                  >
                    {gameOver ? t.OFFLINE_GAME.playAgain : t.OFFLINE_GAME.startGame}
                  </button>
                </div>
              )}
            </div>
            
            <div className="mt-6 sm:hidden">
              <div className="grid grid-cols-3 grid-rows-3 gap-3 w-48 mx-auto">
                  <div className="col-start-2 row-start-1 flex justify-center">
                      <ControlButton icon="fa-arrow-up" onClick={() => handleDirectionChange({ x: 0, y: -1 })} ariaLabel={t.OFFLINE_GAME.moveUp} />
                  </div>
                  <div className="col-start-1 row-start-2 flex justify-center">
                      <ControlButton icon="fa-arrow-left" onClick={() => handleDirectionChange({ x: -1, y: 0 })} ariaLabel={t.OFFLINE_GAME.moveLeft} />
                  </div>
                  <div className="col-start-3 row-start-2 flex justify-center">
                      <ControlButton icon="fa-arrow-right" onClick={() => handleDirectionChange({ x: 1, y: 0 })} ariaLabel={t.OFFLINE_GAME.moveRight} />
                  </div>
                  <div className="col-start-2 row-start-3 flex justify-center">
                      <ControlButton icon="fa-arrow-down" onClick={() => handleDirectionChange({ x: 0, y: 1 })} ariaLabel={t.OFFLINE_GAME.moveDown} />
                  </div>
              </div>
            </div>

            <div className="text-slate-500 text-xs mt-4 text-center hidden sm:block">
                {t.OFFLINE_GAME.desktopHint}
            </div>
            <div className="text-slate-500 text-xs mt-4 text-center sm:hidden">
                {t.OFFLINE_GAME.mobileHint}
            </div>
        </div>
    </div>
  );
};

export default OfflineGame;