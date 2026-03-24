import React from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function ProfileInfo({ user }) {
  const profileData = user || {
    name: 'Alex Johnson',
    email: 'alex.johnson@email.com',
    avatar: 'https://placehold.co/150x150/141418/5E6AD2?text=AJ',
    memberSince: '2023-06-15',
    stats: {
      height: 178,
      weight: 75,
      bodyFat: 14,
      age: 28
    },
    goals: [
      { id: 1, title: 'Master Muscle Up', progress: 65, icon: 'Target' },
      { id: 2, title: 'Hold 60s L-Sit', progress: 40, icon: 'Timer' },
      { id: 3, title: 'Achieve Front Lever', progress: 25, icon: 'Flame' }
    ],
    level: 'Intermediate',
    totalWorkouts: 127,
    streak: 12
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      <div 
        className="relative rounded-xl p-6 md:p-8"
        style={{
          background: 'linear-gradient(135deg, #141418 0%, #1a1a1f 100%)',
          boxShadow: '0 1px 0 rgba(255,255,255,0.05), 0 4px 24px rgba(0,0,0,0.6)'
        }}
      >
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="relative group">
            <div 
              className="w-24 h-24 md:w-28 md:h-28 rounded-xl overflow-hidden"
              style={{ boxShadow: '0 0 20px rgba(94,106,210,0.4), 0 4px 12px rgba(0,0,0,0.4)' }}
            >
              <img 
                src={profileData.avatar}
                alt={profileData.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://placehold.co/150x150/141418/5E6AD2?text=User';
                }}
              />
            </div>
            <div 
              className="absolute -bottom-1 -right-1 w-6 h-6 rounded-lg flex items-center justify-center"
              style={{ background: '#5E6AD2' }}
            >
              <Icon name="Check" className="w-3.5 h-3.5 text-white" />
            </div>
          </div>

          <div className="flex-1 space-y-3">
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-tight">
                {profileData.name}
              </h2>
              <p className="text-gray-400 text-sm mt-1">{profileData.email}</p>
            </div>
            
            <div className="flex flex-wrap items-center gap-3">
              <span 
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium"
                style={{ background: 'rgba(94,106,210,0.15)', color: '#5E6AD2' }}
              >
                <Icon name="Award" className="w-3.5 h-3.5" />
                {profileData.level}
              </span>
              <span className="text-gray-500 text-sm">
                Member since {formatDate(profileData.memberSince)}
              </span>
            </div>
          </div>

          <div className="flex gap-4 md:gap-6">
            <div className="text-center">
              <p className="text-2xl md:text-3xl font-bold text-white">{profileData.totalWorkouts}</p>
              <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">Workouts</p>
            </div>
            <div className="w-px bg-gray-800" />
            <div className="text-center">
              <p className="text-2xl md:text-3xl font-bold" style={{ color: '#FF3621' }}>{profileData.streak}</p>
              <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">Day Streak</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Height', value: `${profileData.stats.height}`, unit: 'cm', icon: 'Ruler' },
          { label: 'Weight', value: `${profileData.stats.weight}`, unit: 'kg', icon: 'Scale' },
          { label: 'Body Fat', value: `${profileData.stats.bodyFat}`, unit: '%', icon: 'Percent' },
          { label: 'Age', value: `${profileData.stats.age}`, unit: 'yrs', icon: 'Calendar' }
        ].map((stat, index) => (
          <div 
            key={index}
            className="rounded-xl p-4 md:p-5 transition-all duration-250"
            style={{
              background: '#141418',
              boxShadow: '0 1px 0 rgba(255,255,255,0.05), 0 4px 24px rgba(0,0,0,0.6)'
            }}
          >
            <div className="flex items-center gap-2 mb-3">
              <div 
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: 'rgba(94,106,210,0.1)' }}
              >
                <Icon name={stat.icon} className="w-4 h-4" style={{ color: '#5E6AD2' }} />
              </div>
              <span className="text-xs text-gray-500 uppercase tracking-wider">{stat.label}</span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl md:text-3xl font-bold text-white">{stat.value}</span>
              <span className="text-sm text-gray-500">{stat.unit}</span>
            </div>
          </div>
        ))}
      </div>

      <div 
        className="rounded-xl p-6 md:p-8"
        style={{
          background: '#141418',
          boxShadow: '0 1px 0 rgba(255,255,255,0.05), 0 4px 24px rgba(0,0,0,0.6)'
        }}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <Icon name="Target" className="w-5 h-5" style={{ color: '#5E6AD2' }} />
            Current Goals
          </h3>
          <button 
            className="text-sm px-3 py-1.5 rounded-lg transition-all duration-250 hover:scale-[1.02]"
            style={{ 
              background: 'rgba(94,106,210,0.1)', 
              color: '#5E6AD2' 
            }}
          >
            Edit Goals
          </button>
        </div>

        <div className="space-y-4">
          {profileData.goals.map((goal) => (
            <div 
              key={goal.id}
              className="group p-4 rounded-xl transition-all duration-250 hover:-translate-y-0.5"
              style={{ background: 'rgba(255,255,255,0.02)' }}
            >
              <div className="flex items-center gap-4">
                <div 
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(94,106,210,0.15)' }}
                >
                  <Icon name={goal.icon} className="w-5 h-5" style={{ color: '#5E6AD2' }} />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-white font-medium truncate">{goal.title}</h4>
                    <span className="text-sm font-semibold" style={{ color: '#5E6AD2' }}>
                      {goal.progress}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(94,106,210,0.1)' }}>
                    <div 
                      className="h-full rounded-full transition-all duration-500"
                      style={{ 
                        width: `${goal.progress}%`,
                        background: goal.progress >= 60 
                          ? 'linear-gradient(90deg, #5E6AD2, #7C85E0)' 
                          : goal.progress >= 30 
                            ? 'linear-gradient(90deg, #5E6AD2, #5E6AD2)'
                            : 'linear-gradient(90deg, #FF3621, #FF5842)'
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button 
          className="w-full mt-6 py-3 rounded-lg text-sm font-medium transition-all duration-250 hover:scale-[1.01] flex items-center justify-center gap-2"
          style={{ 
            background: 'rgba(94,106,210,0.1)', 
            color: '#5E6AD2',
            border: '1px solid rgba(94,106,210,0.2)'
          }}
        >
          <Icon name="Plus" className="w-4 h-4" />
          Add New Goal
        </button>
      </div>
    </div>
  );
}

export default ProfileInfo;