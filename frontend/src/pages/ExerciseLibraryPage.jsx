import React, { lazy, Suspense, useState } from 'react';
import * as Icons from 'lucide-react';
import { faker } from '@faker-js/faker';
import Header from '../components/Header';
import ExerciseLibraryList from '../components/ExerciseLibraryList';

const Footer = lazy(() => import('../components/Footer'));

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  int: (options = { min: 1, max: 100 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 100),
};

const exerciseData = [
  { name: 'Push-Up', muscleGroup: 'Chest', difficulty: 'Beginner', equipment: 'None' },
  { name: 'Pull-Up', muscleGroup: 'Back', difficulty: 'Intermediate', equipment: 'Pull-up Bar' },
  { name: 'Dip', muscleGroup: 'Chest', difficulty: 'Intermediate', equipment: 'Parallel Bars' },
  { name: 'Squat', muscleGroup: 'Legs', difficulty: 'Beginner', equipment: 'None' },
  { name: 'Plank', muscleGroup: 'Core', difficulty: 'Beginner', equipment: 'None' },
  { name: 'Pike Push-Up', muscleGroup: 'Shoulders', difficulty: 'Intermediate', equipment: 'None' },
  { name: 'Australian Row', muscleGroup: 'Back', difficulty: 'Beginner', equipment: 'Pull-up Bar' },
  { name: 'Lunge', muscleGroup: 'Legs', difficulty: 'Beginner', equipment: 'None' },
  { name: 'Leg Raise', muscleGroup: 'Core', difficulty: 'Intermediate', equipment: 'Pull-up Bar' },
  { name: 'Diamond Push-Up', muscleGroup: 'Arms', difficulty: 'Intermediate', equipment: 'None' },
  { name: 'Muscle-Up', muscleGroup: 'Full Body', difficulty: 'Advanced', equipment: 'Pull-up Bar' },
  { name: 'Handstand Push-Up', muscleGroup: 'Shoulders', difficulty: 'Advanced', equipment: 'None' },
  { name: 'Pistol Squat', muscleGroup: 'Legs', difficulty: 'Advanced', equipment: 'None' },
  { name: 'L-Sit', muscleGroup: 'Core', difficulty: 'Intermediate', equipment: 'Parallel Bars' },
  { name: 'Archer Push-Up', muscleGroup: 'Chest', difficulty: 'Advanced', equipment: 'None' },
  { name: 'Front Lever', muscleGroup: 'Back', difficulty: 'Elite', equipment: 'Pull-up Bar' },
  { name: 'Planche', muscleGroup: 'Full Body', difficulty: 'Elite', equipment: 'Parallel Bars' },
  { name: 'Human Flag', muscleGroup: 'Full Body', difficulty: 'Elite', equipment: 'Pull-up Bar' }
];

const generateExercises = () => exerciseData.map((ex, i) => ({
  id: fake.uuid(),
  ...ex,
  description: `A fundamental ${ex.difficulty.toLowerCase()} level exercise targeting the ${ex.muscleGroup.toLowerCase()}. Essential for building strength and progressing in calisthenics.`,
  sets: `${fake.int({ min: 3, max: 5 })} sets`,
  reps: ex.difficulty === 'Elite' ? '3-5 seconds' : `${fake.int({ min: 5, max: 15 })} reps`,
  hold: ex.muscleGroup === 'Core' ? `${fake.int({ min: 20, max: 60 })} seconds` : null
}));

function ExerciseLibraryPage() {
  const [exercises] = useState(() => generateExercises());

  return (
    <div className="min-h-screen bg-[#050506] text-white" style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}>
      <Header />
      <main className="max-w-[1400px] mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Exercise Library</h1>
          <p className="text-white/50">Browse and learn all bodyweight exercises</p>
        </div>
        <ExerciseLibraryList exercises={exercises} />
      </main>
      <Suspense fallback={<div className="h-64 bg-[#0a0a0c]" />}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default ExerciseLibraryPage;