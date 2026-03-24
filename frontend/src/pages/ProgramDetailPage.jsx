import React, { lazy, Suspense, useState } from 'react';
import * as Icons from 'lucide-react';
import { useParams } from 'react-router-dom';
import { faker } from '@faker-js/faker';
import Header from '../components/Header';
import ProgramDetail from '../components/ProgramDetail';

const Footer = lazy(() => import('../components/Footer'));

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  int: (options = { min: 1, max: 100 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 100),
};

const exerciseNames = ['Push-Up', 'Pull-Up', 'Dip', 'Squat', 'Plank', 'Pike Push-Up', 'Australian Row', 'Lunge', 'Leg Raise', 'Mountain Climber'];

const generateWorkouts = () => Array.from({ length: fake.int({ min: 4, max: 6 }) }, (_, i) => ({
  id: fake.uuid(),
  name: `Day ${i + 1}: ${['Push Focus', 'Pull Focus', 'Leg Day', 'Full Body', 'Core & Skills', 'Active Recovery'][i % 6]}`,
  description: 'A structured workout designed to build strength and improve technique progressively.',
  duration: fake.int({ min: 30, max: 60 }),
  exerciseCount: fake.int({ min: 4, max: 8 }),
  calories: fake.int({ min: 150, max: 400 }),
  exercises: Array.from({ length: fake.int({ min: 4, max: 6 }) }, () => exerciseNames[fake.int({ min: 0, max: exerciseNames.length - 1 })]),
  completed: i < 2
}));

const generateProgram = (id) => ({
  id: id || fake.uuid(),
  name: 'Complete Calisthenics Foundation',
  description: 'A comprehensive 8-week program designed to build foundational strength and master essential calisthenics movements. Perfect for beginners or those looking to solidify their basics.',
  difficulty: ['Beginner', 'Intermediate', 'Advanced'][fake.int({ min: 0, max: 2 })],
  category: 'Strength',
  duration: 8,
  sessionsPerWeek: 4,
  exerciseCount: 24,
  enrolledCount: fake.int({ min: 1000, max: 5000 }),
  focusArea: 'Full Body',
  equipment: 'Pull-up Bar',
  goals: ['Build functional strength', 'Master bodyweight basics', 'Improve mobility', 'Develop muscle control', 'Create training habits'],
  instructor: { name: 'Coach Alex', title: 'Certified Calisthenics Trainer', avatar: 'https://placehold.co/64x64/5E6AD2/ffffff?text=CA' }
});

function ProgramDetailPage() {
  const { id } = useParams();
  const [program] = useState(() => generateProgram(id));
  const [workouts] = useState(() => generateWorkouts());

  return (
    <div className="min-h-screen bg-[#050506]" style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}>
      <Header />
      <ProgramDetail program={program} workouts={workouts} />
      <Suspense fallback={<div className="h-64 bg-[#0a0a0c]" />}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default ProgramDetailPage;