import React from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Sparkline = ({ data, color = '#5E6AD2', height = 40 }) => {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const width = 120;
  const padding = 2;
  
  const points = data.map((value, index) => {
    const x = padding + (index / (data.length - 1)) * (width - padding * 2);
    const y = height - padding - ((value - min) / range) * (height - padding * 2);
    return `${x},${y}`;
  }).join(' ');

  const areaPoints = `${padding},${height - padding} ${points} ${width - padding},${height - padding}`;

  return (
    <svg width={width} height={height} className="overflow-visible">
      <defs>
        <linearGradient id={`gradient-${color.replace('#', '')}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon
        points={areaPoints}
        fill={`url(#gradient-${color.replace('#', '')})`}
      />
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx={width - padding}
        cy={height - padding - ((data[data.length - 1] - min) / range) * (height - padding * 2)}
        r="3"
        fill={color}
      />
    </svg>
  );
};

function StatsQuickView({ summary }) {
  const defaultSummary = {
    workoutsThisWeek: 4,
    workoutsTrend: [2, 3, 2, 4, 3, 5, 4],
    totalMinutes: 185,
    minutesTrend: [30, 45, 25, 50, 35, 55, 45],
    skillsUnlocked: 12,
    skillsTrend: [8, 8, 9, 10, 10, 11, 12],
    currentStreak: 7,
    streakTrend: [1, 2, 3, 4, 5, 6, 7],
    todayStats: {
      completed: true,
      duration: 45,
      exercises: 8,
      volume: 156
    }
  };

  const data = summary || defaultSummary;

  const stats = [
    {
      label: 'Workouts',
      value: data.workoutsThisWeek,
      suffix: 'this week',
      trend: data.workoutsTrend,
      color: '#5E6AD2',
      icon: 'Dumbbell'
    },
    {
      label: 'Training Time',
      value: data.totalMinutes,
      suffix: 'min',
      trend: data.minutesTrend,
      color: '#22C55E',
      icon: 'Clock'
    },
    {
      label: 'Skills',
      value: data.skillsUnlocked,
      suffix: 'unlocked',
      trend: data.skillsTrend,
      color: '#F59E0B',
      icon: 'Trophy'
    },
    {
      label: 'Streak',
      value: data.currentStreak,
      suffix: 'days',
      trend: data.streakTrend,
      color: '#FF3621',
      icon: 'Flame'
    }
  ];

  return (
    <div className="w-full">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="relative bg-[#141418] rounded-xl p-5 border border-white/5 transition-all duration-250 hover:-translate-y-0.5"
            style={{
              boxShadow: '0 1px 0 rgba(255,255,255,0.05), 0 4px 24px rgba(0,0,0,0.6)'
            }}
          >
            <div className="flex items-start justify-between mb-3">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: `${stat.color}20` }}
              >
                <Icon name={stat.icon} size={18} style={{ color: stat.color }} />
              </div>
              <Sparkline data={stat.trend} color={stat.color} height={32} />
            </div>
            <div className="space-y-1">
              <p className="text-sm text-white/50 font-medium tracking-wide">{stat.label}</p>
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-semibold text-white tracking-tight">{stat.value}</span>
                <span className="text-xs text-white/40">{stat.suffix}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {data.todayStats && (
        <div
          className="mt-4 bg-[#141418] rounded-xl p-5 border border-white/5"
          style={{
            boxShadow: '0 1px 0 rgba(255,255,255,0.05), 0 4px 24px rgba(0,0,0,0.6)'
          }}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: data.todayStats.completed ? '#22C55E20' : '#5E6AD220' }}
              >
                <Icon
                  name={data.todayStats.completed ? 'CheckCircle2' : 'Target'}
                  size={20}
                  style={{ color: data.todayStats.completed ? '#22C55E' : '#5E6AD2' }}
                />
              </div>
              <div>
                <h3 className="text-white font-semibold tracking-tight">Today's Progress</h3>
                <p className="text-xs text-white/40">
                  {data.todayStats.completed ? 'Workout completed' : 'In progress'}
                </p>
              </div>
            </div>
            {data.todayStats.completed && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#22C55E]/10 border border-[#22C55E]/20">
                <Icon name="Sparkles" size={14} className="text-[#22C55E]" />
                <span className="text-xs font-medium text-[#22C55E]">Complete</span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="text-center py-3 px-4 rounded-lg bg-white/[0.02] border border-white/5">
              <Icon name="Timer" size={16} className="text-white/40 mx-auto mb-2" />
              <p className="text-lg font-semibold text-white">{data.todayStats.duration}</p>
              <p className="text-xs text-white/40">minutes</p>
            </div>
            <div className="text-center py-3 px-4 rounded-lg bg-white/[0.02] border border-white/5">
              <Icon name="ListChecks" size={16} className="text-white/40 mx-auto mb-2" />
              <p className="text-lg font-semibold text-white">{data.todayStats.exercises}</p>
              <p className="text-xs text-white/40">exercises</p>
            </div>
            <div className="text-center py-3 px-4 rounded-lg bg-white/[0.02] border border-white/5">
              <Icon name="TrendingUp" size={16} className="text-white/40 mx-auto mb-2" />
              <p className="text-lg font-semibold text-white">{data.todayStats.volume}</p>
              <p className="text-xs text-white/40">total reps</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default StatsQuickView;
