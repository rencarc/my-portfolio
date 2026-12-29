// src/components/Portfolio.jsx

import { motion } from "framer-motion";
import React from "react";
const projects = [
  {
    title: "FlowPilot AI",
    description:
      "A governed AI workflow platform for structured request intake, policy-grounded RAG, human review, and auditable workflow handoffs.",
    tech: "Next.js, TypeScript, Supabase, PostgreSQL, pgvector, OpenAI API, Python, FastAPI",
    link: "https://flowpilot-ai-eta.vercel.app/",
    caseStudy: "/flowpilot-ai-case-study.html",
  },
  {
    title: "Swedish Vocabulary Platform",
    description: "An app that helps Swedish learners study by category and repetition.",
    tech: "React.js, Express.js, MongoDB",
    image: "/assets/swedish-vocab.png",
    link: "https://lucent-kelpie-cd3d04.netlify.app/",
  },
  {
    title: "Social Media Platform",
    description: "A minimalist social platform with login, post, and interaction.",
    tech: "Next.js, TypeScript, Clerk",
    image: "/assets/social-media.png",
    link: "https://fullstack-socially.vercel.app/",
  },
];

export default function Portfolio() {
  return (
    <section className="bg-[#fefeee] py-20 px-6 border-t-4 border-black" id="portfolio">
      <div className="max-w-5xl mx-auto text-center">
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-12"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Projects I’ve Built
        </motion.h2>

        <div className="space-y-10">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              className="bg-white border-4 border-black shadow-[6px_6px_0_#000] p-6 rounded-xl text-left"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
            >
              {project.image && (
                <a href={project.link} target="_blank" rel="noopener noreferrer">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full rounded border-2 border-black mb-4"
                  />
                </a>
              )}
              <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
              <p className="text-gray-800 mb-1">{project.description}</p>
              <p className="text-sm text-gray-500">Tech Stack: {project.tech}</p>
              <div className="flex flex-wrap gap-4">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-3 text-blue-600 underline font-medium"
                >
                  Visit Project →
                </a>
                {project.caseStudy && (
                  <a
                    href={project.caseStudy}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-3 text-blue-600 underline font-medium"
                  >
                    Read Case Study →
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}