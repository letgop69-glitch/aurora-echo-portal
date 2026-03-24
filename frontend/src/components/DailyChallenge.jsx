import React, { useState } from 'react';
import * as Icons from 'lucide-react';

function DailyChallenge({ challenge }) {
  const [isCompleted, setIsCompleted] = useState(challenge?.completed || false);
  const [isLogging, setIsLogging] = useState(false);

  const Icon = ({ name, ...props }) => {
    const LucideIcon = Icons?.[name] || Icons.HelpCircle;
    return <LucideIcon {...props} />;
  };

  const handleLogChallenge = () => {
    setIsLogging(true);
    setTimeout(() => {
      setIsCompleted(true);
      setIsLogging(false);
    }, 600);
  };

  const defaultChallenge = {
    title: 'Daily Push-Up Challenge',
    description: 'Complete 50 push-ups throughout the day. Break them into sets of 10 for optimal recovery.',
    targetReps: 50,
    currentReps: 0,
    difficulty: 'Intermediate',
    muscleGroups: ['Chest', 'Triceps', 'Shoulders'],
    estimatedTime: '15 min',
    points: 100,
  };

  const data = challenge || defaultChallenge;
  const progress = isCompleted ? 100 : Math.round((data.currentReps / data.targetReps) * 100);

  return (
    <div
      className="relative overflow-hidden rounded-xl bg-[#141418] border border-white/5 transition-all duration-250 hover:-translate-y-0.5"
      style={{
        boxShadow: '0 1px 0 rgba(255,255,255,0.05), 0 4px 24px rgba(0,0,0,0.6)',
        fontFamily: "'Inter', sans-serif",
        fontFeatureSettings: "'cv02','cv03','cv04','cv11'",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#5E6AD2]/5 to-transparent pointer-events-none" />
      
      <div className="relative p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div 
              className="flex items-center justify-center w-10 h-10 rounded-lg bg-[#5E6AD2]/10 border border-[#5E6AD2]/20"
              style={{ boxShadow: '0 0 20px rgba(94,106,210,0.15)' }}
            >
              <Icon name="Flame" className="w-5 h-5 text-[#5E6AD2]" />
            </div>
            <div>
              <span className="text-xs font-medium uppercase tracking-wider text-[#5E6AD2]">Today's Challenge</span>
              <h3 className="text-lg font-semibold text-white mt-0.5">{data.title}</h3>
            </div>
          </div>
          
          {isCompleted && (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              <Icon name="CheckCircle2" className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-xs font-medium text-emerald-400">Completed</span>
            </div>
          )}
        </div>

        <p className="text-sm text-white/60 leading-relaxed mb-5">
          {data.description}
        </p>

        <div className="grid grid-cols-3 gap-3 mb-5">
          <div className="flex flex-col items-center p-3 rounded-lg bg-white/[0.02] border border-white/5">
            <Icon name="Target" className="w-4 h-4 text-white/40 mb-1.5" />
            <span className="text-xs text-white/40">Target</span>
            <span className="text-sm font-semibold text-white">{data.targetReps} reps</span>
          </div>
          <div className="flex flex-col items-center p-3 rounded-lg bg-white/[0.02] border border-white/5">
            <Icon name="Clock" className="w-4 h-4 text-white/40 mb-1.5" />
            <span className="text-xs text-white/40">Duration</span>
            <span className="text-sm font-semibold text-white">{data.estimatedTime}</span>
          </div>
          <div className="flex flex-col items-center p-3 rounded-lg bg-white/[0.02] border border-white/5">
            <Icon name="Zap" className="w-4 h-4 text-white/40 mb-1.5" />
            <span className="text-xs text-white/40">Points</span>
            <span className="text-sm font-semibold text-white">+{data.points}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-5">
          {data.muscleGroups.map((muscle, index) => (
            <span
              key={index}
              className="px-2.5 py-1 text-xs font-medium text-white/70 bg-white/5 rounded-md border border-white/5"
            >
              {muscle}
            </span>
          ))}
          <span className="px-2.5 py-1 text-xs font-medium text-[#FF3621] bg-[#FF3621]/10 rounded-md border border-[#FF3621]/20">
            {data.difficulty}
          </span>
        </div>

        <div className="mb-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-white/40">Progress</span>
            <span className="text-xs font-semibold text-white">{progress}%</span>
          </div>
          <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500 ease-out"
              style={{
                width: `${progress}%`,
                background: isCompleted 
                  ? 'linear-gradient(90deg, #10b981, #34d399)' 
                  : 'linear-gradient(90deg, #5E6AD2, #7c85e0)',
                boxShadow: isCompleted 
                  ? '0 0 12px rgba(16,185,129,0.4)' 
                  : '0 0 12px rgba(94,106,210,0.4)',
              }}
            />
          </div>
        </div>

        <button
          onClick={handleLogChallenge}
          disabled={isCompleted || isLogging}
          className={`w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-medium text-sm transition-all duration-250 ${
            isCompleted
              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 cursor-default'
              : 'bg-[#5E6AD2] text-white hover:bg-[#6b77db] active:scale-[0.98]'
          }`}
          style={{
            boxShadow: isCompleted 
              ? 'none' 
              : '0 0 20px rgba(94,106,210,0.4), 0 4px 12px rgba(0,0,0,0.4)',
          }}
        >
          {isLogging ? (
            <>
              <Icon name="Loader2" className="w-4 h-4 animate-spin" />
              <span>Logging...</span>
            </>
          ) : isCompleted ? (
            <>
              <Icon name="CheckCircle2" className="w-4 h-4" />
              <span>Challenge Completed</span>
            </>
          ) : (
            <>
              <Icon name="Plus" className="w-4 h-4" />
              <span>Log Challenge</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default DailyChallenge;
