import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ExternalLink,
  Image as ImageIcon,
  Link as LinkIcon,
  Plus,
  Rocket,
  Trash2,
  Wand2,
} from "lucide-react";

type Project = {
  id: string;
  title: string;
  description: string;
  projectLink?: string;
  imageUrl?: string;
  createdAt: number;
};

const STORAGE_KEY = "portfolio_projects_v1";

function safeParseProjects(raw: string | null): Project[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as Project[];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((p) => p && typeof p.id === "string" && typeof p.title === "string" && typeof p.description === "string")
      .map((p) => ({
        ...p,
        createdAt: typeof p.createdAt === "number" ? p.createdAt : Date.now(),
      }));
  } catch {
    return [];
  }
}

function isValidUrl(url: string): boolean {
  try {
    // allow absolute URLs only to avoid weird relative cases
    const u = new URL(url);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}

const Projects: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [projectLink, setProjectLink] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  useEffect(() => {
    setProjects(safeParseProjects(localStorage.getItem(STORAGE_KEY)));
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  }, [projects]);

  const canSubmit = useMemo(() => title.trim().length >= 2 && description.trim().length >= 10, [title, description]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;

    const next: Project = {
      id: crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      title: title.trim(),
      description: description.trim(),
      projectLink: projectLink.trim() ? projectLink.trim() : undefined,
      imageUrl: imageUrl.trim() ? imageUrl.trim() : undefined,
      createdAt: Date.now(),
    };

    setProjects((prev) => [next, ...prev]);
    setTitle("");
    setDescription("");
    setProjectLink("");
    setImageUrl("");
  };

  const removeProject = (id: string) => setProjects((prev) => prev.filter((p) => p.id !== id));

  return (
    <section className="relative min-h-screen overflow-x-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white">
      {/* ambient glow + subtle grid */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute -top-40 -left-40 w-[32rem] h-[32rem] rounded-full bg-fuchsia-500/15 blur-3xl"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-40 -right-40 w-[32rem] h-[32rem] rounded-full bg-blue-500/15 blur-3xl"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:34px_34px] opacity-[0.08]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-14 md:py-20">
        {/* header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-4 text-center"
        >
          <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 flex items-center justify-center shadow-[0_18px_55px_rgba(0,0,0,0.35)]">
            <Rocket className="w-6 h-6 text-fuchsia-300" />
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-sky-300 bg-clip-text text-transparent">
              My Portfolio Projects
            </span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="mt-4 text-center text-white/70 max-w-2xl mx-auto"
        >
          Add your work, link it, and show it off with a clean glass UI.
        </motion.p>

        {/* add project card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12 }}
          className="mt-10 md:mt-14 max-w-2xl mx-auto"
        >
          <div className="rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 shadow-[0_30px_90px_rgba(0,0,0,0.5)] overflow-hidden">
            <div className="px-7 py-6 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 flex items-center justify-center shadow-[0_12px_35px_rgba(0,0,0,0.35)]">
                  <Wand2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-xl md:text-2xl font-bold text-white">Add New Project</h2>
                  <p className="text-sm text-white/65">Keep it short, clear, and impact-focused.</p>
                </div>
              </div>
            </div>

            <form onSubmit={onSubmit} className="p-7 space-y-4">
              <label className="block">
                <span className="text-xs text-white/70">Project Title</span>
                <div className="mt-2 relative">
                  <Plus className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/45" />
                  <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full rounded-2xl bg-white/10 border border-white/15 px-10 py-3 text-white placeholder:text-white/40 outline-none focus:border-fuchsia-300/50 focus:ring-2 focus:ring-fuchsia-400/20 transition-all"
                    placeholder="e.g. E-commerce Dashboard"
                  />
                </div>
              </label>

              <label className="block">
                <span className="text-xs text-white/70">Project Description</span>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  className="mt-2 w-full rounded-2xl bg-white/10 border border-white/15 px-4 py-3 text-white placeholder:text-white/40 outline-none focus:border-sky-300/50 focus:ring-2 focus:ring-sky-400/20 transition-all resize-none"
                  placeholder="What did you build? What impact did it have? What tech did you use?"
                />
              </label>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-xs text-white/70">Project Link (optional)</span>
                  <div className="mt-2 relative">
                    <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/45" />
                    <input
                      value={projectLink}
                      onChange={(e) => setProjectLink(e.target.value)}
                      className="w-full rounded-2xl bg-white/10 border border-white/15 px-10 py-3 text-white placeholder:text-white/40 outline-none focus:border-cyan-300/50 focus:ring-2 focus:ring-cyan-400/20 transition-all"
                      placeholder="https://..."
                    />
                  </div>
                  {projectLink.trim() && !isValidUrl(projectLink.trim()) ? (
                    <p className="mt-2 text-xs text-rose-200/90">Enter a valid `https://` link.</p>
                  ) : null}
                </label>

                <label className="block">
                  <span className="text-xs text-white/70">Image URL (optional)</span>
                  <div className="mt-2 relative">
                    <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/45" />
                    <input
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      className="w-full rounded-2xl bg-white/10 border border-white/15 px-10 py-3 text-white placeholder:text-white/40 outline-none focus:border-purple-300/50 focus:ring-2 focus:ring-purple-400/20 transition-all"
                      placeholder="https://..."
                    />
                  </div>
                  {imageUrl.trim() && !isValidUrl(imageUrl.trim()) ? (
                    <p className="mt-2 text-xs text-rose-200/90">Enter a valid `https://` image URL.</p>
                  ) : null}
                </label>
              </div>

              <motion.button
                type="submit"
                disabled={!canSubmit}
                whileHover={canSubmit ? { y: -2, scale: 1.01 } : undefined}
                whileTap={canSubmit ? { scale: 0.99 } : undefined}
                className={[
                  "w-full rounded-2xl py-3.5 font-semibold shadow-[0_20px_60px_rgba(0,0,0,0.35)] transition-all",
                  "bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500",
                  canSubmit
                    ? "hover:brightness-110"
                    : "opacity-50 cursor-not-allowed",
                ].join(" ")}
              >
                Upload Project
              </motion.button>
            </form>
          </div>
        </motion.div>

        {/* projects grid */}
        <div className="mt-12 md:mt-16">
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold">Projects</h2>
              <p className="mt-2 text-white/70 text-sm">
                {projects.length ? "Your latest work appears here." : "Add a project above to see it here."}
              </p>
            </div>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.06 } },
            }}
            className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {projects.map((p) => (
              <motion.article
                key={p.id}
                variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 240, damping: 18 }}
                className="group rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 hover:bg-white/15 transition-all shadow-[0_20px_60px_rgba(0,0,0,0.35)] overflow-hidden"
              >
                {p.imageUrl && isValidUrl(p.imageUrl) ? (
                  <div className="h-40 w-full overflow-hidden">
                    <img
                      src={p.imageUrl}
                      alt={p.title}
                      className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <div className="h-40 w-full bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center">
                    <Rocket className="w-10 h-10 text-white/35" />
                  </div>
                )}

                <div className="p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold text-white leading-snug">{p.title}</h3>
                    <button
                      type="button"
                      onClick={() => removeProject(p.id)}
                      className="p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
                      aria-label={`Delete ${p.title}`}
                    >
                      <Trash2 className="w-4 h-4 text-white/70" />
                    </button>
                  </div>
                  <p className="mt-2 text-sm text-white/75 leading-relaxed line-clamp-4">{p.description}</p>

                  <div className="mt-5 flex items-center gap-3">
                    {p.projectLink && isValidUrl(p.projectLink) ? (
                      <a
                        href={p.projectLink}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/10 border border-white/20 hover:bg-white/15 transition-all text-sm"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live / Repo
                      </a>
                    ) : (
                      <span className="text-xs text-white/50">No link provided</span>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
