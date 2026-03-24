import React, { useState, useEffect, useCallback } from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function WorkoutTracker({ activeWorkout, timer }) {
  const [exercises, setExercises] = useState(() => {
    if (activeWorkout?.exercises) {
      return activeWorkout.exercises.map((ex, idx) => ({
        ...ex,
        id: ex.id || `ex-${idx}`,
        sets: ex.sets || 3,
        targetReps: ex.targetReps || 10,
        completedSets: ex.completedSets || [],
        isExpanded: idx === 0,
      }));
    }
    return [];
  });

  const [currentTime, setCurrentTime] = useState(timer?.initialTime || 0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [restTimer, setRestTimer] = useState(0);
  const [isResting, setIsResting] = useState(false);
  const [activeExerciseId, setActiveExerciseId] = useState(exercises[0]?.id || null);

  useEffect(() => {
    let interval;
    if (isTimerRunning && !isResting) {
      interval = setInterval(() => {
        setCurrentTime((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, isResting]);

  useEffect(() => {
    let interval;
    if (isResting && restTimer > 0) {
      interval = setInterval(() => {
        setRestTimer((prev) => {
          if (prev <= 1) {
            setIsResting(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isResting, restTimer]);

  const formatTime = useCallback((seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }, []);

  const toggleTimer = () => {
    setIsTimerRunning((prev) => !prev);
  };

  const resetTimer = () => {
    setCurrentTime(0);
    setIsTimerRunning(false);
  };

  const startRestTimer = (duration = 60) => {
    setRestTimer(duration);
    setIsResting(true);
  };

  const skipRest = () => {
    setRestTimer(0);
    setIsResting(false);
  };

  const completeSet = (exerciseId, setIndex, reps) => {
    setExercises((prev) =>
      prev.map((ex) => {
        if (ex.id === exerciseId) {
          const newCompletedSets = [...ex.completedSets];
          newCompletedSets[setIndex] = { reps, completedAt: Date.now() };
          return { ...ex, completedSets: newCompletedSets };
        }
        return ex;
      })
    );
    startRestTimer(60);
  };

  const toggleExercise = (exerciseId) => {
    setActiveExerciseId(exerciseId);
    setExercises((prev) =>
      prev.map((ex) => ({
        ...ex,
        isExpanded: ex.id === exerciseId,
      }))
    );
  };

  const getExerciseProgress = (exercise) => {
    const completed = exercise.completedSets.filter(Boolean).length;
    return Math.round((completed / exercise.sets) * 100);
  };

  const getTotalProgress = () => {
    if (exercises.length === 0) return 0;
    const totalSets = exercises.reduce((acc, ex) => acc + ex.sets, 0);
    const completedSets = exercises.reduce(
      (acc, ex) => acc + ex.completedSets.filter(Boolean).length,
      0
    );
    return Math.round((completedSets / totalSets) * 100);
  };

  const workoutName = activeWorkout?.name || 'Current Workout';

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-white font-['Inter'] antialiased">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-white mb-1">
                {workoutName}
              </h1>
              <p className="text-sm text-gray-400">
                {exercises.length} exercises • {getTotalProgress()}% complete
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={resetTimer}
                className="p-2 rounded-lg bg-[#141418] hover:bg-[#1a1a1f] transition-all duration-250 ease-[cubic-bezier(0.16,1,0.3,1)]"
              >
                <Icon name="RotateCcw" className="w-4 h-4 text-gray-400" />
              </button>
              <button
                onClick={toggleTimer}
                className="p-2 rounded-lg bg-[#5E6AD2] hover:bg-[#6b77df] transition-all duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] shadow-[0_0_20px_rgba(94,106,210,0.4),0_4px_12px_rgba(0,0,0,0.4)]"
              >
                <Icon
                  name={isTimerRunning ? 'Pause' : 'Play'}
                  className="w-4 h-4 text-white"
                />
              </button>
            </div>
          </div>

          <div className="bg-[#141418] rounded-xl p-6 shadow-[0_1px_0_rgba(255,255,255,0.05),0_4px_24px_rgba(0,0,0,0.6)]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                Elapsed Time
              </span>
              <div className="flex items-center gap-2">
                <Icon name="Clock" className="w-4 h-4 text-[#5E6AD2]" />
                <span className="text-3xl font-mono font-semibold tracking-tight">
                  {formatTime(currentTime)}
                </span>
              </div>
            </div>

            <div className="h-1.5 bg-[#1f1f24] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#5E6AD2] to-[#7c87e6] rounded-full transition-all duration-500"
                style={{ width: `${getTotalProgress()}%` }}
              />
            </div>
          </div>
        </div>

        {isResting && (
          <div className="mb-6 bg-[#141418] border border-[#FF3621]/20 rounded-xl p-5 shadow-[0_1px_0_rgba(255,255,255,0.05),0_4px_24px_rgba(0,0,0,0.6)]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#FF3621]/10 flex items-center justify-center">
                  <Icon name="Timer" className="w-5 h-5 text-[#FF3621]" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">Rest Period</p>
                  <p className="text-2xl font-mono font-semibold text-[#FF3621]">
                    {formatTime(restTimer)}
                  </p>
                </div>
              </div>
              <button
                onClick={skipRest}
                className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white bg-[#1f1f24] hover:bg-[#252529] rounded-lg transition-all duration-250"
              >
                Skip
              </button>
            </div>
          </div>
        )}

        <div className="space-y-3">
          {exercises.map((exercise, exerciseIndex) => {
            const progress = getExerciseProgress(exercise);
            const isActive = exercise.id === activeExerciseId;
            const isComplete = progress === 100;

            return (
              <div
                key={exercise.id}
                className={`bg-[#141418] rounded-xl overflow-hidden transition-all duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] shadow-[0_1px_0_rgba(255,255,255,0.05),0_4px_24px_rgba(0,0,0,0.6)] ${
                  isActive ? 'ring-1 ring-[#5E6AD2]/50' : ''
                } ${isActive ? 'hover:translate-y-[-2px]' : ''}`}
              >
                <button
                  onClick={() => toggleExercise(exercise.id)}
                  className="w-full p-4 flex items-center justify-between text-left"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        isComplete
                          ? 'bg-green-500/10'
                          : 'bg-[#5E6AD2]/10'
                      }`}
                    >
                      {isComplete ? (
                        <Icon name="Check" className="w-5 h-5 text-green-500" />
                      ) : (
                        <span className="text-sm font-semibold text-[#5E6AD2]">
                          {exerciseIndex + 1}
                        </span>
                      )}
                    </div>
                    <div>
                      <h3 className="font-medium text-white">{exercise.name}</h3>
                      <p className="text-sm text-gray-500">
                        {exercise.completedSets.filter(Boolean).length} / {exercise.sets} sets
                        {exercise.targetReps && ` • ${exercise.targetReps} reps`}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-16 h-1.5 bg-[#1f1f24] rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          isComplete ? 'bg-green-500' : 'bg-[#5E6AD2]'
                        }`}
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <Icon
                      name={exercise.isExpanded ? 'ChevronUp' : 'ChevronDown'}
                      className="w-5 h-5 text-gray-500"
                    />
                  </div>
                </button>

                {exercise.isExpanded && (
                  <div className="px-4 pb-4">
                    <div className="border-t border-[#1f1f24] pt-4">
                      <div className="grid gap-2">
                        {Array.from({ length: exercise.sets }).map((_, setIndex) => {
                          const setData = exercise.completedSets[setIndex];
                          const isSetComplete = Boolean(setData);

                          return (
                            <div
                              key={setIndex}
                              className={`flex items-center justify-between p-3 rounded-lg transition-all duration-200 ${
                                isSetComplete
                                  ? 'bg-green-500/5 border border-green-500/20'
                                  : 'bg-[#1a1a1f] border border-transparent'
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <div
                                  className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                                    isSetComplete
                                      ? 'bg-green-500/10'
                                      : 'bg-[#252529]'
                                  }`}
                                >
                                  {isSetComplete ? (
                                    <Icon
                                      name="Check"
                                      className="w-4 h-4 text-green-500"
                                    />
                                  ) : (
                                    <span className="text-xs font-medium text-gray-500">
                                      {setIndex + 1}
                                    </span>
                                  )}
                                </div>
                                <div>
                                  <p className="text-sm font-medium text-white">
                                    Set {setIndex + 1}
                                  </p>
                                  <p className="text-xs text-gray-500">
                                    {isSetComplete
                                      ? `${setData.reps} reps completed`
                                      : `Target: ${exercise.targetReps} reps`}
                                  </p>
                                </div>
                              </div>

                              {!isSetComplete && (
                                <div className="flex items-center gap-2">
                                  {[exercise.targetReps - 2, exercise.targetReps, exercise.targetReps + 2]
                                    .filter((r) => r > 0)
                                    .map((reps) => (
                                      <button
                                        key={reps}
                                        onClick={() => completeSet(exercise.id, setIndex, reps)}
                                        className="px-3 py-1.5 text-xs font-medium bg-[#252529] hover:bg-[#5E6AD2] text-gray-300 hover:text-white rounded-md transition-all duration-200"
                                      >
                                        {reps}
                                      </button>
                                    ))}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {exercises.length === 0 && (
          <div className="bg-[#141418] rounded-xl p-12 text-center shadow-[0_1px_0_rgba(255,255,255,0.05),0_4px_24px_rgba(0,0,0,0.6)]">
            <div className="w-16 h-16 rounded-2xl bg-[#5E6AD2]/10 flex items-center justify-center mx-auto mb-4">
              <Icon name="Dumbbell" className="w-8 h-8 text-[#5E6AD2]" />
            </div>
            <h3 className="text-lg font-medium text-white mb-2">No Active Workout</h3>
            <p className="text-sm text-gray-500">
              Select a workout from your programs to begin tracking
            </p>
          </div>
        )}

        {exercises.length > 0 && getTotalProgress() === 100 && (
          <div className="mt-6 bg-gradient-to-r from-green-500/10 to-[#5E6AD2]/10 border border-green-500/20 rounded-xl p-6 text-center">
            <div className="w-14 h-14 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4">
              <Icon name="Trophy" className="w-7 h-7 text-green-500" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Workout Complete!</h3>
            <p className="text-sm text-gray-400 mb-4">
              Great work! You finished in {formatTime(currentTime)}
            </p>
            <button className="px-6 py-2.5 bg-[#5E6AD2] hover:bg-[#6b77df] text-white font-medium rounded-lg transition-all duration-250 shadow-[0_0_20px_rgba(94,106,210,0.4),0_4px_12px_rgba(0,0,0,0.4)]">
              Save Workout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default WorkoutTracker;