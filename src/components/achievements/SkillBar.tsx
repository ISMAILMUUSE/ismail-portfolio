import React from "react";
import { motion } from "framer-motion";
import type { Skill } from "../../data/achievementsData";

type Props = {
  skill: Skill;
};

const SkillBar: React.FC<Props> = ({ skill }) => {
  return (
    <div className="rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 p-5 hover:bg-white/15 transition-all">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-white font-semibold">{skill.name}</div>
          <div className="text-xs text-white/65">{skill.category}</div>
        </div>
        <div className="text-sm text-white/80 font-semibold">{skill.percent}%</div>
      </div>

      <div className="mt-4 h-2.5 rounded-full bg-white/10 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.percent}%` }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.0, ease: "easeOut" }}
          className={`h-full rounded-full bg-gradient-to-r ${skill.gradient} shadow-[0_0_24px_rgba(168,85,247,0.25)]`}
        />
      </div>
    </div>
  );
};

export default SkillBar;

