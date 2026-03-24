import React, { lazy, Suspense, useState } from 'react';
import * as Icons from 'lucide-react';
import { faker } from '@faker-js/faker';
import Header from '../components/Header';
import ProfileInfo from '../components/ProfileInfo';

const Footer = lazy(() => import('../components/Footer'));

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || 'Alex Johnson',
  email: () => faker.internet?.email?.() || 'alex@example.com',
  pastDate: () => faker.date?.past?.()?.toISOString?.() || '2023-06-15',
  int: (options = { min: 1, max: 100 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 100),
};

const goalTitles = ['Master Muscle Up', 'Hold 60s L-Sit', 'Achieve Front Lever', '100 Push-Ups', 'Handstand Walk'];
const goalIcons = ['Target', 'Timer', 'Flame', 'Dumbbell', 'Award'];

const generateMockUser = () => ({
  name: fake.fullName(),
  email: fake.email(),
  avatar: 'https://placehold.co/150x150/5E6AD2/ffffff?text=U',
  memberSince: fake.pastDate(),
  stats: { height: fake.int({ min: 160, max: 195 }), weight: fake.int({ min: 55, max: 100 }), bodyFat: fake.int({ min: 8, max: 25 }), age: fake.int({ min: 18, max: 50 }) },
  goals: Array.from({ length: 3 }, (_, i) => ({ id: fake.uuid(), title: goalTitles[i], progress: fake.int({ min: 10, max: 90 }), icon: goalIcons[i] })),
  level: ['Beginner', 'Intermediate', 'Advanced'][fake.int({ min: 0, max: 2 })],
  totalWorkouts: fake.int({ min: 20, max: 300 }),
  streak: fake.int({ min: 1, max: 60 })
});

function ProfilePage() {
  const [user] = useState(() => generateMockUser());

  return (
    <div className="min-h-screen bg-[#050506] text-white" style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}>
      <Header />
      <main className="max-w-[1400px] mx-auto px-4 md:px-6 py-8 md:py-12">
        <ProfileInfo user={user} />
      </main>
      <Suspense fallback={<div className="h-64 bg-[#0a0a0c]" />}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default ProfilePage;
