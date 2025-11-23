import React, { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "emailjs-com";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhone,
} from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";


const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   const serviceId = "service_12b66jl";
  //   const templateId = "template_lyq842k";
  //   const publicKey = "lT9viA6VKmKb4Z8-r";

  //   const data = {
  //     service_id: serviceId,
  //     template_id: templateId,
  //     user_id: publicKey,
  //     template_params: {
  //       from_name: name,
  //       from_email: email,
  //       to_name: "Sumit Kumar",
  //       message: message,
  //     },
  //   };
  //   try {
  //     const res = await axios.post(
  //       "https://api.emailjs.com/api/v1.0/email/send",
  //       data
  //     );
  //     console.log("SUCCESS:", res.data);
  //     toast.success("Message sent successfully! 🚀");
  //     setName("");
  //     setEmail("");
  //     setMessage("");
  //   } catch (error) {
  //     console.error("FAILED:", error);
  //     toast.error("Failed to send message. Please try again ❌");
  //   }
  // };

  const handleSubmit = async (e) => {
  e.preventDefault();

  // Basic validation
  if (!name.trim()) {
    toast.error("Please enter your name!");
    return;
  }
  if (!email.trim()) {
    toast.error("Please enter your email!");
    return;
  }
  // Email validation using regex 
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    toast.error("Please enter a valid email address!");
    return;
  }
  if (!message.trim()) {
    toast.error("Please type a message!");
    return;
  }

  const serviceId = "service_12b66jl";
  const templateId = "template_lyq842k";
  const publicKey = "lT9viA6VKmKb4Z8-r";

  const data = {
    service_id: serviceId,
    template_id: templateId,
    user_id: publicKey,
    template_params: {
      from_name: name,
      from_email: email,
      to_name: "Sumit Kumar",
      message: message,
    },
  };

  try {
    toast.loading("Sending your message...", { id: "sendingToast" });

    const res = await axios.post(
      "https://api.emailjs.com/api/v1.0/email/send",
      data
    );

    toast.success("Message sent successfully! 🚀", { id: "sendingToast" });

    setName("");
    setEmail("");
    setMessage("");
  } catch (error) {
    console.error("FAILED:", error);
    toast.error("Failed to send message. Try again 😥", { id: "sendingToast" });
  }
};


  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: false, amount: 0.2 }}
      id="contact"
      className="py-20 bg-dark-200"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-4">
          Get In <span className="text-purple">Touch</span>
        </h2>
        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
          Let’s build something amazing together. Drop me a message anytime!
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="name" className="block text-gray-300 mb-2">
                  Name
                </label>
                <input
                  className="w-full bg-dark-300 border border-purple-400 rounded-lg px-4 py-3 outline-none"
                  type="text"
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-300 mb-2">
                  Email
                </label>
                <input
                  className="w-full bg-dark-300 border border-purple-400 rounded-lg px-4 py-3 outline-none"
                  type="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  className="w-full h-40 bg-dark-300 border border-purple-400 rounded-lg px-4 py-3 outline-none"
                  type="text"
                  name="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>
              <button
                type="submit"
                className="w-full px-6 py-3 bg-purple rounded-lg font-medium hover:bg-purple-700 transition duration-300 cursor-pointer"
              >
                Send
              </button>
            </form>
          </div>

          {/* contact information */}
          <div className="space-y-8">
            <div className="flex items-start">
              <div className="text-purple text-2xl mr-4">
                <FaMapMarkerAlt />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Location</h3>
                <p className="text-gray-400">Khairthal Alwar, Rajasthan</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="text-purple text-2xl mr-4">
                <FaEnvelope />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Email</h3>
                <p className="text-gray-400">skdudy546@gmail.com</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="text-purple text-2xl mr-4">
                <FaPhone />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Phone</h3>
                <p className="text-gray-400">+91 9929******</p>
              </div>
            </div>
            <div className="pt-6">
              <h3 className="text-lg font-semibold mb-4">Follow Me</h3>
              <div className="flex space-x-4">
                <a
                  href="https://github.com/SumitKumar-2004"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-white hover:bg-purple hover:text-white transition duration-300 text-2xl"
                >
                  <FaGithub />
                </a>

                <a
                  href="https://www.linkedin.com/in/sumit-kumar-598643274"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-blue-500 hover:bg-purple hover:text-white transition duration-300 text-2xl"
                >
                  <FaLinkedin />
                </a>

                <a
                  href="https://leetcode.com/u/codewithsumit2004/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-yellow-500 hover:bg-purple hover:text-white transition duration-300 text-2xl"
                >
                  <SiLeetcode />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
       <Toaster position="top-right" reverseOrder={false} />
    </motion.div>
  );
};

export default Contact;
