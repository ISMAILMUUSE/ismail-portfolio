import React from "react";
import { motion, Variants } from "framer-motion";
import type { Stat } from "../../data/achievementsData";

type Props = {
  stat: Stat;
  variants?: Variants;
};

const StatsCard: React.FC<Props> = ({ stat, variants }) => {
  const Icon = stat.icon;

  return (
    <motion.div
      variants={variants}
      whileHover={{ y: -6, scale: 1.03 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      className="group rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] hover:bg-white/15 transition-all"
    >
      <div className="flex items-center gap-4">
        <div
          className={`shrink-0 w-12 h-12 rounded-2xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-[0_12px_30px_rgba(0,0,0,0.35)]`}
        >
          <Icon className="w-6 h-6 text-white" />
        </div>

        <div className="min-w-0">
          <div className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            {stat.value}
          </div>
          <div className="text-sm text-white/70">{stat.label}</div>
        </div>
      </div>
    </motion.div>
  );
};

export default StatsCard;

