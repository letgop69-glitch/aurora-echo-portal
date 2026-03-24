import React from 'react';
import * as Icons from 'lucide-react';
import { Link } from 'react-router-dom';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function ExerciseCard({ exercise }) {
  const {
    id = '1',
    name = 'Exercise',
    muscleGroups = [],
    difficulty = 'Beginner',
    duration = '30s',
    reps = '10',
    image = 'https://images.pexels.com/photos/176782/pexels-photo-176782.jpeg',
    equipment = 'Bodyweight',
    category = 'Strength'
  } = exercise || {};

  const difficultyConfig = {
    Beginner: { color: 'bg-emerald-500/20 text-emerald-400', icon: 'Zap' },
    Intermediate: { color: 'bg-amber-500/20 text-amber-400', icon: 'Flame' },
    Advanced: { color: 'bg-rose-500/20 text-rose-400', icon: 'Trophy' }
  };

  const currentDifficulty = difficultyConfig[difficulty] || difficultyConfig.Beginner;

  return (
    <Link
      to={`/exercises/${id}`}
      className="group relative flex flex-col overflow-hidden rounded-xl bg-[#141418] transition-all duration-[250ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5E6AD2]/50"
      style={{
        boxShadow: '0 1px 0 rgba(255,255,255,0.05), 0 4px 24px rgba(0,0,0,0.6)'
      }}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[#0a0a0c]">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-[250ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/640x400/141418/5E6AD2?text=Exercise';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141418] via-transparent to-transparent opacity-80" />
        
        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium backdrop-blur-sm ${currentDifficulty.color}`}>
            <Icon name={currentDifficulty.icon} className="h-3 w-3" />
            {difficulty}
          </span>
        </div>

        <div className="absolute bottom-3 right-3 flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-md bg-black/50 px-2 py-1 text-xs font-medium text-white/80 backdrop-blur-sm">
            <Icon name="Clock" className="h-3 w-3" />
            {duration}
          </span>
          {reps && (
            <span className="inline-flex items-center gap-1 rounded-md bg-black/50 px-2 py-1 text-xs font-medium text-white/80 backdrop-blur-sm">
              <Icon name="Repeat" className="h-3 w-3" />
              {reps}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-3 flex items-start justify-between gap-3">
          <h3 className="text-base font-semibold leading-tight text-white transition-colors group-hover:text-[#5E6AD2]">
            {name}
          </h3>
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#5E6AD2]/10 text-[#5E6AD2] transition-all duration-[250ms] group-hover:bg-[#5E6AD2] group-hover:text-white">
            <Icon name="ArrowUpRight" className="h-4 w-4" />
          </div>
        </div>

        <div className="mb-3 flex flex-wrap gap-1.5">
          {muscleGroups.slice(0, 3).map((muscle, index) => (
            <span
              key={index}
              className="inline-flex items-center rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-xs font-medium text-white/70"
            >
              {muscle}
            </span>
          ))}
          {muscleGroups.length > 3 && (
            <span className="inline-flex items-center rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-xs font-medium text-white/50">
              +{muscleGroups.length - 3}
            </span>
          )}
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-3">
          <div className="flex items-center gap-1.5 text-xs text-white/50">
            <Icon name="Dumbbell" className="h-3.5 w-3.5" />
            <span>{equipment}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-white/50">
            <Icon name="Target" className="h-3.5 w-3.5" />
            <span>{category}</span>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 rounded-xl border border-white/5 transition-colors group-hover:border-[#5E6AD2]/30" />
      
      <div 
        className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-[250ms] group-hover:opacity-100"
        style={{
          boxShadow: '0 0 20px rgba(94,106,210,0.4), 0 4px 12px rgba(0,0,0,0.4)'
        }}
      />
    </Link>
  );
}

export default ExerciseCard;