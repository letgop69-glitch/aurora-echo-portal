import React, { lazy, Suspense, useState } from 'react';
import * as Icons from 'lucide-react';
import { faker } from '@faker-js/faker';
import Header from '../components/Header';
import ProgressChart from '../components/ProgressChart';
import PersonalBestList from '../components/PersonalBestList';
import AchievementBadge from '../components/AchievementBadge';

const Footer = lazy(() => import('../components/Footer'));

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  int: (options = { min: 1, max: 100 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 100),
  recentDate: () => faker.date?.recent?.({ days: 30 })?.toISOString?.() || new Date().toISOString(),
};

const exerciseNames = ['Pull-Up', 'Push-Up', 'Dip', 'Squat', 'Handstand Hold', 'L-Sit Hold', 'Plank', 'Muscle-Up'];
const categories = ['pull', 'push', 'legs', 'core', 'hold', 'skill'];
const rarities = ['common', 'rare', 'epic', 'legendary'];

const generateChartData = () => Array.from({ length: 14 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - (13 - i));
  return {
    date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    reps: fake.int({ min: 80, max: 200 }),
    sets: fake.int({ min: 10, max: 25 }),
    duration: fake.int({ min: 30, max: 90 })
  };
});

const generatePersonalRecords = () => Array.from({ length: 8 }, (_, i) => ({
  id: fake.uuid(),
  exerciseName: exerciseNames[i % exerciseNames.length],
  category: categories[fake.int({ min: 0, max: categories.length - 1 })],
  value: fake.int({ min: 10, max: 60 }),
  unit: i % 3 === 0 ? 'seconds' : 'reps',
  achievedAt: fake.recentDate(),
  previousValue: fake.int({ min: 5, max: 40 })
}));

const generateAchievements = () => [
  { name: 'First Workout', description: 'Complete your first workout session', category: 'milestone', unlocked: true, unlockedAt: fake.recentDate(), rarity: 'common' },
  { name: '7-Day Streak', description: 'Train for 7 consecutive days', category: 'streak', unlocked: true, unlockedAt: fake.recentDate(), rarity: 'rare' },
  { name: 'Pull-Up Master', description: 'Complete 100 total pull-ups', category: 'strength', unlocked: true, unlockedAt: fake.recentDate(), rarity: 'rare' },
  { name: 'Iron Core', description: 'Hold a plank for 5 minutes', category: 'endurance', unlocked: false, rarity: 'epic' },
  { name: 'Calisthenics Legend', description: 'Complete all beginner programs', category: 'milestone', unlocked: false, rarity: 'legendary' },
  { name: 'Handstand Hero', description: 'Hold a freestanding handstand for 30 seconds', category: 'skill', unlocked: false, rarity: 'epic' }
];

function ProgressPage() {
  const [chartData] = useState(() => generateChartData());
  const [records] = useState(() => generatePersonalRecords());
  const [achievements] = useState(() => generateAchievements());

  return (
    <div className="min-h-screen bg-[#050506] text-white" style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}>
      <Header />
      <main className="max-w-[1400px] mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Your Progress</h1>
          <p className="text-white/50">Track your achievements and personal records</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <ProgressChart progressData={{ title: 'Training Volume', subtitle: 'Last 14 days', data: chartData, metrics: ['reps', 'sets', 'duration'], showLegend: true, height: 320 }} />
          </div>
          <div>
            <PersonalBestList personalRecords={records} />
          </div>
        </div>
        <div>
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Icons.Award className="w-5 h-5 text-[#5E6AD2]" />
            Achievements
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map((achievement, i) => (
              <AchievementBadge key={i} achievement={achievement} />
            ))}
          </div>
        </div>
      </main>
      <Suspense fallback={<div className="h-64 bg-[#0a0a0c]" />}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default ProgressPage;