"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function DramaWorld() {
  const dramas = [
    { id: 1, title: "Humsafar", year: 2011, poster: "/hm.jpg" },
    { id: 2, title: "Parizaad", year: 2021, poster: "/pr.jpg" },
    { id: 3, title: "Yakeen Ka Safar", year: 2017, poster: "/ya.jpg" },
    { id: 4, title: "Mere Paas Tum Ho", year: 2019, poster: "/me.jpg" },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-950 via-purple-900 to-black text-white font-sans overflow-hidden relative">
      {/* Background video */}
      <video
        autoPlay
        loop
        muted
        className="absolute inset-0 w-full h-full object-cover opacity-40"
      >
        <source src="/drama-bg.mp4" type="video/mp4" />
      </video>

      {/* Header */}
      <header className="text-center pt-16 relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-6xl font-bold tracking-wide"
        >
          Drama<span className="text-pink-400">World</span>
        </motion.h1>
        <p className="text-gray-300 mt-3 text-lg italic">
          Stories that touch your soul 💫
        </p>
      </header>

      {/* Drama Section */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 px-10 py-20 relative z-10">
        {dramas.map((drama) => (
          <motion.div
            key={drama.id}
            whileHover={{ scale: 1.05 }}
            className="bg-white/10 backdrop-blur-xl rounded-2xl overflow-hidden shadow-lg border border-white/20"
          >
            <Image
              src={drama.poster}
              alt={drama.title}
              width={400}
              height={400}
              className="w-full h-64 object-cover"
            />
            <div className="p-5 text-center">
              <h2 className="text-xl font-semibold">{drama.title}</h2>
              <p className="text-gray-400">{drama.year}</p>
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="mt-4 px-5 py-2 bg-pink-500 hover:bg-pink-600 rounded-lg font-medium"
              >
                Watch Now
              </motion.button>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Footer */}
      <footer className="text-center pb-10 text-gray-400 text-sm relative z-10">
        © 2025 DramaWorld — Created with ❤️ by Samra
      </footer>
    </main>
  );
}
