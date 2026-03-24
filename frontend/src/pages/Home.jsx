import React, { lazy, Suspense, useState } from 'react';
import * as Icons from 'lucide-react';
import { Link } from 'react-router-dom';
import { faker } from '@faker-js/faker';
import Header from '../components/Header';

const Footer = lazy(() => import('../components/Footer'));

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  int: (options = { min: 1, max: 100 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 100),
  firstName: () => faker.person?.firstName?.() || 'User',
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const generateDashboardData = () => ({
  user: { name: fake.firstName(), streak: fake.int({ min: 1, max: 45 }), totalWorkouts: fake.int({ min: 20, max: 200 }) },
  challenge: { id: fake.uuid(), title: '100 Push-Up Challenge', description: 'Complete 100 push-ups throughout the day', goal: '100 reps', completed: false, progress: fake.int({ min: 30, max: 85 }) },
  todayWorkout: { id: fake.uuid(), name: 'Upper Body Strength', exercises: fake.int({ min: 5, max: 8 }), duration: fake.int({ min: 30, max: 60 }), difficulty: 'Intermediate' },
  stats: { weeklyWorkouts: fake.int({ min: 3, max: 7 }), totalMinutes: fake.int({ min: 150, max: 400 }), caloriesBurned: fake.int({ min: 1200, max: 3500 }) }
});

function Home() {
  const [data] = useState(() => generateDashboardData());
  const [challengeCompleted, setChallengeCompleted] = useState(data.challenge.completed);

  return (
    <div className="min-h-screen bg-[#050506] text-white" style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}>
      <Header />
      <main className="max-w-[1400px] mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Welcome back, {data.user.name}</h1>
          <p className="text-white/50">Ready to continue your training journey?</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { icon: 'Flame', label: 'Current Streak', value: `${data.user.streak} days`, color: '#FF3621' },
            { icon: 'Dumbbell', label: 'Weekly Workouts', value: data.stats.weeklyWorkouts, color: '#5E6AD2' },
            { icon: 'Clock', label: 'Total Minutes', value: data.stats.totalMinutes, color: '#22C55E' },
            { icon: 'Zap', label: 'Calories Burned', value: data.stats.caloriesBurned, color: '#F59E0B' }
          ].map((stat, i) => (
            <div key={i} className="bg-[#141418] rounded-xl p-5 border border-white/5 transition-all duration-250 hover:-translate-y-0.5" style={{ boxShadow: '0 1px 0 rgba(255,255,255,0.05), 0 4px 24px rgba(0,0,0,0.6)' }}>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${stat.color}15` }}>
                  <Icon name={stat.icon} className="w-5 h-5" style={{ color: stat.color }} />
                </div>
                <span className="text-white/50 text-sm">{stat.label}</span>
              </div>
              <p className="text-2xl font-bold">{stat.value}</p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-[#141418] rounded-xl p-6 border border-white/5" style={{ boxShadow: '0 1px 0 rgba(255,255,255,0.05), 0 4px 24px rgba(0,0,0,0.6)' }}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#FF3621]/10 flex items-center justify-center">
                  <Icon name="Target" className="w-5 h-5 text-[#FF3621]" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold">Daily Challenge</h2>
                  <p className="text-white/40 text-sm">{data.challenge.title}</p>
                </div>
              </div>
              {challengeCompleted && <Icon name="CheckCircle" className="w-6 h-6 text-emerald-400" />}
            </div>
            <p className="text-white/60 text-sm mb-4">{data.challenge.description}</p>
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-white/50">Progress</span>
                <span className="text-white font-medium">{challengeCompleted ? 100 : data.challenge.progress}%</span>
              </div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[#FF3621] to-[#FF6B4D] rounded-full transition-all duration-500" style={{ width: `${challengeCompleted ? 100 : data.challenge.progress}%` }} />
              </div>
            </div>
            <button onClick={() => setChallengeCompleted(true)} disabled={challengeCompleted} className="w-full py-3 rounded-lg font-medium transition-all duration-250 disabled:opacity-50 disabled:cursor-not-allowed bg-[#FF3621] hover:bg-[#FF3621]/90 text-white" style={{ boxShadow: challengeCompleted ? 'none' : '0 0 20px rgba(255,54,33,0.4)' }}>
              {challengeCompleted ? 'Completed!' : 'Mark Complete'}
            </button>
          </div>
          <div className="bg-[#141418] rounded-xl p-6 border border-white/5" style={{ boxShadow: '0 1px 0 rgba(255,255,255,0.05), 0 4px 24px rgba(0,0,0,0.6)' }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-[#5E6AD2]/10 flex items-center justify-center">
                <Icon name="Dumbbell" className="w-5 h-5 text-[#5E6AD2]" />
              </div>
              <div>
                <h2 className="text-lg font-semibold">Today's Workout</h2>
                <p className="text-white/40 text-sm">{data.todayWorkout.name}</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center p-3 rounded-lg bg-white/5">
                <p className="text-2xl font-bold text-[#5E6AD2]">{data.todayWorkout.exercises}</p>
                <p className="text-white/40 text-xs">Exercises</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-white/5">
                <p className="text-2xl font-bold text-[#5E6AD2]">{data.todayWorkout.duration}</p>
                <p className="text-white/40 text-xs">Minutes</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-white/5">
                <p className="text-sm font-semibold text-amber-400">{data.todayWorkout.difficulty}</p>
                <p className="text-white/40 text-xs">Level</p>
              </div>
            </div>
            <Link to="/workout/active" className="flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-[#5E6AD2] hover:bg-[#5E6AD2]/90 text-white font-medium transition-all duration-250 hover:-translate-y-0.5" style={{ boxShadow: '0 0 20px rgba(94,106,210,0.4), 0 4px 12px rgba(0,0,0,0.4)' }}>
              <Icon name="Play" className="w-5 h-5" />
              Start Workout
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { to: '/programs', icon: 'BookOpen', label: 'Programs', desc: 'Browse training plans' },
            { to: '/exercises', icon: 'Dumbbell', label: 'Exercises', desc: 'Exercise library' },
            { to: '/progress', icon: 'TrendingUp', label: 'Progress', desc: 'Track your gains' },
            { to: '/calendar', icon: 'Calendar', label: 'Calendar', desc: 'Schedule workouts' }
          ].map((item, i) => (
            <Link key={i} to={item.to} className="bg-[#141418] rounded-xl p-5 border border-white/5 transition-all duration-250 hover:-translate-y-0.5 hover:border-[#5E6AD2]/30 group" style={{ boxShadow: '0 1px 0 rgba(255,255,255,0.05), 0 4px 24px rgba(0,0,0,0.6)' }}>
              <div className="w-10 h-10 rounded-lg bg-[#5E6AD2]/10 flex items-center justify-center mb-3 group-hover:bg-[#5E6AD2]/20 transition-colors">
                <Icon name={item.icon} className="w-5 h-5 text-[#5E6AD2]" />
              </div>
              <h3 className="font-semibold text-white group-hover:text-[#5E6AD2] transition-colors">{item.label}</h3>
              <p className="text-white/40 text-sm mt-1">{item.desc}</p>
            </Link>
          ))}
        </div>
      </main>
      <Suspense fallback={<div className="h-64 bg-[#0a0a0c]" />}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default Home;