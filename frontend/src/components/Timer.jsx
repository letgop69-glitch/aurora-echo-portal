import React, { useState, useEffect, useCallback, useRef } from 'react';
import * as Icons from 'lucide-react';

function Timer({ duration = 60, onEnd }) {
  const [timeRemaining, setTimeRemaining] = useState(duration);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef(null);
  const hasEndedRef = useRef(false);

  const PlayIcon = Icons?.Play || Icons.HelpCircle;
  const PauseIcon = Icons?.Pause || Icons.HelpCircle;
  const RotateCcwIcon = Icons?.RotateCcw || Icons.HelpCircle;
  const CheckCircleIcon = Icons?.CheckCircle || Icons.HelpCircle;

  const formatTime = useCallback((seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }, []);

  const progress = ((duration - timeRemaining) / duration) * 100;
  const circumference = 2 * Math.PI * 88;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const handleStart = useCallback(() => {
    if (timeRemaining <= 0) return;
    setIsRunning(true);
    setIsPaused(false);
    hasEndedRef.current = false;
  }, [timeRemaining]);

  const handlePause = useCallback(() => {
    setIsPaused(true);
    clearTimer();
  }, [clearTimer]);

  const handleResume = useCallback(() => {
    setIsPaused(false);
  }, []);

  const handleReset = useCallback(() => {
    clearTimer();
    setTimeRemaining(duration);
    setIsRunning(false);
    setIsPaused(false);
    hasEndedRef.current = false;
  }, [duration, clearTimer]);

  useEffect(() => {
    setTimeRemaining(duration);
    setIsRunning(false);
    setIsPaused(false);
    hasEndedRef.current = false;
    clearTimer();
  }, [duration, clearTimer]);

  useEffect(() => {
    if (isRunning && !isPaused && timeRemaining > 0) {
      intervalRef.current = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            clearTimer();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearTimer();
  }, [isRunning, isPaused, clearTimer]);

  useEffect(() => {
    if (timeRemaining === 0 && isRunning && !hasEndedRef.current) {
      hasEndedRef.current = true;
      setIsRunning(false);
      if (onEnd && typeof onEnd === 'function') {
        onEnd();
      }
    }
  }, [timeRemaining, isRunning, onEnd]);

  const isComplete = timeRemaining === 0;

  return (
    <div className="flex flex-col items-center justify-center p-6">
      <div className="relative w-52 h-52 flex items-center justify-center">
        <svg
          className="absolute inset-0 w-full h-full -rotate-90"
          viewBox="0 0 200 200"
        >
          <circle
            cx="100"
            cy="100"
            r="88"
            fill="none"
            stroke="rgba(94, 106, 210, 0.15)"
            strokeWidth="8"
          />
          <circle
            cx="100"
            cy="100"
            r="88"
            fill="none"
            stroke={isComplete ? '#22c55e' : '#5E6AD2'}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-300 ease-out"
            style={{
              filter: isRunning && !isPaused ? 'drop-shadow(0 0 8px rgba(94, 106, 210, 0.5))' : 'none',
            }}
          />
        </svg>

        <div className="relative z-10 flex flex-col items-center">
          {isComplete ? (
            <div className="flex flex-col items-center gap-2">
              <CheckCircleIcon className="w-10 h-10 text-green-500" />
              <span className="text-lg font-medium text-green-500 tracking-wide">Complete</span>
            </div>
          ) : (
            <span
              className="text-5xl font-light tracking-tight text-white tabular-nums"
              style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}
            >
              {formatTime(timeRemaining)}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3 mt-8">
        {!isRunning && !isComplete && (
          <button
            onClick={handleStart}
            className="flex items-center justify-center w-14 h-14 rounded-lg bg-[#5E6AD2] text-white transition-all duration-250 hover:-translate-y-0.5 active:scale-95"
            style={{
              boxShadow: '0 0 20px rgba(94,106,210,0.4), 0 4px 12px rgba(0,0,0,0.4)',
            }}
          >
            <PlayIcon className="w-6 h-6 ml-0.5" />
          </button>
        )}

        {isRunning && !isPaused && !isComplete && (
          <button
            onClick={handlePause}
            className="flex items-center justify-center w-14 h-14 rounded-lg bg-[#141418] border border-white/10 text-white transition-all duration-250 hover:-translate-y-0.5 active:scale-95"
            style={{
              boxShadow: '0 1px 0 rgba(255,255,255,0.05), 0 4px 24px rgba(0,0,0,0.6)',
            }}
          >
            <PauseIcon className="w-6 h-6" />
          </button>
        )}

        {isPaused && !isComplete && (
          <button
            onClick={handleResume}
            className="flex items-center justify-center w-14 h-14 rounded-lg bg-[#5E6AD2] text-white transition-all duration-250 hover:-translate-y-0.5 active:scale-95"
            style={{
              boxShadow: '0 0 20px rgba(94,106,210,0.4), 0 4px 12px rgba(0,0,0,0.4)',
            }}
          >
            <PlayIcon className="w-6 h-6 ml-0.5" />
          </button>
        )}

        {(isRunning || isPaused || isComplete) && (
          <button
            onClick={handleReset}
            className="flex items-center justify-center w-14 h-14 rounded-lg bg-[#141418] border border-white/10 text-white/70 transition-all duration-250 hover:text-white hover:-translate-y-0.5 active:scale-95"
            style={{
              boxShadow: '0 1px 0 rgba(255,255,255,0.05), 0 4px 24px rgba(0,0,0,0.6)',
            }}
          >
            <RotateCcwIcon className="w-5 h-5" />
          </button>
        )}
      </div>

      {isPaused && (
        <span className="mt-4 text-sm text-white/50 font-medium tracking-wide uppercase">
          Paused
        </span>
      )}
    </div>
  );
}

export default Timer;
