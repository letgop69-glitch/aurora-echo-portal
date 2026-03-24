import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function WorkoutProgramList({ programs = [] }) {
  const getDifficultyColor = (difficulty) => {
    const level = difficulty?.toLowerCase() || 'beginner';
    if (level === 'beginner') return 'text-emerald-400';
    if (level === 'intermediate') return 'text-amber-400';
    if (level === 'advanced') return 'text-red-400';
    return 'text-[#5E6AD2]';
  };

  const getDifficultyIcon = (difficulty) => {
    const level = difficulty?.toLowerCase() || 'beginner';
    if (level === 'beginner') return 'Zap';
    if (level === 'intermediate') return 'Flame';
    if (level === 'advanced') return 'Trophy';
    return 'Target';
  };

  if (!programs || programs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-6">
        <div className="w-16 h-16 rounded-2xl bg-[#141418] flex items-center justify-center mb-6">
          <Icon name="Dumbbell" className="w-8 h-8 text-[#5E6AD2]" />
        </div>
        <h3 className="text-xl font-semibold text-white mb-2">No Programs Found</h3>
        <p className="text-gray-400 text-center max-w-md">
          Start your calisthenics journey by exploring our curated workout programs.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {programs.map((program) => (
          <Link
            key={program.id}
            to={`/programs/${program.id}`}
            className="group relative bg-[#141418] rounded-xl overflow-hidden transition-all duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5"
            style={{
              boxShadow: '0 1px 0 rgba(255,255,255,0.05), 0 4px 24px rgba(0,0,0,0.6)'
            }}
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-250 pointer-events-none"
              style={{
                boxShadow: '0 0 20px rgba(94,106,210,0.4), 0 4px 12px rgba(0,0,0,0.4)'
              }}
            />
            
            <div className="relative h-48 overflow-hidden">
              <img
                src={program.image || 'https://images.pexels.com/photos/176782/pexels-photo-176782.jpeg'}
                alt={program.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://placehold.co/800x600/141418/5E6AD2?text=Workout+Program';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141418] via-transparent to-transparent" />
              
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/60 backdrop-blur-sm text-sm font-medium ${getDifficultyColor(program.difficulty)}`}>
                  <Icon name={getDifficultyIcon(program.difficulty)} className="w-3.5 h-3.5" />
                  {program.difficulty || 'Beginner'}
                </span>
              </div>

              {program.featured && (
                <div className="absolute top-4 right-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FF3621]/90 backdrop-blur-sm text-sm font-medium text-white">
                    <Icon name="Star" className="w-3.5 h-3.5 fill-current" />
                    Featured
                  </span>
                </div>
              )}
            </div>

            <div className="p-6">
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#5E6AD2] transition-colors duration-250">
                {program.name}
              </h3>
              
              <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-2">
                {program.description}
              </p>

              <div className="flex items-center gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-1.5">
                  <Icon name="Calendar" className="w-4 h-4" />
                  <span>{program.duration || '4 weeks'}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Icon name="Clock" className="w-4 h-4" />
                  <span>{program.sessionsPerWeek || 3}x/week</span>
                </div>
                {program.exerciseCount && (
                  <div className="flex items-center gap-1.5">
                    <Icon name="Activity" className="w-4 h-4" />
                    <span>{program.exerciseCount} exercises</span>
                  </div>
                )}
              </div>

              {program.skills && program.skills.length > 0 && (
                <div className="mt-4 pt-4 border-t border-white/5">
                  <div className="flex flex-wrap gap-2">
                    {program.skills.slice(0, 3).map((skill, index) => (
                      <span
                        key={index}
                        className="px-2.5 py-1 rounded-md bg-[#5E6AD2]/10 text-[#5E6AD2] text-xs font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                    {program.skills.length > 3 && (
                      <span className="px-2.5 py-1 rounded-md bg-white/5 text-gray-500 text-xs font-medium">
                        +{program.skills.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#5E6AD2] to-[#FF3621] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-250 origin-left" />
          </Link>
        ))}
      </div>
    </div>
  );
}

export default WorkoutProgramList;
