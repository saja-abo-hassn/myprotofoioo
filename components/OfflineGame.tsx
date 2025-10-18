import React, { useState, useEffect, useRef, useCallback } from 'react';

const GRID_SIZE = 20;
const CANVAS_SIZE = 400;
const SNAKE_COLOR = '#0ea5e9'; // sky-500
const FOOD_COLOR = '#14b8a6'; // teal-500
const GAME_SPEED = 150; // ms

const OfflineGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState([{ x: 10, y: 10 }]);
  const [food, setFood] = useState({ x: 15, y: 15 });
  const [direction, setDirection] = useState({ x: 0, y: -1 }); // Start moving up
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const touchStartRef = useRef<{ x: number, y: number } | null>(null);

  useEffect(() => {
    setHighScore(Number(localStorage.getItem('snakeHighScore')) || 0);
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

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    e.preventDefault();
    switch (e.key) {
      case 'ArrowUp':
        if (direction.y === 0) setDirection({ x: 0, y: -1 });
        break;
      case 'ArrowDown':
        if (direction.y === 0) setDirection({ x: 0, y: 1 });
        break;
      case 'ArrowLeft':
        if (direction.x === 0) setDirection({ x: -1, y: 0 });
        break;
      case 'ArrowRight':
        if (direction.x === 0) setDirection({ x: 1, y: 0 });
        break;
    }
  }, [direction]);
  
  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (!touchStartRef.current) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    
    if (Math.abs(dx) > Math.abs(dy)) { // Horizontal swipe
      if (dx > 0 && direction.x === 0) setDirection({ x: 1, y: 0 }); // Right
      else if (dx < 0 && direction.x === 0) setDirection({ x: -1, y: 0 }); // Left
    } else { // Vertical swipe
      if (dy > 0 && direction.y === 0) setDirection({ x: 0, y: 1 }); // Down
      else if (dy < 0 && direction.y === 0) setDirection({ x: 0, y: -1 }); // Up
    }
    touchStartRef.current = null;
  };

  useEffect(() => {
    if (!gameStarted || gameOver) return;
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameStarted, gameOver, handleKeyDown]);

  const gameLoop = useCallback(() => {
    const newSnake = [...snake];
    const head = { ...newSnake[0] };
    head.x += direction.x;
    head.y += direction.y;

    // Wall collision
    if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
      setGameOver(true);
      return;
    }

    // Self collision
    for (let i = 1; i < newSnake.length; i++) {
      if (head.x === newSnake[i].x && head.y === newSnake[i].y) {
        setGameOver(true);
        return;
      }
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
    if (!context) return;

    const scale = window.devicePixelRatio || 1;
    canvas.width = CANVAS_SIZE * scale;
    canvas.height = CANVAS_SIZE * scale;
    canvas.style.width = `${CANVAS_SIZE}px`;
    canvas.style.height = `${CANVAS_SIZE}px`;
    context.scale(scale, scale);

    const TILE_SIZE = CANVAS_SIZE / GRID_SIZE;

    // Clear canvas
    context.fillStyle = 'rgba(15, 23, 42, 0.5)'; // slate-900 with opacity
    context.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    
    // Draw snake
    context.fillStyle = SNAKE_COLOR;
    context.shadowColor = SNAKE_COLOR;
    context.shadowBlur = 10;
    snake.forEach(segment => {
      context.fillRect(segment.x * TILE_SIZE, segment.y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
    });

    // Draw food
    context.fillStyle = FOOD_COLOR;
    context.shadowColor = FOOD_COLOR;
    context.shadowBlur = 10;
    context.beginPath();
    context.arc(food.x * TILE_SIZE + TILE_SIZE / 2, food.y * TILE_SIZE + TILE_SIZE / 2, TILE_SIZE / 2.5, 0, 2 * Math.PI);
    context.fill();

    context.shadowBlur = 0;

  }, [snake, food, gameOver]);
  
  const startGame = () => {
    resetGame();
    setGameStarted(true);
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-4">
        <h1 className="text-3xl font-bold text-slate-200">You are offline</h1>
        <p className="text-slate-400 mt-2 mb-8">But you can still play a game!</p>

        <div className="relative glass-card p-4 sm:p-6 w-full max-w-sm sm:max-w-md mx-auto">
            <div className="flex justify-between items-center mb-4 text-slate-200 font-mono">
                <div>SCORE: {score}</div>
                <div>HIGH: {highScore}</div>
            </div>
            <div className="relative w-full" style={{paddingBottom: '100%'}}>
              <canvas
                ref={canvasRef}
                className="absolute top-0 left-0 w-full h-full rounded-md"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              />
              {(!gameStarted || gameOver) && (
                <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-sm flex flex-col items-center justify-center rounded-md animate-fade-in-up">
                  {gameOver && <h2 className="text-4xl font-extrabold text-red-500 mb-2">Game Over</h2>}
                  <button
                    onClick={startGame}
                    className="bg-gradient-to-r from-sky-500 to-teal-600 text-white font-bold py-3 px-8 rounded-full hover:from-sky-600 hover:to-teal-700 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-teal-500/20"
                  >
                    {gameOver ? 'Play Again' : 'Start Game'}
                  </button>
                </div>
              )}
            </div>
             <div className="text-slate-500 text-xs mt-4 text-center hidden sm:block">
                Use <kbd className="font-sans border border-slate-600 rounded px-1.5 py-0.5">Arrow Keys</kbd> to play
            </div>
            <div className="text-slate-500 text-xs mt-4 text-center sm:hidden">
                <span className="font-sans">Swipe</span> to play
            </div>
        </div>
    </div>
  );
};

export default OfflineGame;
