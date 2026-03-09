import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Character } from '../data/characters';

interface RouletteProps {
  characters: Character[];
  onWinner: (winner: Character) => void;
}

const COLORS = [
  '#ef4444', // red-500
  '#f97316', // orange-500
  '#f59e0b', // amber-500
  '#eab308', // yellow-500
  '#84cc16', // lime-500
  '#22c55e', // green-500
  '#10b981', // emerald-500
  '#14b8a6', // teal-500
  '#06b6d4', // cyan-500
  '#0ea5e9', // sky-500
  '#3b82f6', // blue-500
  '#6366f1', // indigo-500
  '#8b5cf6', // violet-500
  '#a855f7', // purple-500
  '#d946ef', // fuchsia-500
  '#ec4899', // pink-500
  '#f43f5e', // rose-500
];

export const Roulette: React.FC<RouletteProps> = ({ characters, onWinner }) => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  
  const numSegments = characters.length;
  const segmentAngle = 360 / numSegments;

  const spinWheel = () => {
    if (isSpinning || numSegments === 0) return;

    setIsSpinning(true);

    // Calculate a random extra rotation (between 5 and 10 full spins)
    const extraSpins = Math.floor(Math.random() * 5 + 5) * 360;
    const randomAngle = Math.floor(Math.random() * 360);
    
    const newRotation = rotation + extraSpins + randomAngle;
    setRotation(newRotation);

    // Calculate winner
    // The pointer is at the top (0 degrees).
    // The wheel rotates clockwise.
    // The angle of the wheel relative to the pointer is (360 - (newRotation % 360))
    const normalizedRotation = newRotation % 360;
    const pointerAngle = (360 - normalizedRotation) % 360;
    
    // Find which segment contains the pointerAngle
    const winnerIndex = Math.floor(pointerAngle / segmentAngle);
    const winner = characters[winnerIndex];

    setTimeout(() => {
      setIsSpinning(false);
      onWinner(winner);
    }, 5000); // 5 seconds spin duration
  };

  if (numSegments === 0) {
    return (
      <div className="flex items-center justify-center w-64 h-64 sm:w-80 sm:h-80 rounded-full border-4 border-slate-200 bg-slate-50 text-slate-400 text-center p-4">
        Select at least one character to spin the wheel
      </div>
    );
  }

  // Generate conic-gradient for the wheel
  const gradientStops = characters.map((_, i) => {
    const startAngle = i * segmentAngle;
    const endAngle = (i + 1) * segmentAngle;
    const color = COLORS[i % COLORS.length];
    return `${color} ${startAngle}deg ${endAngle}deg`;
  }).join(', ');

  return (
    <div className="relative flex flex-col items-center">
      {/* Pointer */}
      <div className="absolute -top-4 z-10 w-0 h-0 border-l-[16px] border-l-transparent border-r-[16px] border-r-transparent border-t-[24px] border-t-slate-800 drop-shadow-md" />
      
      {/* Wheel Container */}
      <div className="relative w-64 h-64 sm:w-96 sm:h-96 rounded-full border-4 border-slate-800 shadow-xl overflow-hidden">
        <motion.div
          className="w-full h-full rounded-full"
          style={{
            background: `conic-gradient(${gradientStops})`
          }}
          animate={{ rotate: rotation }}
          transition={{ duration: 5, ease: [0.2, 0.8, 0.1, 1] }} // cubic-bezier for smooth deceleration
        >
          {/* Labels */}
          {characters.map((char, i) => {
            const rotationAngle = i * segmentAngle + segmentAngle / 2;
            return (
              <div
                key={char.id}
                className="absolute w-full h-full flex items-start justify-center pt-4"
                style={{
                  transform: `rotate(${rotationAngle}deg)`,
                  transformOrigin: '50% 50%',
                }}
              >
                <span 
                  className="text-white font-bold text-xs sm:text-sm drop-shadow-md"
                  style={{
                    writingMode: 'vertical-rl',
                    textOrientation: 'mixed',
                    transform: 'rotate(180deg)'
                  }}
                >
                  {char.name}
                </span>
              </div>
            );
          })}
        </motion.div>
        
        {/* Center dot */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-slate-800 border-2 border-white shadow-inner z-20" />
      </div>

      <button
        onClick={spinWheel}
        disabled={isSpinning}
        className="mt-8 px-8 py-3 bg-indigo-600 text-white font-bold rounded-full shadow-lg hover:bg-indigo-700 hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
      >
        {isSpinning ? 'SPINNING...' : 'SPIN THE WHEEL'}
      </button>
    </div>
  );
};
