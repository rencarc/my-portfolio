// src/components/Contact.jsx

import { motion } from "framer-motion";
import React from 'react';
export default function Contact() {
  return (
    <section className="bg-[#fefeee] py-20 px-6 border-t-4 border-black" id="contact">
      <motion.div
        className="max-w-3xl mx-auto text-center relative border-4 border-black bg-white shadow-[6px_6px_0_#000] rounded-xl p-10"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        {/* ✷ 星星贴纸 */}
        <img
          src="/assets/pink-star.png"
          alt="decor"
          className="absolute -top-6 -left-6 w-10 rotate-12"
        />

        <h2 className="text-3xl font-bold mb-4">Contact with me</h2>
        <p className="text-gray-700 text-lg mb-6">
           If you have any questions or want to get in touch, I’d love to hear from you.
        </p>
        <a
          href="mailto:xzhen6684@gmail.com"
          className="inline-block px-8 py-3 text-lg font-bold bg-blue-200 border-4 border-black rounded-full shadow-[4px_4px_0_#000] hover:bg-blue-300 transition"
        >
          ✉️ Send me a message
        </a>
      </motion.div>
    </section>
  );
}
