import React from 'react';
import * as Icons from 'lucide-react';
import { Link } from 'react-router-dom';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function ProgramDetail({ program, workouts }) {
  const getDifficultyColor = (level) => {
    const colors = {
      beginner: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
      intermediate: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
      advanced: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
    };
    return colors[level?.toLowerCase()] || colors.beginner;
  };

  const getDayLabel = (index) => {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    return days[index % 7];
  };

  const formatDuration = (minutes) => {
    if (minutes < 60) return `${minutes} min`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-white font-['Inter'] [font-feature-settings:'cv02','cv03','cv04','cv11']">
      <div className="relative">
        <div className="absolute inset-0 h-[400px] overflow-hidden">
          <img
            src="https://images.pexels.com/photos/4164640/pexels-photo-4164640.jpeg"
            alt={program?.name || 'Program'}
            className="w-full h-full object-cover opacity-30"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/1920x600/141418/5E6AD2?text=Program';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#09090B]/60 via-[#09090B]/80 to-[#09090B]" />
        </div>

        <div className="relative max-w-[1400px] mx-auto px-6 pt-12 pb-8">
          <Link
            to="/programs"
            className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors duration-250 mb-8 group"
          >
            <Icon name="ArrowLeft" className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-250" />
            <span>Back to Programs</span>
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`px-3 py-1 text-xs font-medium rounded-md border ${getDifficultyColor(program?.difficulty)}`}
                >
                  {program?.difficulty || 'Beginner'}
                </span>
                <span className="px-3 py-1 text-xs font-medium rounded-md bg-[#5E6AD2]/20 text-[#5E6AD2] border border-[#5E6AD2]/30">
                  {program?.category || 'Strength'}
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                {program?.name || 'Calisthenics Program'}
              </h1>

              <p className="text-lg text-white/60 max-w-2xl leading-relaxed">
                {program?.description || 'A comprehensive bodyweight training program designed to build strength, flexibility, and muscle control.'}
              </p>

              <div className="flex flex-wrap items-center gap-6 pt-2">
                <div className="flex items-center gap-2 text-white/70">
                  <Icon name="Calendar" className="w-5 h-5 text-[#5E6AD2]" />
                  <span className="text-sm">{program?.duration || '8'} weeks</span>
                </div>
                <div className="flex items-center gap-2 text-white/70">
                  <Icon name="Clock" className="w-5 h-5 text-[#5E6AD2]" />
                  <span className="text-sm">{program?.sessionsPerWeek || 4} sessions/week</span>
                </div>
                <div className="flex items-center gap-2 text-white/70">
                  <Icon name="Target" className="w-5 h-5 text-[#5E6AD2]" />
                  <span className="text-sm">{program?.exerciseCount || 24} exercises</span>
                </div>
                <div className="flex items-center gap-2 text-white/70">
                  <Icon name="Users" className="w-5 h-5 text-[#5E6AD2]" />
                  <span className="text-sm">{program?.enrolledCount?.toLocaleString() || '2,847'} enrolled</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                className="group relative px-8 py-4 bg-[#5E6AD2] hover:bg-[#6B78E0] text-white font-semibold rounded-lg transition-all duration-250 hover:-translate-y-0.5 shadow-[0_0_20px_rgba(94,106,210,0.4),0_4px_12px_rgba(0,0,0,0.4)]"
              >
                <span className="flex items-center justify-center gap-2">
                  <Icon name="Play" className="w-5 h-5" />
                  Start Program
                </span>
              </button>
              <button
                className="px-6 py-4 bg-white/5 hover:bg-white/10 text-white font-medium rounded-lg border border-white/10 hover:border-white/20 transition-all duration-250"
              >
                <span className="flex items-center justify-center gap-2">
                  <Icon name="Bookmark" className="w-5 h-5" />
                  Save
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3">
                <Icon name="ListChecks" className="w-6 h-6 text-[#5E6AD2]" />
                Weekly Schedule
              </h2>

              <div className="space-y-4">
                {workouts && workouts.length > 0 ? (
                  workouts.map((workout, index) => (
                    <div
                      key={workout?.id || index}
                      className="group relative bg-[#141418] rounded-xl border border-white/5 hover:border-[#5E6AD2]/30 transition-all duration-250 hover:-translate-y-0.5 shadow-[0_1px_0_rgba(255,255,255,0.05),0_4px_24px_rgba(0,0,0,0.6)] overflow-hidden"
                    >
                      <div className="p-6">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-lg bg-[#5E6AD2]/10 border border-[#5E6AD2]/20 flex items-center justify-center flex-shrink-0">
                              <span className="text-[#5E6AD2] font-bold text-lg">
                                {index + 1}
                              </span>
                            </div>
                            <div className="space-y-2">
                              <div className="flex items-center gap-3">
                                <h3 className="text-lg font-semibold text-white group-hover:text-[#5E6AD2] transition-colors duration-250">
                                  {workout?.name || `Day ${index + 1} Workout`}
                                </h3>
                                <span className="text-xs text-white/40 font-medium">
                                  {getDayLabel(index)}
                                </span>
                              </div>
                              <p className="text-sm text-white/50 leading-relaxed">
                                {workout?.description || 'Build strength and endurance with this focused training session.'}
                              </p>
                              <div className="flex flex-wrap items-center gap-4 pt-2">
                                <div className="flex items-center gap-1.5 text-white/60">
                                  <Icon name="Clock" className="w-4 h-4" />
                                  <span className="text-sm">{formatDuration(workout?.duration || 45)}</span>
                                </div>
                                <div className="flex items-center gap-1.5 text-white/60">
                                  <Icon name="Dumbbell" className="w-4 h-4" />
                                  <span className="text-sm">{workout?.exerciseCount || 6} exercises</span>
                                </div>
                                <div className="flex items-center gap-1.5 text-white/60">
                                  <Icon name="Flame" className="w-4 h-4" />
                                  <span className="text-sm">{workout?.calories || 280} cal</span>
                                </div>
                              </div>
                            </div>
                          </div>
                          <button className="p-2 rounded-lg hover:bg-white/5 text-white/40 hover:text-white transition-all duration-250">
                            <Icon name="ChevronRight" className="w-5 h-5" />
                          </button>
                        </div>

                        {workout?.exercises && workout.exercises.length > 0 && (
                          <div className="mt-6 pt-6 border-t border-white/5">
                            <div className="flex flex-wrap gap-2">
                              {workout.exercises.slice(0, 4).map((exercise, exIndex) => (
                                <span
                                  key={exIndex}
                                  className="px-3 py-1.5 text-xs font-medium bg-white/5 text-white/70 rounded-md"
                                >
                                  {exercise?.name || exercise}
                                </span>
                              ))}
                              {workout.exercises.length > 4 && (
                                <span className="px-3 py-1.5 text-xs font-medium bg-white/5 text-white/50 rounded-md">
                                  +{workout.exercises.length - 4} more
                                </span>
                              )}
                            </div>
                          </div>
                        )}
                      </div>

                      {workout?.completed && (
                        <div className="absolute top-4 right-4">
                          <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center">
                            <Icon name="Check" className="w-4 h-4 text-emerald-400" />
                          </div>
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="text-center py-16 bg-[#141418] rounded-xl border border-white/5">
                    <Icon name="Calendar" className="w-12 h-12 text-white/20 mx-auto mb-4" />
                    <p className="text-white/40">No workouts scheduled yet</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-[#141418] rounded-xl border border-white/5 p-6 shadow-[0_1px_0_rgba(255,255,255,0.05),0_4px_24px_rgba(0,0,0,0.6)]">
              <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <Icon name="Info" className="w-5 h-5 text-[#5E6AD2]" />
                Program Details
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-white/5">
                  <span className="text-white/50 text-sm">Duration</span>
                  <span className="font-medium">{program?.duration || 8} weeks</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-white/5">
                  <span className="text-white/50 text-sm">Sessions per Week</span>
                  <span className="font-medium">{program?.sessionsPerWeek || 4} sessions</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-white/5">
                  <span className="text-white/50 text-sm">Difficulty</span>
                  <span className="font-medium capitalize">{program?.difficulty || 'Beginner'}</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-white/5">
                  <span className="text-white/50 text-sm">Focus Area</span>
                  <span className="font-medium">{program?.focusArea || 'Full Body'}</span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-white/50 text-sm">Equipment</span>
                  <span className="font-medium">{program?.equipment || 'Bodyweight Only'}</span>
                </div>
              </div>
            </div>

            <div className="bg-[#141418] rounded-xl border border-white/5 p-6 shadow-[0_1px_0_rgba(255,255,255,0.05),0_4px_24px_rgba(0,0,0,0.6)]">
              <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <Icon name="TrendingUp" className="w-5 h-5 text-[#5E6AD2]" />
                What You'll Achieve
              </h3>
              <div className="space-y-3">
                {(program?.goals || [
                  'Build functional strength',
                  'Improve body control',
                  'Increase flexibility',
                  'Master foundational movements',
                  'Develop muscle endurance'
                ]).map((goal, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#5E6AD2]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon name="Check" className="w-3 h-3 text-[#5E6AD2]" />
                    </div>
                    <span className="text-sm text-white/70">{goal}</span>
                  </div>
                ))}
              </div>
            </div>

            {program?.instructor && (
              <div className="bg-[#141418] rounded-xl border border-white/5 p-6 shadow-[0_1px_0_rgba(255,255,255,0.05),0_4px_24px_rgba(0,0,0,0.6)]">
                <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                  <Icon name="User" className="w-5 h-5 text-[#5E6AD2]" />
                  Instructor
                </h3>
                <div className="flex items-center gap-4">
                  <img
                    src={program.instructor.avatar || 'https://placehold.co/64x64/141418/5E6AD2?text=Coach'}
                    alt={program.instructor.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-[#5E6AD2]/30"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/64x64/141418/5E6AD2?text=Coach';
                    }}
                  />
                  <div>
                    <h4 className="font-semibold">{program.instructor.name}</h4>
                    <p className="text-sm text-white/50">{program.instructor.title || 'Certified Coach'}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProgramDetail;