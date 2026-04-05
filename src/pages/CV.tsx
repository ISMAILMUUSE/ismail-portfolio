import React from "react";
import { motion, Variants } from "framer-motion";
import { Briefcase, CircuitBoard, Leaf } from "lucide-react";

type TimelineItem = {
  title: string;
  date: string;
  description: React.ReactNode;
  icon: React.ReactNode;
  accent: "blue" | "teal" | "emerald";
};

const CV: React.FC = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.15 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
  };

  const items: TimelineItem[] = [
    {
      title: "Electronics Certificates",
      date: "15 Jan 2024 – 15 Jun 2024",
      description: (
        <>
          <ul className="text-slate-200/90 text-sm space-y-2 mb-4">
            <li className="flex items-start">
              <span className="text-cyan-300 mr-2">•</span>
              <span>CCTV Installation</span>
            </li>
            <li className="flex items-start">
              <span className="text-cyan-300 mr-2">•</span>
              <span>Network Installation</span>
            </li>
            <li className="flex items-start">
              <span className="text-cyan-300 mr-2">•</span>
              <span>Phone Repair</span>
            </li>
          </ul>
          <p className="text-slate-300/80 italic text-sm">&ldquo;My first step into the tech world.&rdquo;</p>
        </>
      ),
      icon: <CircuitBoard className="w-5 h-5 text-white" />,
      accent: "blue",
    },
    {
      title: "Work Experience in Electronics",
      date: "Aug 2024 – Jun 2025",
      description: (
        <p className="text-slate-200/90 text-sm leading-relaxed">
          Worked for almost a year applying electronics skills, gaining hands-on experience and developing
          problem-solving abilities.
        </p>
      ),
      icon: <Briefcase className="w-5 h-5 text-white" />,
      accent: "teal",
    },
    {
      title: "Professional Program Certificate of Ecotourism",
      date: "23 Sep 2024 – 24 Mar 2025",
      description: (
        <p className="text-slate-200/90 text-sm leading-relaxed">
          Learned sustainable tourism practices and environmental management.
        </p>
      ),
      icon: <Leaf className="w-5 h-5 text-white" />,
      accent: "emerald",
    },
  ];

  const accentStyles: Record<TimelineItem["accent"], { card: string; line: string; dot: string; pulse: string }> = {
    blue: {
      card: "from-slate-900/55 via-blue-950/45 to-slate-900/55 border-sky-400/15 hover:border-cyan-300/40",
      line: "via-sky-400/50",
      dot: "from-sky-500 to-cyan-500",
      pulse: "rgba(34,211,238,0.7)",
    },
    teal: {
      card: "from-slate-900/55 via-teal-950/45 to-slate-900/55 border-teal-400/15 hover:border-cyan-300/40",
      line: "via-teal-400/50",
      dot: "from-teal-500 to-cyan-500",
      pulse: "rgba(20,184,166,0.7)",
    },
    emerald: {
      card: "from-slate-900/55 via-emerald-950/45 to-slate-900/55 border-emerald-400/15 hover:border-cyan-300/40",
      line: "via-emerald-400/50",
      dot: "from-emerald-500 to-teal-400",
      pulse: "rgba(16,185,129,0.7)",
    },
  };

  return (
    <section className="relative min-h-screen overflow-x-hidden rounded-3xl bg-gradient-to-b from-slate-950 via-blue-950 to-slate-950 text-white">
      {/* ambient glows */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="absolute w-[28rem] h-[28rem] rounded-full bg-cyan-500/15 blur-3xl -top-24 -left-24"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="absolute w-[28rem] h-[28rem] rounded-full bg-sky-500/15 blur-3xl -bottom-24 -right-24"
        />
      </div>

      <motion.div
        className="relative z-10 max-w-5xl mx-auto px-6 py-20 md:py-28"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <motion.div variants={itemVariants} className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-sky-300 via-cyan-300 to-teal-300 bg-clip-text text-transparent">
              My CV Timeline
            </span>
          </h2>
          <p className="mt-3 text-slate-200/70 text-sm md:text-base">
            A quick snapshot of my learning and professional journey.
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="relative max-w-3xl mx-auto">
          {/* center line (desktop) */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-cyan-400/35 to-transparent hidden md:block" />
          {/* left line (mobile) */}
          <div className="absolute left-3 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-cyan-400/35 to-transparent md:hidden" />

          <div className="space-y-12">
            {items.map((it, idx) => {
              const styles = accentStyles[it.accent];
              return (
                <motion.div
                  key={it.title}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -36 : 36 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.6 }}
                  className="relative flex md:items-center"
                >
                  {/* left/right spacing blocks for alternating layout */}
                  <div className={`hidden md:block md:w-5/12 ${idx % 2 === 0 ? "md:order-1" : "md:order-3"}`} />

                  {/* dot + icon */}
                  <div className={`shrink-0 ${idx % 2 === 0 ? "md:order-2" : "md:order-2"} flex justify-center`}>
                    <motion.div
                      whileHover={{ scale: 1.18 }}
                      transition={{ type: "spring", stiffness: 420, damping: 14 }}
                      className="relative w-10 h-10 md:w-12 md:h-12 flex items-center justify-center"
                    >
                      <motion.div
                        animate={{
                          boxShadow: [`0 0 0 0px ${styles.pulse}`, `0 0 0 12px rgba(0,0,0,0)`],
                        }}
                        transition={{ duration: 2.2, repeat: Infinity }}
                        className="absolute inset-0 rounded-full"
                      />
                      <div
                        className={`relative w-10 h-10 md:w-11 md:h-11 bg-gradient-to-br ${styles.dot} rounded-full flex items-center justify-center border-[4px] border-slate-950 shadow-[0_10px_28px_rgba(0,0,0,0.45)]`}
                      >
                        {it.icon}
                      </div>
                    </motion.div>
                  </div>

                  {/* card */}
                  <div
                    className={`w-full md:w-5/12 ${idx % 2 === 0 ? "md:order-3 md:pl-8" : "md:order-1 md:pr-8"} pl-8 md:pl-0`}
                  >
                    <motion.div
                      whileHover={{
                        y: -6,
                        boxShadow: "0 0 32px rgba(34,211,238,0.16), 0 0 0 1px rgba(255,255,255,0.05) inset",
                      }}
                      className={`group relative rounded-[22px] bg-gradient-to-br ${styles.card} backdrop-blur-xl border shadow-[0_18px_55px_rgba(0,0,0,0.35)] transition-all duration-300`}
                    >
                      <div
                        className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent ${styles.line} to-transparent rounded-t-[22px]`}
                      />
                      <div className="relative z-10 p-6">
                        <h3 className="text-lg md:text-xl font-semibold text-white group-hover:text-cyan-200 transition-colors">
                          {it.title}
                        </h3>
                        <p className="mt-2 text-xs md:text-sm text-cyan-200/80 font-semibold">{it.date}</p>
                        <div className="mt-4">{it.description}</div>
                      </div>
                      <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-cyan-500/10 blur-3xl" />
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default CV;
