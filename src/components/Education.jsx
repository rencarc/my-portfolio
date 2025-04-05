// src/components/Education.jsx

import { motion } from "framer-motion";
import React from 'react';
const educations = [
  {
    school: "Stockholm University",
    degree: "MSc in Information Security",
    period: "2023 – 2025",
    icon: "/assets/edu-cap.svg"
  },
  {
    school: "Cuben Utbildning",
    degree: "Swedish SFI D Program",
    period: "2024 – 2025",
    icon: "/assets/edu-book.svg"
  }
];

export default function Education() {
  return (
    <section className="bg-[#fefeee] py-20 px-6 border-t-4 border-black" id="education">
      <div className="max-w-5xl mx-auto text-center">
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          My Education
        </motion.h2>

        <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
          {educations.map((edu, index) => (
            <motion.div
              key={index}
              className="bg-white border-4 border-black rounded-xl shadow-[6px_6px_0_#000] p-6 w-72"
              initial={{ opacity: 0, x: index === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2 }}
            >
              <img
                src={edu.icon}
                alt="education icon"
                className="w-10 h-10 mx-auto mb-4"
              />
              <h3 className="font-bold text-xl mb-1">{edu.school}</h3>
              <p className="text-gray-800 text-sm">{edu.degree}</p>
              <p className="text-gray-500 text-sm">{edu.period}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
