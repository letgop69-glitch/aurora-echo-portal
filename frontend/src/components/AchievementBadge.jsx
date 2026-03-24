import React from 'react';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

const iconMap = {
  strength: 'Dumbbell',
  endurance: 'Timer',
  flexibility: 'Sparkles',
  balance: 'Scale',
  skill: 'Award',
  streak: 'Flame',
  milestone: 'Trophy',
  beginner: 'Star',
  intermediate: 'Medal',
  advanced: 'Crown',
  default: 'Award'
};

function AchievementBadge({ achievement }) {
  const {
    name = 'Achievement Unlocked',
    description = 'You earned this badge',
    category = 'default',
    unlocked = true,
    unlockedAt = null,
    rarity = 'common'
  } = achievement || {};

  const iconName = iconMap[category] || iconMap.default;
  const IconComponent = Icons?.[iconName] || Icons.Award;

  const rarityStyles = {
    common: {
      gradient: 'from-slate-500 to-slate-600',
      glow: 'rgba(100, 116, 139, 0.4)',
      border: 'border-slate-500/30'
    },
    rare: {
      gradient: 'from-[#5E6AD2] to-[#4F5BC7]',
      glow: 'rgba(94, 106, 210, 0.4)',
      border: 'border-[#5E6AD2]/30'
    },
    epic: {
      gradient: 'from-purple-500 to-purple-600',
      glow: 'rgba(168, 85, 247, 0.4)',
      border: 'border-purple-500/30'
    },
    legendary: {
      gradient: 'from-amber-500 to-orange-500',
      glow: 'rgba(245, 158, 11, 0.5)',
      border: 'border-amber-500/40'
    }
  };

  const currentRarity = rarityStyles[rarity] || rarityStyles.common;

  const formatDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className={`relative group ${
        unlocked ? 'cursor-pointer' : 'cursor-default'
      }`}
    >
      <div
        className={`relative overflow-hidden rounded-xl p-4 transition-all duration-250 ${
          unlocked
            ? `bg-[#141418] ${currentRarity.border} border`
            : 'bg-[#141418]/50 border border-white/5'
        }`}
        style={{
          boxShadow: unlocked
            ? `0 1px 0 rgba(255,255,255,0.05), 0 4px 24px rgba(0,0,0,0.6)`
            : 'none'
        }}
      >
        {unlocked && (
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
            style={{
              boxShadow: `0 0 20px ${currentRarity.glow}, 0 4px 12px rgba(0,0,0,0.4)`
            }}
          />
        )}

        <div className="flex items-start gap-4">
          <div
            className={`relative flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center ${
              unlocked
                ? `bg-gradient-to-br ${currentRarity.gradient}`
                : 'bg-white/5'
            }`}
          >
            <IconComponent
              size={28}
              className={unlocked ? 'text-white' : 'text-white/20'}
              strokeWidth={1.5}
            />
            {!unlocked && (
              <div className="absolute inset-0 flex items-center justify-center bg-[#141418]/60 rounded-xl">
                <Icons.Lock size={16} className="text-white/30" strokeWidth={2} />
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3
                className={`text-sm font-semibold tracking-tight truncate ${
                  unlocked ? 'text-white' : 'text-white/40'
                }`}
                style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}
              >
                {name}
              </h3>
              {unlocked && rarity !== 'common' && (
                <span
                  className={`text-[10px] font-medium uppercase tracking-wider px-1.5 py-0.5 rounded bg-gradient-to-r ${currentRarity.gradient} text-white/90`}
                >
                  {rarity}
                </span>
              )}
            </div>

            <p
              className={`text-xs leading-relaxed ${
                unlocked ? 'text-white/60' : 'text-white/25'
              }`}
              style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}
            >
              {description}
            </p>

            {unlocked && unlockedAt && (
              <div className="flex items-center gap-1.5 mt-2">
                <Icons.Calendar size={12} className="text-white/40" strokeWidth={1.5} />
                <span
                  className="text-[10px] text-white/40"
                  style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}
                >
                  {formatDate(unlockedAt)}
                </span>
              </div>
            )}
          </div>

          {unlocked && (
            <div className="flex-shrink-0">
              <Icons.CheckCircle2
                size={18}
                className="text-emerald-400"
                strokeWidth={2}
              />
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default AchievementBadge;
