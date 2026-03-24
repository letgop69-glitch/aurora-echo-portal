import React from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function PersonalBestList({ personalRecords = [] }) {
  const formatDate = (dateString) => {
    if (!dateString) return '—';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getExerciseIcon = (category) => {
    const iconMap = {
      push: 'ArrowUp',
      pull: 'ArrowDown',
      legs: 'Footprints',
      core: 'Target',
      hold: 'Timer',
      skill: 'Sparkles'
    };
    return iconMap[category?.toLowerCase()] || 'Dumbbell';
  };

  const formatValue = (value, unit) => {
    if (unit === 'seconds' || unit === 'sec') {
      const minutes = Math.floor(value / 60);
      const seconds = value % 60;
      if (minutes > 0) {
        return `${minutes}m ${seconds}s`;
      }
      return `${value}s`;
    }
    if (unit === 'reps') {
      return `${value} reps`;
    }
    if (unit === 'kg' || unit === 'lbs') {
      return `${value} ${unit}`;
    }
    return `${value} ${unit || ''}`;
  };

  if (!personalRecords || personalRecords.length === 0) {
    return (
      <div className="bg-[#141418] rounded-xl p-8 border border-white/5">
        <div className="flex flex-col items-center justify-center text-center py-8">
          <div className="w-16 h-16 rounded-full bg-[#5E6AD2]/10 flex items-center justify-center mb-4">
            <Icon name="Trophy" className="w-8 h-8 text-[#5E6AD2]" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">No Personal Records Yet</h3>
          <p className="text-white/50 text-sm max-w-xs">
            Start training and your personal bests will appear here as you progress.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#141418] rounded-xl border border-white/5 overflow-hidden shadow-[0_1px_0_rgba(255,255,255,0.05),0_4px_24px_rgba(0,0,0,0.6)]">
      <div className="px-6 py-5 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#5E6AD2]/10 flex items-center justify-center">
            <Icon name="Trophy" className="w-5 h-5 text-[#5E6AD2]" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white tracking-tight">Personal Bests</h2>
            <p className="text-sm text-white/40">{personalRecords.length} records</p>
          </div>
        </div>
      </div>

      <div className="divide-y divide-white/5">
        {personalRecords.map((record, index) => (
          <div
            key={record.id || index}
            className="px-6 py-4 flex items-center gap-4 hover:bg-white/[0.02] transition-all duration-250 group cursor-pointer"
            style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#5E6AD2]/20 to-[#5E6AD2]/5 flex items-center justify-center flex-shrink-0 group-hover:shadow-[0_0_20px_rgba(94,106,210,0.4)] transition-shadow duration-250">
              <Icon 
                name={getExerciseIcon(record.category)} 
                className="w-5 h-5 text-[#5E6AD2]" 
              />
            </div>

            <div className="flex-1 min-w-0">
              <h3 className="text-white font-medium truncate group-hover:text-[#5E6AD2] transition-colors duration-250">
                {record.exerciseName || record.name || 'Unknown Exercise'}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                {record.category && (
                  <span className="text-xs text-white/30 uppercase tracking-wider">
                    {record.category}
                  </span>
                )}
                {record.category && record.achievedAt && (
                  <span className="text-white/20">·</span>
                )}
                {record.achievedAt && (
                  <span className="text-xs text-white/30">
                    {formatDate(record.achievedAt)}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3 flex-shrink-0">
              <div className="text-right">
                <div className="text-lg font-semibold text-white tabular-nums">
                  {formatValue(record.value, record.unit)}
                </div>
                {record.previousValue && record.previousValue < record.value && (
                  <div className="flex items-center justify-end gap-1 text-xs text-emerald-400">
                    <Icon name="TrendingUp" className="w-3 h-3" />
                    <span>+{formatValue(record.value - record.previousValue, record.unit)}</span>
                  </div>
                )}
              </div>
              <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-250">
                <Icon name="ChevronRight" className="w-4 h-4 text-white/40" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {personalRecords.length > 5 && (
        <div className="px-6 py-4 border-t border-white/5">
          <button className="w-full py-2.5 rounded-lg bg-white/5 text-white/60 text-sm font-medium hover:bg-[#5E6AD2]/10 hover:text-[#5E6AD2] transition-all duration-250 flex items-center justify-center gap-2">
            <span>View All Records</span>
            <Icon name="ArrowRight" className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

export default PersonalBestList;