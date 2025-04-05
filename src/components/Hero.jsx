// src/components/Hero.jsx

import { motion } from "framer-motion";
import React from 'react';
export default function Hero() {
  return (
    <section className="relative bg-[#fefeee] py-20 px-6 overflow-hidden">
      {/* 左上角粉色贴纸 */}
      <img
        src="/assets/pink-star.png"
        alt="pink sticker"
        className="absolute top-10 left-10 w-20"
      />

      {/* 主体内容 */}
      <div className="max-w-5xl mx-auto text-center z-10 relative">
        {/* 动画标题 */}
        <motion.h1
          className="text-4xl md:text-5xl font-bold leading-snug mb-6"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Hi, I’m <span className="text-yellow-400">Zhen Xu</span> — a{" "}
          <span className="bg-yellow-300 px-2">Full-stack Developer</span>
        </motion.h1>

        {/* 动画副标题 */}
        <motion.p
          className="text-lg text-gray-700 mb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          I love building creative and functional web experiences.
        </motion.p>

        {/* 三个按钮：简历 GitHub LinkedIn */}
        <motion.div
          className="flex flex-wrap justify-center gap-4"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
        >
          <a
            href="/CV_ZHEN XU.pdf"
            target="_blank"
            className="flex items-center gap-2 border-4 border-black rounded-full px-6 py-2 bg-blue-200 text-black shadow-[4px_4px_0px_#000]"
          >
            <img src="/assets/resume-icon.svg" alt="Resume" className="w-5 h-5" />
            Resume
          </a>

          <a
            href="https://github.com/rencarc"
            target="_blank"
            className="flex items-center gap-2 border-4 border-black rounded-full px-6 py-2 bg-blue-200 text-black shadow-[4px_4px_0px_#000]"
          >
            <img src="/assets/github-icon.svg" alt="GitHub" className="w-5 h-5" />
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/zhenxu00"
            target="_blank"
            className="flex items-center gap-2 border-4 border-black rounded-full px-6 py-2 bg-blue-200 text-black shadow-[4px_4px_0px_#000]"
          >
            <img src="/assets/linkedin-icon.svg" alt="LinkedIn" className="w-5 h-5" />
            LinkedIn
          </a>
        </motion.div>
      </div>

      {/* 右侧图：笑脸 iPad 图片 */}
      <motion.div
        className="absolute right-10 bottom-0 w-[300px] md:w-[400px]"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
      >
        <img src="/assets/hero-ipad.png" alt="iPad" />
      </motion.div>
    </section>
  );
}
