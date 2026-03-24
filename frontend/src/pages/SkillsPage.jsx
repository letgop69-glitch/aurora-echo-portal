import React, { lazy, Suspense, useState } from 'react';
import * as Icons from 'lucide-react';
import { faker } from '@faker-js/faker';
import Header from '../components/Header';
import SkillsProgression from '../components/SkillsProgression';

const Footer = lazy(() => import('../components/Footer'));

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  int: (options = { min: 1, max: 100 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 100),
};

const skillNames = [
  { name: 'Pull-Up Mastery', icon: 'ArrowUp', difficulty: 'Beginner' },
  { name: 'Muscle-Up Journey', icon: 'Zap', difficulty: 'Intermediate' },
  { name: 'Handstand Progression', icon: 'Hand', difficulty: 'Intermediate' },
  { name: 'Planche Development', icon: 'Star', difficulty: 'Advanced' },
  { name: 'Front Lever Path', icon: 'Minus', difficulty: 'Advanced' },
  { name: 'Back Lever Progression', icon: 'RotateCcw', difficulty: 'Intermediate' },
  { name: 'Human Flag Journey', icon: 'Flag', difficulty: 'Elite' },
  { name: 'L-Sit to V-Sit', icon: 'ChevronUp', difficulty: 'Intermediate' }
];

const generateSteps = (count) => Array.from({ length: count }, (_, i) => ({
  name: `Step ${i + 1}: ${['Foundation', 'Strength Build', 'Technique', 'Progression', 'Advanced', 'Mastery'][i] || 'Practice'}`,
  description: 'Focus on building the necessary strength and technique for this progression level.',
  requirements: i > 0 ? `Complete Step ${i} first` : 'No prerequisites',
  duration: `${fake.int({ min: 2, max: 6 })} weeks`
}));

const generateSkills = () => skillNames.map((skill, index) => ({
  id: fake.uuid(),
  name: skill.name,
  icon: skill.icon,
  difficulty: skill.difficulty,
  description: `Master the ${skill.name.toLowerCase()} through progressive overload and consistent practice.`,
  steps: generateSteps(fake.int({ min: 4, max: 7 }))
}));

function SkillsPage() {
  const [skills] = useState(() => generateSkills());

  return (
    <div className="min-h-screen bg-[#050506] text-white" style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}>
      <Header />
      <main className="max-w-[1400px] mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-2">Skill Progressions</h1>
          <p className="text-white/50 text-sm md:text-base">Master calisthenics skills through structured progressions</p>
        </div>
        <SkillsProgression skills={skills} />
      </main>
      <Suspense fallback={<div className="h-64 bg-[#0a0a0c]" />}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default SkillsPage;