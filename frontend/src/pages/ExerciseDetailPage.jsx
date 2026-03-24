import React, { lazy, Suspense, useState } from 'react';
import * as Icons from 'lucide-react';
import { useParams } from 'react-router-dom';
import { faker } from '@faker-js/faker';
import Header from '../components/Header';
import ExerciseDetail from '../components/ExerciseDetail';

const Footer = lazy(() => import('../components/Footer'));

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  int: (options = { min: 1, max: 100 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 100),
};

const muscleGroups = ['Chest', 'Back', 'Shoulders', 'Arms', 'Core', 'Legs'];
const difficulties = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];
const exerciseNames = ['Push-Up', 'Pull-Up', 'Dip', 'Planche', 'Muscle-Up', 'Handstand', 'L-Sit', 'Front Lever', 'Back Lever', 'Human Flag'];

const generateExercise = (id) => ({
  id: id || fake.uuid(),
  name: exerciseNames[fake.int({ min: 0, max: exerciseNames.length - 1 })],
  category: 'Calisthenics',
  difficulty: difficulties[fake.int({ min: 0, max: difficulties.length - 1 })],
  muscleGroups: Array.from({ length: fake.int({ min: 2, max: 4 }) }, () => muscleGroups[fake.int({ min: 0, max: muscleGroups.length - 1 })]).filter((v, i, a) => a.indexOf(v) === i),
  duration: `${fake.int({ min: 20, max: 60 })} seconds`,
  reps: `${fake.int({ min: 5, max: 20 })} reps`,
  sets: `${fake.int({ min: 3, max: 5 })} sets`,
  restTime: `${fake.int({ min: 30, max: 90 })} seconds`,
  calories: fake.int({ min: 30, max: 100 }),
  description: 'A fundamental bodyweight exercise that builds strength, muscle control, and body awareness. Perfect for developing functional fitness and progressing to advanced skills.',
  benefits: ['Builds functional strength', 'Improves body control', 'No equipment needed', 'Scalable difficulty', 'Enhances coordination'],
  steps: [
    { title: 'Starting Position', description: 'Begin in the correct stance with proper body alignment and engaged core muscles.' },
    { title: 'Initiate Movement', description: 'Start the movement with controlled motion, maintaining tension throughout.' },
    { title: 'Execute', description: 'Perform the main portion of the exercise with proper form and breathing.' },
    { title: 'Return', description: 'Control the return to starting position without losing tension.' },
    { title: 'Repeat', description: 'Continue for the prescribed repetitions while maintaining quality.' }
  ],
  tips: ['Focus on form over speed', 'Breathe consistently throughout', 'Engage your core at all times', 'Progress gradually', 'Listen to your body'],
  variations: [
    { name: 'Assisted Version', difficulty: 'Easier' },
    { name: 'Standard Version', difficulty: 'Same' },
    { name: 'Weighted Version', difficulty: 'Harder' },
    { name: 'One-Arm Variation', difficulty: 'Expert' }
  ],
  videoThumbnail: 'https://images.pexels.com/photos/176782/pexels-photo-176782.jpeg'
});

function ExerciseDetailPage() {
  const { id } = useParams();
  const [exercise] = useState(() => generateExercise(id));

  return (
    <div className="min-h-screen bg-[#050506]" style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}>
      <Header />
      <ExerciseDetail exercise={exercise} />
      <Suspense fallback={<div className="h-64 bg-[#0a0a0c]" />}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default ExerciseDetailPage;