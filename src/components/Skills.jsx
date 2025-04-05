// src/components/Skills.jsx

import { motion } from "framer-motion";
import React from 'react';
const skills = [
  {
    icon: "/assets/laptop-icon.svg",
    title: "Frontend",
    description: "HTML, CSS, JS, React",
  },
  {
    icon: "/assets/backend-icon.svg",
    title: "Backend",
    description: "Node.js, Express, Django",
  },
  {
    icon: "/assets/database-icon.svg",
    title: "Database",
    description: "MongoDB, PostgreSQL, Prisma",
  },
  {
    icon: "/assets/devops-icon.svg",
    title: "DevOps",
    description: "Git, GitHub, Vercel, Netlify",
  },
];

export default function Skills() {
  return (
    <section className="bg-[#fefeee] py-20 px-6 border-t-4 border-black">
      <div className="max-w-5xl mx-auto text-center">
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-12"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Skills I Use
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              className="bg-white border-4 border-black rounded-xl p-8 text-center shadow-[6px_6px_0px_#000]"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <img
                src={skill.icon}
                alt={skill.title}
                className="w-10 h-10 mx-auto mb-4"
              />
              <h3 className="text-xl font-bold mb-2">{skill.title}</h3>
              <p className="text-gray-700">{skill.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
