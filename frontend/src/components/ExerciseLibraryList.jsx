import React, { useState, useMemo } from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const muscleGroups = [
  'All',
  'Chest',
  'Back',
  'Shoulders',
  'Arms',
  'Core',
  'Legs',
  'Full Body'
];

const difficultyLevels = [
  'All',
  'Beginner',
  'Intermediate',
  'Advanced',
  'Elite'
];

const equipmentOptions = [
  'All',
  'None',
  'Pull-up Bar',
  'Parallel Bars',
  'Rings',
  'Resistance Band'
];

function ExerciseLibraryList({ exercises = [], filters = {} }) {
  const [searchQuery, setSearchQuery] = useState(filters.search || '');
  const [selectedMuscle, setSelectedMuscle] = useState(filters.muscle || 'All');
  const [selectedDifficulty, setSelectedDifficulty] = useState(filters.difficulty || 'All');
  const [selectedEquipment, setSelectedEquipment] = useState(filters.equipment || 'All');
  const [viewMode, setViewMode] = useState('grid');
  const [expandedExercise, setExpandedExercise] = useState(null);

  const filteredExercises = useMemo(() => {
    return exercises.filter((exercise) => {
      const matchesSearch = exercise.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        exercise.description?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesMuscle = selectedMuscle === 'All' || exercise.muscleGroup === selectedMuscle;
      const matchesDifficulty = selectedDifficulty === 'All' || exercise.difficulty === selectedDifficulty;
      const matchesEquipment = selectedEquipment === 'All' || exercise.equipment === selectedEquipment;
      return matchesSearch && matchesMuscle && matchesDifficulty && matchesEquipment;
    });
  }, [exercises, searchQuery, selectedMuscle, selectedDifficulty, selectedEquipment]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedMuscle('All');
    setSelectedDifficulty('All');
    setSelectedEquipment('All');
  };

  const hasActiveFilters = searchQuery || selectedMuscle !== 'All' || selectedDifficulty !== 'All' || selectedEquipment !== 'All';

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'Intermediate': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'Advanced': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      case 'Elite': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getMuscleIcon = (muscle) => {
    switch (muscle) {
      case 'Chest': return 'Heart';
      case 'Back': return 'ArrowUpFromLine';
      case 'Shoulders': return 'Mountain';
      case 'Arms': return 'Dumbbell';
      case 'Core': return 'Circle';
      case 'Legs': return 'Footprints';
      case 'Full Body': return 'Activity';
      default: return 'Target';
    }
  };

  return (
    <div className="w-full">
      <div className="mb-8 space-y-4">
        <div className="relative">
          <Icon
            name="Search"
            className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500"
          />
          <input
            type="text"
            placeholder="Search exercises..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 bg-[#141418] border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#5E6AD2]/50 focus:ring-1 focus:ring-[#5E6AD2]/30 transition-all duration-250"
            style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-white/10 rounded-lg transition-colors duration-250"
            >
              <Icon name="X" className="w-4 h-4 text-gray-500" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <select
              value={selectedMuscle}
              onChange={(e) => setSelectedMuscle(e.target.value)}
              className="appearance-none pl-4 pr-10 py-2.5 bg-[#141418] border border-white/10 rounded-lg text-sm text-white focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-250 cursor-pointer"
              style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}
            >
              {muscleGroups.map((muscle) => (
                <option key={muscle} value={muscle}>{muscle === 'All' ? 'All Muscles' : muscle}</option>
              ))}
            </select>
            <Icon name="ChevronDown" className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
          </div>

          <div className="relative">
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="appearance-none pl-4 pr-10 py-2.5 bg-[#141418] border border-white/10 rounded-lg text-sm text-white focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-250 cursor-pointer"
              style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}
            >
              {difficultyLevels.map((level) => (
                <option key={level} value={level}>{level === 'All' ? 'All Levels' : level}</option>
              ))}
            </select>
            <Icon name="ChevronDown" className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
          </div>

          <div className="relative">
            <select
              value={selectedEquipment}
              onChange={(e) => setSelectedEquipment(e.target.value)}
              className="appearance-none pl-4 pr-10 py-2.5 bg-[#141418] border border-white/10 rounded-lg text-sm text-white focus:outline-none focus:border-[#5E6AD2]/50 transition-all duration-250 cursor-pointer"
              style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}
            >
              {equipmentOptions.map((equipment) => (
                <option key={equipment} value={equipment}>{equipment === 'All' ? 'All Equipment' : equipment}</option>
              ))}
            </select>
            <Icon name="ChevronDown" className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
          </div>

          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-all duration-250"
            >
              <Icon name="RotateCcw" className="w-4 h-4" />
              <span>Clear</span>
            </button>
          )}

          <div className="ml-auto flex items-center gap-1 p-1 bg-[#141418] border border-white/10 rounded-lg">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-md transition-all duration-250 ${viewMode === 'grid' ? 'bg-[#5E6AD2] text-white' : 'text-gray-500 hover:text-white'}`}
            >
              <Icon name="Grid3X3" className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-md transition-all duration-250 ${viewMode === 'list' ? 'bg-[#5E6AD2] text-white' : 'text-gray-500 hover:text-white'}`}
            >
              <Icon name="List" className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500" style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}>
            {filteredExercises.length} exercise{filteredExercises.length !== 1 ? 's' : ''} found
          </span>
        </div>
      </div>

      {filteredExercises.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 mb-6 rounded-2xl bg-[#141418] border border-white/10 flex items-center justify-center">
            <Icon name="SearchX" className="w-8 h-8 text-gray-500" />
          </div>
          <h3
            className="text-xl font-semibold text-white mb-2"
            style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}
          >
            No exercises found
          </h3>
          <p
            className="text-gray-500 max-w-md mb-6"
            style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}
          >
            Try adjusting your search or filters to find what you&apos;re looking for.
          </p>
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-2 px-6 py-3 bg-[#5E6AD2] hover:bg-[#5E6AD2]/90 text-white rounded-lg transition-all duration-250 hover:-translate-y-0.5"
              style={{ boxShadow: '0 0 20px rgba(94,106,210,0.4), 0 4px 12px rgba(0,0,0,0.4)' }}
            >
              <Icon name="RotateCcw" className="w-4 h-4" />
              <span>Clear all filters</span>
            </button>
          )}
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredExercises.map((exercise) => (
            <div
              key={exercise.id}
              className="group relative bg-[#141418] border border-white/10 rounded-xl overflow-hidden transition-all duration-250 hover:-translate-y-0.5 cursor-pointer"
              style={{ boxShadow: '0 1px 0 rgba(255,255,255,0.05), 0 4px 24px rgba(0,0,0,0.6)' }}
              onClick={() => setExpandedExercise(expandedExercise === exercise.id ? null : exercise.id)}
            >
              <div className="aspect-video relative overflow-hidden bg-[#0a0a0c]">
                <img
                  src={`https://images.pexels.com/photos/416717/pexels-photo-416717.jpeg-calisthenics-exercise}`}
                  alt={exercise.name}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://placehold.co/400x225/141418/5E6AD2?text=Exercise';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141418] via-transparent to-transparent" />
                <div className="absolute top-3 right-3 flex gap-2">
                  <span className={`px-2.5 py-1 text-xs font-medium rounded-md border ${getDifficultyColor(exercise.difficulty)}`}>
                    {exercise.difficulty}
                  </span>
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3
                    className="text-lg font-semibold text-white group-hover:text-[#5E6AD2] transition-colors duration-250"
                    style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}
                  >
                    {exercise.name}
                  </h3>
                  <div className="p-2 rounded-lg bg-white/5">
                    <Icon name={getMuscleIcon(exercise.muscleGroup)} className="w-4 h-4 text-[#5E6AD2]" />
                  </div>
                </div>

                <p
                  className="text-sm text-gray-400 line-clamp-2 mb-4"
                  style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}
                >
                  {exercise.description}
                </p>

                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <div className="flex items-center gap-1.5">
                    <Icon name="Target" className="w-3.5 h-3.5" />
                    <span>{exercise.muscleGroup}</span>
                  </div>
                  {exercise.equipment && exercise.equipment !== 'None' && (
                    <div className="flex items-center gap-1.5">
                      <Icon name="Wrench" className="w-3.5 h-3.5" />
                      <span>{exercise.equipment}</span>
                    </div>
                  )}
                </div>

                {expandedExercise === exercise.id && (
                  <div className="mt-4 pt-4 border-t border-white/10">
                    <div className="space-y-3">
                      {exercise.sets && (
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500">Recommended Sets</span>
                          <span className="text-white font-medium">{exercise.sets}</span>
                        </div>
                      )}
                      {exercise.reps && (
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500">Reps</span>
                          <span className="text-white font-medium">{exercise.reps}</span>
                        </div>
                      )}
                      {exercise.hold && (
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500">Hold Time</span>
                          <span className="text-white font-medium">{exercise.hold}</span>
                        </div>
                      )}
                    </div>
                    <button
                      className="w-full mt-4 flex items-center justify-center gap-2 px-4 py-2.5 bg-[#5E6AD2] hover:bg-[#5E6AD2]/90 text-white text-sm font-medium rounded-lg transition-all duration-250"
                      style={{ boxShadow: '0 0 20px rgba(94,106,210,0.4), 0 4px 12px rgba(0,0,0,0.4)' }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Icon name="Play" className="w-4 h-4" />
                      <span>Start Exercise</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredExercises.map((exercise) => (
            <div
              key={exercise.id}
              className="group flex items-center gap-5 p-4 bg-[#141418] border border-white/10 rounded-xl transition-all duration-250 hover:-translate-y-0.5 cursor-pointer"
              style={{ boxShadow: '0 1px 0 rgba(255,255,255,0.05), 0 4px 24px rgba(0,0,0,0.6)' }}
              onClick={() => setExpandedExercise(expandedExercise === exercise.id ? null : exercise.id)}
            >
              <div className="w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-[#0a0a0c]">
                <img
                  src={`https://images.pexels.com/photos/416717/pexels-photo-416717.jpeg-bodyweight-workout}`}
                  alt={exercise.name}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-250"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://placehold.co/80x80/141418/5E6AD2?text=Ex';
                  }}
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-1">
                  <h3
                    className="text-base font-semibold text-white group-hover:text-[#5E6AD2] transition-colors duration-250 truncate"
                    style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}
                  >
                    {exercise.name}
                  </h3>
                  <span className={`px-2 py-0.5 text-xs font-medium rounded border ${getDifficultyColor(exercise.difficulty)}`}>
                    {exercise.difficulty}
                  </span>
                </div>
                <p
                  className="text-sm text-gray-400 truncate mb-2"
                  style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}
                >
                  {exercise.description}
                </p>
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <div className="flex items-center gap-1.5">
                    <Icon name="Target" className="w-3.5 h-3.5" />
                    <span>{exercise.muscleGroup}</span>
                  </div>
                  {exercise.equipment && exercise.equipment !== 'None' && (
                    <div className="flex items-center gap-1.5">
                      <Icon name="Wrench" className="w-3.5 h-3.5" />
                      <span>{exercise.equipment}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  className="p-2.5 rounded-lg bg-white/5 hover:bg-[#5E6AD2] text-gray-400 hover:text-white transition-all duration-250"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Icon name="Bookmark" className="w-5 h-5" />
                </button>
                <button
                  className="p-2.5 rounded-lg bg-[#5E6AD2] hover:bg-[#5E6AD2]/90 text-white transition-all duration-250"
                  style={{ boxShadow: '0 0 20px rgba(94,106,210,0.4), 0 4px 12px rgba(0,0,0,0.4)' }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <Icon name="Play" className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ExerciseLibraryList;