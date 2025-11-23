import React from "react";
import { motion } from "framer-motion";
import { aboutInfo, assets } from "../assets/assets";
const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      id="about"
      className="py-20 bg-dark-200 "
    >
      <div className="container mx-0 px-6">
        {/* Heading */}
        <h2 className="text-3xl text-center font-bold mb-4">
          About <span className="text-purple">Me</span>
        </h2>
        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
          Get to know more about my background and passion
        </p>

        {/* image + my journey */}
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* image */}
          <div className="md:w-1/2 rounded-2xl overflow-hidden">
            <motion.video
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              viewport={{ once: false, amount: 0.2 }}
              className="w-full  h-[750px] mx-auto object-cover"
              src={assets.about}
              alt=""
              autoPlay
              loop
              muted
              playsInline
            />
          </div>
          {/* text content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            viewport={{ once: false, amount: 0.2 }}
            className="md:w-1/2"
          >
            <div className="rounded-2xl p-8">
              <h3 className="text-2xl font-semibold mb-6">My Journey</h3>
              <p className="text-gray-300 mb-6">
                Hi! I’m Sumit Kumar, a passionate Full Stack Developer dedicated
                to building fast, responsive, and visually appealing web
                applications. I love turning ideas into reality using modern
                technologies like React, Node.js, Express, and MongoDB. I focus
                on writing clean and efficient code while ensuring the user
                experience is smooth and enjoyable. Designing intuitive
                interfaces and developing powerful backend systems are both
                areas where I feel confident and creative.
              </p>
              <p className="text-gray-300 mb-6">
                I am always learning new tools and techniques to stay updated in
                the rapidly evolving tech world. Apart from coding, I enjoy
                experimenting with new concepts, improving my skills, and
                working on projects that create real value for users. My goal is
                to grow as a software engineer, contribute to innovative
                solutions, and build products that make everyday life easier for
                people.
              </p>
            </div>
            {/* cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {aboutInfo.map((data, index) => (
                <div
                  key={index}
                  className="bg-dark-300 rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-2 cursor-pointer"
                >
                  <div className="text-purple text-4xl">
                    <data.icon />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{data.title}</h3>
                  <p className="text-gray-400">{data.description}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default About;
