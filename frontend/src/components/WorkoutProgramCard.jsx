import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

function WorkoutProgramCard({ program }) {
  const getDifficultyConfig = (difficulty) => {
    const configs = {
      beginner: {
        label: 'Beginner',
        color: 'text-emerald-400',
        bgColor: 'bg-emerald-400/10',
        bars: 1
      },
      intermediate: {
        label: 'Intermediate',
        color: 'text-amber-400',
        bgColor: 'bg-amber-400/10',
        bars: 2
      },
      advanced: {
        label: 'Advanced',
        color: 'text-red-400',
        bgColor: 'bg-red-400/10',
        bars: 3
      }
    };
    return configs[difficulty?.toLowerCase()] || configs.beginner;
  };

  const difficultyConfig = getDifficultyConfig(program?.difficulty);

  const DifficultyBars = () => (
    <div className="flex items-center gap-1">
      {[1, 2, 3].map((bar) => (
        <div
          key={bar}
          className={`h-2.5 w-1 rounded-full transition-colors duration-200 ${
            bar <= difficultyConfig.bars
              ? difficultyConfig.color.replace('text-', 'bg-')
              : 'bg-white/20'
          }`}
        />
      ))}
    </div>
  );

  const ClockIcon = Icons?.Clock || Icons.HelpCircle;
  const UsersIcon = Icons?.Users || Icons.HelpCircle;
  const ChevronRightIcon = Icons?.ChevronRight || Icons.HelpCircle;

  return (
    <Link
      to={`/programs/${program?.id || ''}`}
      className="group relative block overflow-hidden rounded-xl bg-[#141418] transition-all duration-[250ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5"
      style={{
        boxShadow: '0 1px 0 rgba(255,255,255,0.05), 0 4px 24px rgba(0,0,0,0.6)'
      }}
    >
      <div className="absolute inset-0 rounded-xl opacity-0 transition-opacity duration-[250ms] group-hover:opacity-100" style={{ boxShadow: '0 0 20px rgba(94,106,210,0.4), 0 4px 12px rgba(0,0,0,0.4)' }} />
      
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={program?.image || 'https://images.pexels.com/photos/176782/pexels-photo-176782.jpeg'}
          alt={program?.title || 'Workout Program'}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/800x500/141418/5E6AD2?text=Workout';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141418] via-[#141418]/40 to-transparent" />
        
        <div className="absolute left-3 top-3">
          <span className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium backdrop-blur-sm ${difficultyConfig.bgColor} ${difficultyConfig.color}`}>
            <DifficultyBars />
            {difficultyConfig.label}
          </span>
        </div>
      </div>

      <div className="relative p-4">
        <h3 className="mb-2 text-lg font-semibold tracking-tight text-white transition-colors duration-200 group-hover:text-[#5E6AD2]" style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}>
          {program?.title || 'Workout Program'}
        </h3>

        <div className="flex items-center gap-4 text-sm text-white/60">
          {program?.duration && (
            <div className="flex items-center gap-1.5">
              <ClockIcon className="h-3.5 w-3.5" />
              <span>{program.duration}</span>
            </div>
          )}
          {program?.participants && (
            <div className="flex items-center gap-1.5">
              <UsersIcon className="h-3.5 w-3.5" />
              <span>{program.participants.toLocaleString()}</span>
            </div>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3">
          <span className="text-xs font-medium uppercase tracking-wider text-white/40">
            {program?.workoutCount || 0} workouts
          </span>
          <div className="flex items-center gap-1 text-sm font-medium text-[#5E6AD2] opacity-0 transition-all duration-200 group-hover:opacity-100">
            <span>Start</span>
            <ChevronRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </div>
        </div>
      </div>
    </Link>
  );
}

export default WorkoutProgramCard;
