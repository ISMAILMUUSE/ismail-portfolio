import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

type Profile = {
  id: number;
  name: string;
  title: string;
  description: string;
};

const Home: React.FC = () => {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/profiles");
        if (!res.ok) throw new Error("Failed to load profile");
        const data: Profile[] = await res.json();
        setProfile(data[0] ?? null);
      } catch (error) {
        console.error(error);
        setProfile(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-6 md:px-12 py-16 bg-gradient-to-br from-gray-50 via-white to-blue-50">
      {/* Left side - intro text */}
      <div className="md:w-1/2 space-y-4 text-center md:text-left">
        <p className="uppercase tracking-[0.3em] text-xs text-blue-500 font-semibold">
          Portfolio
        </p>
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
          Hi, I&apos;m{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500">
            {profile?.name ?? "Ismail Abdinur"}
          </span>
        </h2>
        <p className="text-lg text-gray-600">
          {loading
            ? "Loading your profile from the backend..."
            : profile
            ? profile.title
            : "Front-End Developer crafting clean UI and smooth user experiences."}
        </p>
        <p className="text-sm text-gray-500 max-w-xl mx-auto md:mx-0">
          {profile?.description ??
            "I love building modern web applications that are fast, beautiful, and easy to use – combining solid engineering with eye-catching design."}
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start pt-4">
          <a
            href="/projects"
            className="inline-flex items-center justify-center bg-blue-600 text-white px-6 py-3 rounded-full shadow-lg hover:bg-blue-700 hover:shadow-xl transition"
          >
            View Projects
          </a>
          <a
            href="/contact"
            className="inline-flex items-center justify-center border border-blue-500 text-blue-600 px-6 py-3 rounded-full hover:bg-blue-50 transition"
          >
            Contact Me
          </a>
        </div>
      </div>

      {/* Right side - photo with attractive frame */}
      <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute -inset-4 bg-gradient-to-tr from-blue-500 via-purple-500 to-pink-500 rounded-3xl blur-2xl opacity-40"></div>
          <div className="relative bg-gray-900 rounded-3xl p-1 shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-tr from-gray-900 via-slate-900 to-blue-900 rounded-3xl p-3">
              <img
                src="/home.jpeg"
                alt="Ismail professional"
                className="rounded-2xl object-cover w-72 h-96 md:w-80 md:h-[420px]"
              />
              <div className="mt-3 text-center text-sm text-gray-200">
                <p className="font-semibold">
                  {profile?.name ?? "Ismail Abdinur"}
                </p>
                <p className="text-xs text-blue-300">
                  {profile?.title ?? "Front-End Software Developer"}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Home;
