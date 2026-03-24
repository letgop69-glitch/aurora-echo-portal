import React, { lazy, Suspense } from 'react';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import TrainingCalendar from '../components/TrainingCalendar';

const Footer = lazy(() => import('../components/Footer'));

function CalendarPage() {
  return (
    <div className="min-h-screen bg-[#050506] text-white" style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}>
      <Header />
      <main className="max-w-[1400px] mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-2">Training Calendar</h1>
          <p className="text-white/50 text-sm md:text-base">Plan and track your workout schedule</p>
        </div>
        <TrainingCalendar />
      </main>
      <Suspense fallback={<div className="h-64 bg-[#0a0a0c]" />}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default CalendarPage;