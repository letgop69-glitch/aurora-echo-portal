import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function ExerciseDetail({ exercise }) {
  const [activeTab, setActiveTab] = useState('instructions');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const defaultExercise = {
    id: '1',
    name: 'Push-Up',
    category: 'Upper Body',
    difficulty: 'Beginner',
    muscleGroups: ['Chest', 'Triceps', 'Shoulders', 'Core'],
    duration: '30 seconds',
    reps: '10-15 reps',
    sets: '3 sets',
    restTime: '60 seconds',
    calories: 50,
    description: 'The push-up is a fundamental bodyweight exercise that builds upper body strength and core stability. It targets multiple muscle groups simultaneously, making it one of the most efficient exercises in calisthenics.',
    benefits: [
      'Builds chest, shoulder, and tricep strength',
      'Improves core stability and posture',
      'No equipment required',
      'Can be modified for all fitness levels',
      'Increases functional strength'
    ],
    steps: [
      {
        title: 'Starting Position',
        description: 'Place your hands slightly wider than shoulder-width apart on the floor. Extend your legs behind you, balancing on your toes. Your body should form a straight line from head to heels.'
      },
      {
        title: 'Engage Your Core',
        description: 'Tighten your abdominal muscles and glutes. Keep your neck neutral by looking at a spot on the floor about a foot ahead of your hands.'
      },
      {
        title: 'Lower Your Body',
        description: 'Bend your elbows and lower your chest toward the floor. Keep your elbows at a 45-degree angle to your body. Lower until your chest nearly touches the ground.'
      },
      {
        title: 'Push Back Up',
        description: 'Push through your palms to extend your arms and return to the starting position. Keep your core engaged throughout the movement. Exhale as you push up.'
      },
      {
        title: 'Repeat',
        description: 'Maintain proper form throughout each repetition. Focus on controlled movements rather than speed. Rest as needed between sets.'
      }
    ],
    tips: [
      'Keep your body in a straight line throughout the movement',
      'Avoid letting your hips sag or pike up',
      'Breathe out as you push up, breathe in as you lower',
      'Start with modified push-ups on your knees if needed',
      'Focus on full range of motion'
    ],
    variations: [
      { name: 'Knee Push-Up', difficulty: 'Easier' },
      { name: 'Wide Push-Up', difficulty: 'Same' },
      { name: 'Diamond Push-Up', difficulty: 'Harder' },
      { name: 'Archer Push-Up', difficulty: 'Harder' },
      { name: 'One-Arm Push-Up', difficulty: 'Expert' }
    ],
    videoThumbnail: 'https://images.pexels.com/photos/4162487/pexels-photo-4162487.jpeg'
  };

  const data = exercise || defaultExercise;

  const getDifficultyColor = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case 'beginner':
        return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'intermediate':
        return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'advanced':
        return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      case 'expert':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      default:
        return 'bg-[#5E6AD2]/20 text-[#5E6AD2] border-[#5E6AD2]/30';
    }
  };

  const tabs = [
    { id: 'instructions', label: 'Instructions', icon: 'BookOpen' },
    { id: 'tips', label: 'Tips', icon: 'Lightbulb' },
    { id: 'variations', label: 'Variations', icon: 'Layers' }
  ];

  return (
    <div className="min-h-screen bg-[#050506] text-white font-['Inter']" style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}>
      <div className="max-w-5xl mx-auto px-4 py-8 md:py-12">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
            <Icon name="Dumbbell" className="w-4 h-4" />
            <span>{data.category}</span>
            <span className="text-gray-600">/</span>
            <span className="text-white">{data.name}</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">{data.name}</h1>
              <div className="flex flex-wrap items-center gap-3">
                <span className={`px-3 py-1 text-xs font-medium rounded-lg border ${getDifficultyColor(data.difficulty)}`}>
                  {data.difficulty}
                </span>
                {data.muscleGroups?.map((muscle, index) => (
                  <span key={index} className="px-3 py-1 text-xs font-medium rounded-lg bg-white/5 text-gray-300 border border-white/10">
                    {muscle}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="relative rounded-2xl overflow-hidden mb-8 bg-[#141418] border border-white/5" style={{ boxShadow: '0 1px 0 rgba(255,255,255,0.05), 0 4px 24px rgba(0,0,0,0.6)' }}>
          <div className="aspect-video relative">
            <img
              src={data.videoThumbnail}
              alt={data.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://placehold.co/1280x720/141418/5E6AD2?text=Exercise+Demo';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="absolute inset-0 flex items-center justify-center group"
            >
              <div className="w-20 h-20 rounded-full bg-[#5E6AD2] flex items-center justify-center transition-all duration-250 group-hover:scale-110" style={{ boxShadow: '0 0 20px rgba(94,106,210,0.4), 0 4px 12px rgba(0,0,0,0.4)' }}>
                <Icon name={isPlaying ? 'Pause' : 'Play'} className="w-8 h-8 text-white ml-1" />
              </div>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { icon: 'Timer', label: 'Duration', value: data.duration },
            { icon: 'Repeat', label: 'Reps', value: data.reps },
            { icon: 'Layers', label: 'Sets', value: data.sets },
            { icon: 'Flame', label: 'Calories', value: `~${data.calories} cal` }
          ].map((stat, index) => (
            <div
              key={index}
              className="p-4 rounded-xl bg-[#141418] border border-white/5 transition-all duration-250 hover:-translate-y-0.5"
              style={{ boxShadow: '0 1px 0 rgba(255,255,255,0.05), 0 4px 24px rgba(0,0,0,0.6)' }}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-lg bg-[#5E6AD2]/10 flex items-center justify-center">
                  <Icon name={stat.icon} className="w-4 h-4 text-[#5E6AD2]" />
                </div>
                <span className="text-xs text-gray-400">{stat.label}</span>
              </div>
              <p className="text-lg font-semibold">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-[#141418] border border-white/5 p-6 mb-8" style={{ boxShadow: '0 1px 0 rgba(255,255,255,0.05), 0 4px 24px rgba(0,0,0,0.6)' }}>
          <h2 className="text-lg font-semibold mb-3">About This Exercise</h2>
          <p className="text-gray-400 leading-relaxed">{data.description}</p>
        </div>

        <div className="rounded-2xl bg-[#141418] border border-white/5 overflow-hidden mb-8" style={{ boxShadow: '0 1px 0 rgba(255,255,255,0.05), 0 4px 24px rgba(0,0,0,0.6)' }}>
          <div className="flex border-b border-white/5">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-4 text-sm font-medium transition-all duration-250 ${
                  activeTab === tab.id
                    ? 'text-white bg-[#5E6AD2]/10 border-b-2 border-[#5E6AD2]'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon name={tab.icon} className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="p-6">
            {activeTab === 'instructions' && (
              <div className="space-y-4">
                {data.steps?.map((step, index) => (
                  <div
                    key={index}
                    onClick={() => setCurrentStep(index)}
                    className={`flex gap-4 p-4 rounded-xl cursor-pointer transition-all duration-250 ${
                      currentStep === index
                        ? 'bg-[#5E6AD2]/10 border border-[#5E6AD2]/30'
                        : 'bg-white/5 border border-transparent hover:bg-white/10'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 font-semibold text-sm ${
                      currentStep === index
                        ? 'bg-[#5E6AD2] text-white'
                        : 'bg-white/10 text-gray-400'
                    }`}>
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="font-medium mb-1">{step.title}</h3>
                      <p className="text-sm text-gray-400 leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'tips' && (
              <div className="space-y-3">
                {data.tips?.map((tip, index) => (
                  <div key={index} className="flex items-start gap-3 p-4 rounded-xl bg-white/5">
                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon name="Check" className="w-3.5 h-3.5 text-emerald-400" />
                    </div>
                    <p className="text-gray-300 leading-relaxed">{tip}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'variations' && (
              <div className="grid gap-3">
                {data.variations?.map((variation, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-250 cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#5E6AD2]/10 flex items-center justify-center">
                        <Icon name="Dumbbell" className="w-5 h-5 text-[#5E6AD2]" />
                      </div>
                      <span className="font-medium">{variation.name}</span>
                    </div>
                    <span className={`px-3 py-1 text-xs font-medium rounded-lg border ${getDifficultyColor(variation.difficulty)}`}>
                      {variation.difficulty}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="rounded-2xl bg-[#141418] border border-white/5 p-6" style={{ boxShadow: '0 1px 0 rgba(255,255,255,0.05), 0 4px 24px rgba(0,0,0,0.6)' }}>
          <h2 className="text-lg font-semibold mb-4">Benefits</h2>
          <div className="grid md:grid-cols-2 gap-3">
            {data.benefits?.map((benefit, index) => (
              <div key={index} className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
                <div className="w-2 h-2 rounded-full bg-[#5E6AD2]" />
                <span className="text-gray-300 text-sm">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <button
            className="flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#5E6AD2] text-white font-medium transition-all duration-250 hover:-translate-y-0.5 active:scale-[0.98]"
            style={{ boxShadow: '0 0 20px rgba(94,106,210,0.4), 0 4px 12px rgba(0,0,0,0.4)' }}
          >
            <Icon name="Play" className="w-5 h-5" />
            Start Exercise
          </button>
          <button className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white font-medium transition-all duration-250 hover:bg-white/10 hover:-translate-y-0.5 active:scale-[0.98]">
            <Icon name="Plus" className="w-5 h-5" />
            Add to Routine
          </button>
          <button className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white font-medium transition-all duration-250 hover:bg-white/10 hover:-translate-y-0.5 active:scale-[0.98]">
            <Icon name="Bookmark" className="w-5 h-5" />
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

export default ExerciseDetail;