import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function CustomWorkoutBuilder({ exercises = [] }) {
  const [workoutName, setWorkoutName] = useState('');
  const [workoutDescription, setWorkoutDescription] = useState('');
  const [selectedExercises, setSelectedExercises] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [savedMessage, setSavedMessage] = useState('');

  const filteredExercises = exercises.filter(exercise =>
    exercise.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    exercise.category?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddExercise = (exercise) => {
    const existingIndex = selectedExercises.findIndex(e => e.id === exercise.id);
    if (existingIndex === -1) {
      setSelectedExercises(prev => [...prev, {
        ...exercise,
        sets: 3,
        reps: 10,
        restSeconds: 60,
        notes: ''
      }]);
    }
  };

  const handleRemoveExercise = (exerciseId) => {
    setSelectedExercises(prev => prev.filter(e => e.id !== exerciseId));
  };

  const handleUpdateExercise = (exerciseId, field, value) => {
    setSelectedExercises(prev => prev.map(e =>
      e.id === exerciseId ? { ...e, [field]: value } : e
    ));
  };

  const handleMoveExercise = (index, direction) => {
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= selectedExercises.length) return;
    const updated = [...selectedExercises];
    [updated[index], updated[newIndex]] = [updated[newIndex], updated[index]];
    setSelectedExercises(updated);
  };

  const handleSaveWorkout = async () => {
    if (!workoutName.trim() || selectedExercises.length === 0) return;
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    setSavedMessage('Workout saved successfully!');
    setIsSaving(false);
    setTimeout(() => setSavedMessage(''), 3000);
  };

  const handleClearWorkout = () => {
    setWorkoutName('');
    setWorkoutDescription('');
    setSelectedExercises([]);
    setSearchQuery('');
  };

  const totalDuration = selectedExercises.reduce((acc, ex) => {
    const exerciseTime = (ex.sets * ex.reps * 3) + (ex.sets * ex.restSeconds);
    return acc + exerciseTime;
  }, 0);

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    return mins > 0 ? `${mins} min` : '< 1 min';
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white font-['Inter'] p-6 md:p-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mb-2">
            Build Your Workout
          </h1>
          <p className="text-gray-400 text-lg">
            Create a custom calisthenics routine tailored to your goals
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            <div className="bg-[#141418] rounded-xl p-6 border border-white/5 shadow-[0_1px_0_rgba(255,255,255,0.05),0_4px_24px_rgba(0,0,0,0.6)]">
              <h2 className="text-lg font-medium mb-4 flex items-center gap-2">
                <Icon name="FileText" className="w-5 h-5 text-[#5E6AD2]" />
                Workout Details
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Workout Name</label>
                  <input
                    type="text"
                    value={workoutName}
                    onChange={(e) => setWorkoutName(e.target.value)}
                    placeholder="e.g., Upper Body Strength"
                    className="w-full bg-[#0a0a0f] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#5E6AD2] focus:ring-1 focus:ring-[#5E6AD2]/50 transition-all duration-250"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Description (optional)</label>
                  <textarea
                    value={workoutDescription}
                    onChange={(e) => setWorkoutDescription(e.target.value)}
                    placeholder="Add notes about this workout..."
                    rows={3}
                    className="w-full bg-[#0a0a0f] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#5E6AD2] focus:ring-1 focus:ring-[#5E6AD2]/50 transition-all duration-250 resize-none"
                  />
                </div>
              </div>
            </div>

            <div className="bg-[#141418] rounded-xl p-6 border border-white/5 shadow-[0_1px_0_rgba(255,255,255,0.05),0_4px_24px_rgba(0,0,0,0.6)]">
              <h2 className="text-lg font-medium mb-4 flex items-center gap-2">
                <Icon name="Search" className="w-5 h-5 text-[#5E6AD2]" />
                Exercise Library
              </h2>
              <div className="relative mb-4">
                <Icon name="Search" className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search exercises..."
                  className="w-full bg-[#0a0a0f] border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#5E6AD2] focus:ring-1 focus:ring-[#5E6AD2]/50 transition-all duration-250"
                />
              </div>
              <div className="max-h-80 overflow-y-auto space-y-2 pr-2 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
                {filteredExercises.length > 0 ? (
                  filteredExercises.map((exercise) => {
                    const isSelected = selectedExercises.some(e => e.id === exercise.id);
                    return (
                      <motion.button
                        key={exercise.id}
                        onClick={() => handleAddExercise(exercise)}
                        disabled={isSelected}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        className={`w-full text-left p-4 rounded-lg border transition-all duration-250 ${
                          isSelected
                            ? 'bg-[#5E6AD2]/10 border-[#5E6AD2]/30 cursor-not-allowed'
                            : 'bg-[#0a0a0f] border-white/5 hover:border-[#5E6AD2]/50 hover:shadow-[0_0_20px_rgba(94,106,210,0.2)]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-medium text-white">{exercise.name}</h3>
                            <p className="text-sm text-gray-500 mt-1">{exercise.category}</p>
                          </div>
                          {isSelected ? (
                            <Icon name="Check" className="w-5 h-5 text-[#5E6AD2]" />
                          ) : (
                            <Icon name="Plus" className="w-5 h-5 text-gray-400" />
                          )}
                        </div>
                      </motion.button>
                    );
                  })
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <Icon name="Dumbbell" className="w-10 h-10 mx-auto mb-3 opacity-50" />
                    <p>No exercises found</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            <div className="bg-[#141418] rounded-xl p-6 border border-white/5 shadow-[0_1px_0_rgba(255,255,255,0.05),0_4px_24px_rgba(0,0,0,0.6)]">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-medium flex items-center gap-2">
                  <Icon name="ListOrdered" className="w-5 h-5 text-[#5E6AD2]" />
                  Your Routine
                </h2>
                <div className="flex items-center gap-4 text-sm text-gray-400">
                  <span className="flex items-center gap-1">
                    <Icon name="Zap" className="w-4 h-4" />
                    {selectedExercises.length} exercises
                  </span>
                  <span className="flex items-center gap-1">
                    <Icon name="Clock" className="w-4 h-4" />
                    {formatDuration(totalDuration)}
                  </span>
                </div>
              </div>

              <div className="min-h-[300px] max-h-[500px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
                <AnimatePresence mode="popLayout">
                  {selectedExercises.length > 0 ? (
                    selectedExercises.map((exercise, index) => (
                      <motion.div
                        key={exercise.id}
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.2 }}
                        className="bg-[#0a0a0f] border border-white/5 rounded-xl p-4 mb-3 hover:border-white/10 transition-all duration-250"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <span className="w-7 h-7 bg-[#5E6AD2]/20 text-[#5E6AD2] rounded-lg flex items-center justify-center text-sm font-medium">
                              {index + 1}
                            </span>
                            <div>
                              <h3 className="font-medium text-white">{exercise.name}</h3>
                              <p className="text-xs text-gray-500">{exercise.category}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => handleMoveExercise(index, 'up')}
                              disabled={index === 0}
                              className="p-1.5 rounded-md text-gray-500 hover:text-white hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-250"
                            >
                              <Icon name="ChevronUp" className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleMoveExercise(index, 'down')}
                              disabled={index === selectedExercises.length - 1}
                              className="p-1.5 rounded-md text-gray-500 hover:text-white hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-250"
                            >
                              <Icon name="ChevronDown" className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleRemoveExercise(exercise.id)}
                              className="p-1.5 rounded-md text-gray-500 hover:text-[#FF3621] hover:bg-[#FF3621]/10 transition-all duration-250"
                            >
                              <Icon name="X" className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-3">
                          <div>
                            <label className="block text-xs text-gray-500 mb-1">Sets</label>
                            <input
                              type="number"
                              min="1"
                              max="20"
                              value={exercise.sets}
                              onChange={(e) => handleUpdateExercise(exercise.id, 'sets', parseInt(e.target.value) || 1)}
                              className="w-full bg-[#141418] border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-[#5E6AD2] transition-all duration-250"
                            />
                          </div>
                          <div>
                            <label className="block text-xs text-gray-500 mb-1">Reps</label>
                            <input
                              type="number"
                              min="1"
                              max="100"
                              value={exercise.reps}
                              onChange={(e) => handleUpdateExercise(exercise.id, 'reps', parseInt(e.target.value) || 1)}
                              className="w-full bg-[#141418] border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-[#5E6AD2] transition-all duration-250"
                            />
                          </div>
                          <div>
                            <label className="block text-xs text-gray-500 mb-1">Rest (s)</label>
                            <input
                              type="number"
                              min="0"
                              max="300"
                              step="15"
                              value={exercise.restSeconds}
                              onChange={(e) => handleUpdateExercise(exercise.id, 'restSeconds', parseInt(e.target.value) || 0)}
                              className="w-full bg-[#141418] border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-[#5E6AD2] transition-all duration-250"
                            />
                          </div>
                        </div>
                        <div className="mt-3">
                          <input
                            type="text"
                            placeholder="Add notes..."
                            value={exercise.notes}
                            onChange={(e) => handleUpdateExercise(exercise.id, 'notes', e.target.value)}
                            className="w-full bg-[#141418] border border-white/10 rounded-lg px-3 py-2 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[#5E6AD2] transition-all duration-250"
                          />
                        </div>
                      </motion.div>
                    ))
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex flex-col items-center justify-center py-16 text-gray-500"
                    >
                      <Icon name="Plus" className="w-12 h-12 mb-3 opacity-30" />
                      <p className="text-center">Add exercises from the library<br />to build your routine</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleClearWorkout}
                disabled={selectedExercises.length === 0}
                className="flex-1 px-6 py-3 rounded-lg border border-white/10 text-gray-400 font-medium hover:text-white hover:border-white/20 hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-250"
              >
                <span className="flex items-center justify-center gap-2">
                  <Icon name="Trash2" className="w-4 h-4" />
                  Clear
                </span>
              </button>
              <motion.button
                onClick={handleSaveWorkout}
                disabled={!workoutName.trim() || selectedExercises.length === 0 || isSaving}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="flex-[2] px-6 py-3 rounded-lg bg-[#5E6AD2] text-white font-medium hover:shadow-[0_0_20px_rgba(94,106,210,0.4),0_4px_12px_rgba(0,0,0,0.4)] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none transition-all duration-250"
              >
                <span className="flex items-center justify-center gap-2">
                  {isSaving ? (
                    <Icon name="Loader2" className="w-4 h-4 animate-spin" />
                  ) : (
                    <Icon name="Save" className="w-4 h-4" />
                  )}
                  {isSaving ? 'Saving...' : 'Save Workout'}
                </span>
              </motion.button>
            </div>

            <AnimatePresence>
              {savedMessage && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-lg p-4 flex items-center gap-3"
                >
                  <Icon name="CheckCircle" className="w-5 h-5" />
                  <span>{savedMessage}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default CustomWorkoutBuilder;
