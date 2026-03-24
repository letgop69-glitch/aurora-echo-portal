import React, { lazy, Suspense, useState } from 'react';
import * as Icons from 'lucide-react';
import { faker } from '@faker-js/faker';
import Header from '../components/Header';
import WorkoutProgramList from '../components/WorkoutProgramList';

const Footer = lazy(() => import('../components/Footer'));

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  int: (options = { min: 1, max: 100 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 100),
};

const programNames = ['Beginner Foundations', 'Strength Builder', 'Muscle-Up Mastery', 'Handstand Journey', 'Full Body Power', 'Core Domination', 'Pull-Up Pro', 'Advanced Calisthenics', 'Mobility & Flexibility', 'Planche Progression'];
const difficulties = ['Beginner', 'Intermediate', 'Advanced'];
const skills = ['Push-ups', 'Pull-ups', 'Dips', 'Squats', 'Core', 'Handstands', 'Muscle-ups', 'Planche', 'Front Lever', 'Flexibility'];

const generatePrograms = (count) => Array.from({ length: count }, (_, i) => ({
  id: fake.uuid(),
  name: programNames[i % programNames.length],
  description: 'A comprehensive training program designed to build strength, improve technique, and progress your calisthenics skills systematically.',
  difficulty: difficulties[fake.int({ min: 0, max: 2 })],
  image: 'https://images.pexels.com/photos/176782/pexels-photo-176782.jpeg',
  duration: `${fake.int({ min: 4, max: 12 })} weeks`,
  sessionsPerWeek: fake.int({ min: 3, max: 5 }),
  exerciseCount: fake.int({ min: 15, max: 40 }),
  featured: i < 2,
  skills: Array.from({ length: fake.int({ min: 2, max: 4 }) }, () => skills[fake.int({ min: 0, max: skills.length - 1 })]).filter((v, idx, a) => a.indexOf(v) === idx)
}));

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function ProgramsPage() {
  const [programs] = useState(() => generatePrograms(9));
  const [filter, setFilter] = useState('All');

  const filteredPrograms = filter === 'All' ? programs : programs.filter(p => p.difficulty === filter);

  return (
    <div className="min-h-screen bg-[#050506] text-white" style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}>
      <Header />
      <main className="max-w-[1400px] mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Training Programs</h1>
            <p className="text-white/50">Structured programs for every skill level</p>
          </div>
          <div className="flex items-center gap-2 p-1 bg-[#141418] rounded-lg border border-white/5">
            {['All', 'Beginner', 'Intermediate', 'Advanced'].map((level) => (
              <button key={level} onClick={() => setFilter(level)} className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-250 ${filter === level ? 'bg-[#5E6AD2] text-white' : 'text-white/60 hover:text-white hover:bg-white/5'}`}>
                {level}
              </button>
            ))}
          </div>
        </div>
        <WorkoutProgramList programs={filteredPrograms} />
      </main>
      <Suspense fallback={<div className="h-64 bg-[#0a0a0c]" />}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default ProgramsPage;