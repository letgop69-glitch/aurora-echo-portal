import React, { lazy, Suspense, useState } from 'react';
import * as Icons from 'lucide-react';
import { faker } from '@faker-js/faker';
import Header from '../components/Header';
import CustomWorkoutBuilder from '../components/CustomWorkoutBuilder';

const Footer = lazy(() => import('../components/Footer'));

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  int: (options = { min: 1, max: 100 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 100),
};

const exerciseNames = ['Push-Up', 'Pull-Up', 'Dip', 'Squat', 'Lunge', 'Plank', 'Pike Push-Up', 'Inverted Row', 'L-Sit Hold', 'Hollow Body Hold', 'Handstand', 'Archer Push-Up', 'Diamond Push-Up', 'Wide Pull-Up', 'Bulgarian Split Squat', 'Nordic Curl'];
const categoryOptions = ['Push', 'Pull', 'Legs', 'Core', 'Skill'];

const generateMockExercises = (count = 20) => Array.from({ length: count }, () => ({
  id: fake.uuid(),
  name: exerciseNames[fake.int({ min: 0, max: exerciseNames.length - 1 })],
  category: categoryOptions[fake.int({ min: 0, max: categoryOptions.length - 1 })]
}));

function WorkoutBuilderPage() {
  const [exercises] = useState(() => generateMockExercises(20));

  return (
    <div className="min-h-screen bg-[#050506]" style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}>
      <Header />
      <CustomWorkoutBuilder exercises={exercises} />
      <Suspense fallback={<div className="h-64 bg-[#0a0a0c]" />}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default WorkoutBuilderPage;
