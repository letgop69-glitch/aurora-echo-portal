import React, { lazy, Suspense, useState } from 'react';
import * as Icons from 'lucide-react';
import { faker } from '@faker-js/faker';
import Header from '../components/Header';
import WorkoutTracker from '../components/WorkoutTracker';
import Timer from '../components/Timer';

const Footer = lazy(() => import('../components/Footer'));

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  int: (options = { min: 1, max: 100 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 100),
};

const exerciseNames = ['Push-Up', 'Pull-Up', 'Dip', 'Squat', 'Plank', 'Pike Push-Up', 'Australian Pull-Up', 'Lunge', 'Leg Raise', 'Diamond Push-Up'];

const generateWorkout = () => ({
  id: fake.uuid(),
  name: 'Full Body Strength',
  exercises: Array.from({ length: fake.int({ min: 4, max: 6 }) }, () => ({
    id: fake.uuid(),
    name: exerciseNames[fake.int({ min: 0, max: exerciseNames.length - 1 })],
    sets: fake.int({ min: 3, max: 5 }),
    targetReps: fake.int({ min: 8, max: 15 }),
    completedSets: []
  }))
});

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function ActiveWorkoutPage() {
  const [workout] = useState(() => generateWorkout());
  const [showTimer, setShowTimer] = useState(false);
  const [restDuration, setRestDuration] = useState(60);

  const handleRestEnd = () => setShowTimer(false);

  return (
    <div className="min-h-screen bg-[#050506] text-white" style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}>
      <Header />
      <main className="max-w-[1400px] mx-auto px-4 md:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <WorkoutTracker activeWorkout={workout} timer={{ initialTime: 0 }} />
          </div>
          <div className="space-y-6">
            <div className="bg-[#141418] rounded-xl p-6 border border-white/5" style={{ boxShadow: '0 1px 0 rgba(255,255,255,0.05), 0 4px 24px rgba(0,0,0,0.6)' }}>
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Icon name="Timer" className="w-5 h-5 text-[#5E6AD2]" />
                Rest Timer
              </h3>
              {showTimer ? (
                <div>
                  <Timer duration={restDuration} onEnd={handleRestEnd} />
                  <button onClick={() => setShowTimer(false)} className="w-full mt-4 py-2.5 rounded-lg bg-white/5 text-white/70 hover:bg-white/10 transition-all duration-250">
                    Skip Rest
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex gap-2">
                    {[30, 60, 90, 120].map((sec) => (
                      <button key={sec} onClick={() => setRestDuration(sec)} className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all duration-250 ${restDuration === sec ? 'bg-[#5E6AD2] text-white' : 'bg-white/5 text-white/60 hover:bg-white/10'}`}>
                        {sec}s
                      </button>
                    ))}
                  </div>
                  <button onClick={() => setShowTimer(true)} className="w-full py-3 rounded-lg bg-[#5E6AD2] text-white font-medium transition-all duration-250 hover:-translate-y-0.5" style={{ boxShadow: '0 0 20px rgba(94,106,210,0.4), 0 4px 12px rgba(0,0,0,0.4)' }}>
                    Start Rest Timer
                  </button>
                </div>
              )}
            </div>
            <div className="bg-[#141418] rounded-xl p-6 border border-white/5" style={{ boxShadow: '0 1px 0 rgba(255,255,255,0.05), 0 4px 24px rgba(0,0,0,0.6)' }}>
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Icon name="Info" className="w-5 h-5 text-[#5E6AD2]" />
                Tips
              </h3>
              <ul className="space-y-3 text-sm text-white/60">
                <li className="flex items-start gap-2"><Icon name="Check" className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />Focus on form over speed</li>
                <li className="flex items-start gap-2"><Icon name="Check" className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />Breathe consistently</li>
                <li className="flex items-start gap-2"><Icon name="Check" className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />Rest 60-90 seconds between sets</li>
                <li className="flex items-start gap-2"><Icon name="Check" className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />Stay hydrated</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
      <Suspense fallback={<div className="h-64 bg-[#0a0a0c]" />}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default ActiveWorkoutPage;