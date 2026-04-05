import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import AchievementCard from "../components/achievements/AchievementCard";
import SkillBar from "../components/achievements/SkillBar";
import StatsCard from "../components/achievements/StatsCard";
import TimelineItem from "../components/achievements/TimelineItem";
import { fadeUp, stagger } from "../components/achievements/Motion";
import {
  achievements,
  funStats,
  skills,
  socials,
  stats,
  timeline,
  type AchievementKind,
} from "../data/achievementsData";

type TabKey = "all" | AchievementKind;

const AchievementsPage: React.FC = () => {
  const [tab, setTab] = useState<TabKey>("all");

  const filtered = useMemo(() => {
    if (tab === "all") return achievements;
    return achievements.filter((a) => a.kind === tab);
  }, [tab]);

  const skillColumns = useMemo(() => {
    const mid = Math.ceil(skills.length / 2);
    return { left: skills.slice(0, mid), right: skills.slice(mid) };
  }, []);

  return (
    <section className="relative min-h-screen overflow-x-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-35 bg-[radial-gradient(closest-side,rgba(236,72,153,0.22),transparent_60%),radial-gradient(closest-side,rgba(59,130,246,0.18),transparent_55%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:34px_34px] opacity-[0.08]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-16 md:py-24">
        {/* 1) HERO */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          variants={stagger}
          className="relative overflow-hidden rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
        >
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-[url('/profile.jpeg')] bg-cover bg-center opacity-[0.12]" />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/70 via-purple-950/55 to-slate-950/70" />
          </div>

          <div className="relative p-8 md:p-12">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white/80 text-xs">
              <Sparkles className="w-4 h-4" />
              Portfolio Achievements
            </motion.div>

            <motion.h1 variants={fadeUp} className="mt-5 text-3xl md:text-5xl font-extrabold tracking-tight">
              Achievements & Milestones
            </motion.h1>

            <motion.p variants={fadeUp} className="mt-4 max-w-2xl text-white/75 leading-relaxed">
              A curated snapshot of impact: measurable results, certifications, awards, and the skills that power
              modern, high-performance frontends.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-3">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel={s.href.startsWith("http") ? "noreferrer" : undefined}
                    whileHover={{ y: -3, scale: 1.05 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 hover:bg-white/15 transition-all"
                    aria-label={s.label}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-sm text-white/80">{s.label}</span>
                  </motion.a>
                );
              })}
            </motion.div>
          </div>
        </motion.div>

        {/* 2) STATS */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="mt-12 md:mt-16"
        >
          <motion.div variants={fadeUp} className="flex items-end justify-between gap-6 flex-wrap">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold">Stats that tell the story</h2>
              <p className="mt-2 text-white/70 text-sm md:text-base">
                Highlights of growth, delivery, and consistency.
              </p>
            </div>
          </motion.div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {stats.map((s) => (
              <StatsCard key={s.label} stat={s} variants={fadeUp} />
            ))}
          </div>
        </motion.div>

        {/* 3) AWARDS & CERTIFICATIONS */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={stagger}
          className="mt-14 md:mt-20"
        >
          <motion.div variants={fadeUp} className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold">Awards & Certifications</h2>
              <p className="mt-2 text-white/70 text-sm md:text-base">
                Filter to explore recognition and verified credentials.
              </p>
            </div>

            <div className="inline-flex rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 p-1">
              {(
                [
                  { key: "all", label: "All" },
                  { key: "award", label: "Awards" },
                  { key: "certification", label: "Certifications" },
                ] as const
              ).map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setTab(t.key)}
                  className={[
                    "px-4 py-2 text-sm rounded-2xl transition-all",
                    tab === t.key
                      ? "bg-white/15 text-white shadow-[0_10px_30px_rgba(0,0,0,0.25)]"
                      : "text-white/70 hover:text-white hover:bg-white/10",
                  ].join(" ")}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </motion.div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
            {filtered.map((a) => (
              <AchievementCard key={a.id} achievement={a} variants={fadeUp} />
            ))}
          </div>
        </motion.div>

        {/* 4) SKILLS */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={stagger}
          className="mt-14 md:mt-20"
        >
          <motion.div variants={fadeUp}>
            <h2 className="text-2xl md:text-3xl font-bold">Skills & Growth</h2>
            <p className="mt-2 text-white/70 text-sm md:text-base">
              A balanced stack across frontend, backend, cloud, and testing.
            </p>
          </motion.div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-5">
              {skillColumns.left.map((sk) => (
                <SkillBar key={sk.name} skill={sk} />
              ))}
            </div>
            <div className="space-y-5">
              {skillColumns.right.map((sk) => (
                <SkillBar key={sk.name} skill={sk} />
              ))}
            </div>
          </div>
        </motion.div>

        {/* 5) CAREER TIMELINE */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="mt-14 md:mt-20"
        >
          <motion.div variants={fadeUp}>
            <h2 className="text-2xl md:text-3xl font-bold">Career Timeline</h2>
            <p className="mt-2 text-white/70 text-sm md:text-base">
              Roles, impact, and milestones — presented as a clean visual timeline.
            </p>
          </motion.div>

          <div className="mt-8 relative max-w-5xl mx-auto">
            {/* center line (desktop) */}
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-white/25 to-transparent hidden md:block" />
            {/* left line (mobile) */}
            <div className="absolute left-3 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-white/25 to-transparent md:hidden" />

            <div className="space-y-12">
              {timeline.map((t, idx) => (
                <TimelineItem key={`${t.year}-${t.role}`} item={t} index={idx} />
              ))}
            </div>
          </div>
        </motion.div>

        {/* 6) FUN STATS */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={stagger}
          className="mt-14 md:mt-20"
        >
          <motion.div variants={fadeUp}>
            <h2 className="text-2xl md:text-3xl font-bold">Fun Stats</h2>
            <p className="mt-2 text-white/70 text-sm md:text-base">
              A few playful numbers behind the scenes.
            </p>
          </motion.div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {funStats.map((fs) => {
              const Icon = fs.icon;
              return (
                <motion.div
                  key={fs.label}
                  variants={fadeUp}
                  whileHover={{ y: -6, scale: 1.03 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  className="rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 p-6 hover:bg-white/15 transition-all shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${fs.gradient} flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-2xl font-extrabold">{fs.value}</div>
                      <div className="text-sm text-white/70">{fs.label}</div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* 7) CTA */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={stagger}
          className="mt-14 md:mt-20"
        >
          <motion.div
            variants={fadeUp}
            className="rounded-2xl bg-gradient-to-r from-purple-600/35 via-pink-600/25 to-blue-600/35 border border-white/15 backdrop-blur-lg p-8 md:p-10 shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
          >
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              Let&apos;s Build Something Amazing Together
            </h2>
            <p className="mt-3 text-white/75 max-w-2xl">
              If you want clean UI, smooth motion, and production-ready code, I&apos;d love to collaborate.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <motion.a
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white text-slate-900 font-semibold hover:bg-white/90 transition-all"
              >
                Get In Touch
                <ArrowRight className="w-5 h-5" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 text-white font-semibold hover:bg-white/15 transition-all"
              >
                View Portfolio
              </motion.a>
            </div>
          </motion.div>
        </motion.div>

        {/* 8) FOOTER */}
        <div className="mt-14 md:mt-20 border-t border-white/15 pt-8 text-center text-sm text-white/60">
          © {new Date().getFullYear()} — Achievements Page. Built with React, TypeScript, Tailwind, and Motion.
        </div>
      </div>
    </section>
  );
};

export default AchievementsPage;
