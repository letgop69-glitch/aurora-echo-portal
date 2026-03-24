import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function SkillsProgression({ skills = [] }) {
  const [expandedSkill, setExpandedSkill] = useState(null);
  const [completedSteps, setCompletedSteps] = useState({});

  const toggleSkill = (skillId) => {
    setExpandedSkill(expandedSkill === skillId ? null : skillId);
  };

  const toggleStepCompletion = (skillId, stepIndex) => {
    const key = `${skillId}-${stepIndex}`;
    setCompletedSteps(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const getProgressPercentage = (skill) => {
    if (!skill.steps || skill.steps.length === 0) return 0;
    const completed = skill.steps.filter((_, idx) => 
      completedSteps[`${skill.id}-${idx}`]
    ).length;
    return Math.round((completed / skill.steps.length) * 100);
  };

  const getDifficultyColor = (difficulty) => {
    const colors = {
      beginner: 'text-emerald-400',
      intermediate: 'text-amber-400',
      advanced: 'text-orange-400',
      elite: 'text-red-400'
    };
    return colors[difficulty?.toLowerCase()] || 'text-[#5E6AD2]';
  };

  const getDifficultyBg = (difficulty) => {
    const colors = {
      beginner: 'bg-emerald-400/10 border-emerald-400/20',
      intermediate: 'bg-amber-400/10 border-amber-400/20',
      advanced: 'bg-orange-400/10 border-orange-400/20',
      elite: 'bg-red-400/10 border-red-400/20'
    };
    return colors[difficulty?.toLowerCase()] || 'bg-[#5E6AD2]/10 border-[#5E6AD2]/20';
  };

  if (!skills || skills.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-6">
        <div className="w-16 h-16 rounded-2xl bg-[#141418] border border-white/5 flex items-center justify-center mb-4">
          <Icon name="Target" className="w-8 h-8 text-[#5E6AD2]" />
        </div>
        <p className="text-white/60 text-sm font-medium">No skills available</p>
        <p className="text-white/40 text-xs mt-1">Skills will appear here once added</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="space-y-4">
        {skills.map((skill, skillIndex) => {
          const isExpanded = expandedSkill === skill.id;
          const progress = getProgressPercentage(skill);
          const isComplete = progress === 100;

          return (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.25, 
                ease: [0.16, 1, 0.3, 1],
                delay: skillIndex * 0.05 
              }}
              className="group"
            >
              <div
                className={`
                  relative rounded-xl overflow-hidden
                  bg-[#141418] border border-white/5
                  transition-all duration-250 ease-[cubic-bezier(0.16,1,0.3,1)]
                  ${isExpanded ? 'shadow-[0_1px_0_rgba(255,255,255,0.05),0_4px_24px_rgba(0,0,0,0.6)]' : ''}
                  hover:shadow-[0_1px_0_rgba(255,255,255,0.05),0_4px_24px_rgba(0,0,0,0.6)]
                  hover:-translate-y-0.5
                `}
              >
                <button
                  onClick={() => toggleSkill(skill.id)}
                  className="w-full text-left p-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5E6AD2]/50 rounded-xl"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4 flex-1 min-w-0">
                      <div className={`
                        w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0
                        ${isComplete 
                          ? 'bg-emerald-500/10 border border-emerald-500/20' 
                          : 'bg-[#5E6AD2]/10 border border-[#5E6AD2]/20'
                        }
                        transition-colors duration-250
                      `}>
                        <Icon 
                          name={skill.icon || 'Dumbbell'} 
                          className={`w-5 h-5 ${isComplete ? 'text-emerald-400' : 'text-[#5E6AD2]'}`} 
                        />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-white font-semibold text-base truncate">
                            {skill.name}
                          </h3>
                          {skill.difficulty && (
                            <span className={`
                              text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md border
                              ${getDifficultyBg(skill.difficulty)} ${getDifficultyColor(skill.difficulty)}
                            `}>
                              {skill.difficulty}
                            </span>
                          )}
                        </div>
                        
                        {skill.description && (
                          <p className="text-white/50 text-sm mt-1 line-clamp-1">
                            {skill.description}
                          </p>
                        )}
                        
                        <div className="flex items-center gap-4 mt-3">
                          <div className="flex-1 max-w-[200px]">
                            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                className={`h-full rounded-full ${
                                  isComplete 
                                    ? 'bg-gradient-to-r from-emerald-500 to-emerald-400' 
                                    : 'bg-gradient-to-r from-[#5E6AD2] to-[#7C85E0]'
                                }`}
                              />
                            </div>
                          </div>
                          <span className="text-xs font-medium text-white/40 tabular-nums">
                            {progress}%
                          </span>
                          <span className="text-xs text-white/30">
                            {skill.steps?.length || 0} steps
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className={`
                      w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0
                      bg-white/5 border border-white/5
                      transition-transform duration-250 ease-[cubic-bezier(0.16,1,0.3,1)]
                      ${isExpanded ? 'rotate-180' : ''}
                    `}>
                      <Icon name="ChevronDown" className="w-4 h-4 text-white/40" />
                    </div>
                  </div>
                </button>

                <motion.div
                  initial={false}
                  animate={{
                    height: isExpanded ? 'auto' : 0,
                    opacity: isExpanded ? 1 : 0
                  }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-5 pt-2">
                    <div className="border-t border-white/5 pt-4">
                      <div className="relative">
                        {skill.steps?.map((step, stepIndex) => {
                          const stepKey = `${skill.id}-${stepIndex}`;
                          const isStepComplete = completedSteps[stepKey];
                          const isLastStep = stepIndex === skill.steps.length - 1;

                          return (
                            <div key={stepIndex} className="relative flex gap-4">
                              {!isLastStep && (
                                <div 
                                  className={`
                                    absolute left-[15px] top-8 w-0.5 h-[calc(100%-8px)]
                                    ${isStepComplete ? 'bg-[#5E6AD2]/40' : 'bg-white/10'}
                                    transition-colors duration-250
                                  `}
                                />
                              )}
                              
                              <button
                                onClick={() => toggleStepCompletion(skill.id, stepIndex)}
                                className={`
                                  w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center
                                  border-2 transition-all duration-250 ease-[cubic-bezier(0.16,1,0.3,1)]
                                  focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5E6AD2]/50
                                  ${isStepComplete 
                                    ? 'bg-[#5E6AD2] border-[#5E6AD2] shadow-[0_0_20px_rgba(94,106,210,0.4)]' 
                                    : 'bg-transparent border-white/20 hover:border-[#5E6AD2]/60'
                                  }
                                `}
                              >
                                {isStepComplete ? (
                                  <Icon name="Check" className="w-4 h-4 text-white" />
                                ) : (
                                  <span className="text-xs font-semibold text-white/40">
                                    {stepIndex + 1}
                                  </span>
                                )}
                              </button>
                              
                              <div className="flex-1 pb-6">
                                <div className="flex items-start justify-between gap-3">
                                  <div className="flex-1 min-w-0">
                                    <h4 className={`
                                      font-medium text-sm transition-colors duration-250
                                      ${isStepComplete ? 'text-white/50 line-through' : 'text-white'}
                                    `}>
                                      {step.name}
                                    </h4>
                                    {step.description && (
                                      <p className="text-white/40 text-xs mt-1 leading-relaxed">
                                        {step.description}
                                      </p>
                                    )}
                                    {step.requirements && (
                                      <div className="flex items-center gap-2 mt-2">
                                        <Icon name="Info" className="w-3 h-3 text-[#5E6AD2]/60" />
                                        <span className="text-[11px] text-[#5E6AD2]/80">
                                          {step.requirements}
                                        </span>
                                      </div>
                                    )}
                                  </div>
                                  
                                  {step.duration && (
                                    <span className="text-[10px] font-medium text-white/30 bg-white/5 px-2 py-1 rounded-md flex-shrink-0">
                                      {step.duration}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default SkillsProgression;
