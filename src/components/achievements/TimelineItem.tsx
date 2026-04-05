import React from "react";
import { motion } from "framer-motion";
import type { Timeline } from "../../data/achievementsData";

type Props = {
  item: Timeline;
  index: number;
};

const TimelineItem: React.FC<Props> = ({ item, index }) => {
  const Icon = item.icon;
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -40 : 40, y: 10 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65 }}
      className="relative flex md:items-center"
    >
      {/* spacing block for alternating layout */}
      <div className={`hidden md:block md:w-5/12 ${isLeft ? "md:order-1" : "md:order-3"}`} />

      {/* center dot */}
      <div className="shrink-0 md:order-2 flex justify-center">
        <motion.div
          whileHover={{ scale: 1.14 }}
          transition={{ type: "spring", stiffness: 420, damping: 14 }}
          className="relative w-12 h-12 flex items-center justify-center"
        >
          <div
            className={`relative w-11 h-11 rounded-full bg-gradient-to-br ${item.gradient} border-[4px] border-slate-950 flex items-center justify-center shadow-[0_14px_40px_rgba(0,0,0,0.45)]`}
          >
            <Icon className="w-5 h-5 text-white" />
          </div>
        </motion.div>
      </div>

      {/* card */}
      <div
        className={[
          "w-full md:w-5/12 pl-8 md:pl-0",
          isLeft ? "md:order-3 md:pl-8" : "md:order-1 md:pr-8",
        ].join(" ")}
      >
        <motion.div
          whileHover={{
            y: -6,
            boxShadow: "0 0 34px rgba(99,102,241,0.16), 0 0 0 1px rgba(255,255,255,0.05) inset",
          }}
          className="group rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] hover:bg-white/15 transition-all"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-xs font-semibold text-white/65">{item.year}</div>
              <h3 className="mt-1 text-lg font-semibold text-white">{item.role}</h3>
              <div className="text-sm text-white/70">{item.company}</div>
            </div>
          </div>

          <p className="mt-3 text-sm text-white/75 leading-relaxed">{item.description}</p>

          <ul className="mt-4 space-y-2 text-sm text-white/75">
            {item.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2">
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-white/60 shrink-0" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default TimelineItem;

