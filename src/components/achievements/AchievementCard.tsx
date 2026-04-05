import React from "react";
import { motion, Variants } from "framer-motion";
import type { Achievement } from "../../data/achievementsData";
import { CheckCircle2 } from "lucide-react";

type Props = {
  achievement: Achievement;
  variants?: Variants;
};

const AchievementCard: React.FC<Props> = ({ achievement, variants }) => {
  const Icon = achievement.icon;

  return (
    <motion.article
      variants={variants}
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      className="group relative rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] hover:bg-white/15 transition-all"
    >
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-white/25 to-transparent" />

      <div className="flex items-start gap-4">
        <div
          className={`shrink-0 w-12 h-12 rounded-2xl bg-gradient-to-br ${achievement.gradient} flex items-center justify-center shadow-[0_12px_30px_rgba(0,0,0,0.35)]`}
        >
          <Icon className="w-6 h-6 text-white" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-base md:text-lg font-semibold text-white leading-snug">
              {achievement.title}
            </h3>
            <div className="text-xs text-white/65 shrink-0">{achievement.year}</div>
          </div>

          <div className="mt-1 flex items-center gap-2 flex-wrap">
            <span className="text-sm text-white/70">{achievement.organization}</span>
            {achievement.verified ? (
              <span className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/25 text-emerald-200">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Verified
              </span>
            ) : null}
          </div>

          <p className="mt-3 text-sm text-white/75 leading-relaxed">
            {achievement.description}
          </p>
        </div>
      </div>
    </motion.article>
  );
};

export default AchievementCard;

