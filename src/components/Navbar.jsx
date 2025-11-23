import React, { useState } from "react";
import { FaBars } from "react-icons/fa";
import { FaXmark } from "react-icons/fa6";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  return (
    <nav className="fixed w-full z-50 bg-dark-100/90 backdrop-blur-sm py-4 px-8 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <div>
          <a href="#" className="text-3xl font-bold text-white">
            Sumit
            <span className="text-purple"> Kumar</span>
            <div className="w-4 h-4 bg-purple rounded-full"></div>
          </a>
        </div>
        <div className="hidden md:flex space-x-10">
          <a
            href="#home"
            className="relative text-white/80 transition duration-300 hover:text-purple group"
          >
            <span>HOME</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a
            href="#about"
            className="relative text-white/80 transition duration-300 hover:text-purple group"
          >
            <span>ABOUT</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a
            href="#skills"
            className="relative text-white/80 transition duration-300 hover:text-purple group"
          >
            <span>SKILLS</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a
            href="#projects"
            className="relative text-white/80 transition duration-300 hover:text-purple group"
          >
            <span>PROJECTS</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a
            href="#experience"
            className="relative text-white/80 transition duration-300 hover:text-purple group"
          >
            <span>ACADEMICS</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a
            href="#contact"
            className="relative text-white/80 transition duration-300 hover:text-purple group"
          >
            <span>CONTACT</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full"></span>
          </a>
        </div>
        {/* mobile buttons */}
        <div className="md:hidden">
          {showMenu ? (
            <FaXmark
              onClick={() => setShowMenu(!showMenu)}
              className="text-2xl cursor-pointer"
            />
          ) : (
            <FaBars
              onClick={() => setShowMenu(!showMenu)}
              className="text-2xl cursor-pointer"
            />
          )}
        </div>
      </div>

      {/* mobile menus */}
      {/* showMenu && (
          <div className="md:hidden mt-4 bg-dark-300 h-screen rounded-lg p-4 flex flex-col space-y-4 text-center justify-center">
            <a
            href="#home"
            className="relative text-white/80 transition duration-300 hover:text-purple group"
          >
            <span>HOME</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a
            href="#about"
            className="relative text-white/80 transition duration-300 hover:text-purple group"
          >
            <span>ABOUT</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a
            href="#skills"
            className="relative text-white/80 transition duration-300 hover:text-purple group"
          >
            <span>SKILLS</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a
            href="#projects"
            className="relative text-white/80 transition duration-300 hover:text-purple group"
          >
            <span>PROJECTS</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a
            href="#experience"
            className="relative text-white/80 transition duration-300 hover:text-purple group"
          >
            <span>ACADEMICS</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a
            href="#contact"
            className="relative text-white/80 transition duration-300 hover:text-purple group"
          >
            <span>CONTACT</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full"></span>
          </a>
          </div>
        ) */}
      {/* {showMenu && (
        <div className="md:hidden mt-4 bg-dark-300 py-6 rounded-lg flex flex-col space-y-6 text-center">
          <a
            href="#home"
            onClick={() => setShowMenu(false)}
            className="text-white/80 hover:text-purple"
          >
            HOME
          </a>
          <a
            href="#about"
            onClick={() => setShowMenu(false)}
            className="text-white/80 hover:text-purple"
          >
            ABOUT
          </a>
          <a
            href="#skills"
            onClick={() => setShowMenu(false)}
            className="text-white/80 hover:text-purple"
          >
            SKILLS
          </a>
          <a
            href="#projects"
            onClick={() => setShowMenu(false)}
            className="text-white/80 hover:text-purple"
          >
            PROJECTS
          </a>
          <a
            href="#experience"
            onClick={() => setShowMenu(false)}
            className="text-white/80 hover:text-purple"
          >
            ACADEMICS
          </a>
          <a
            href="#contact"
            onClick={() => setShowMenu(false)}
            className="text-white/80 hover:text-purple"
          >
            CONTACT
          </a>
        </div>
      )} */}

      {/* {showMenu && (
        <div className="md:hidden absolute right-0 top-full w-2/3 bg-dark-300 py-6 rounded-bl-xl flex flex-col space-y-6 text-center shadow-lg">
          <a
            href="#home"
            onClick={() => setShowMenu(false)}
            className="text-white/80 hover:text-purple"
          >
            HOME
          </a>
          <a
            href="#about"
            onClick={() => setShowMenu(false)}
            className="text-white/80 hover:text-purple"
          >
            ABOUT
          </a>
          <a
            href="#skills"
            onClick={() => setShowMenu(false)}
            className="text-white/80 hover:text-purple"
          >
            SKILLS
          </a>
          <a
            href="#projects"
            onClick={() => setShowMenu(false)}
            className="text-white/80 hover:text-purple"
          >
            PROJECTS
          </a>
          <a
            href="#experience"
            onClick={() => setShowMenu(false)}
            className="text-white/80 hover:text-purple"
          >
            ACADEMICS
          </a>
          <a
            href="#contact"
            onClick={() => setShowMenu(false)}
            className="text-white/80 hover:text-purple"
          >
            CONTACT
          </a>
        </div>
      )} */}

      {/* {showMenu && (
        <div className="md:hidden absolute right-0 top-full w-2/3 bg-dark-300/40 backdrop-blur-sm py-6 rounded-bl-xl flex flex-col space-y-6 text-center shadow-lg">
          <a
            href="#home"
            onClick={() => setShowMenu(false)}
            className="text-white/90 hover:text-purple"
          >
            HOME
          </a>
          <a
            href="#about"
            onClick={() => setShowMenu(false)}
            className="text-white/90 hover:text-purple"
          >
            ABOUT
          </a>
          <a
            href="#skills"
            onClick={() => setShowMenu(false)}
            className="text-white/90 hover:text-purple"
          >
            SKILLS
          </a>
          <a
            href="#projects"
            onClick={() => setShowMenu(false)}
            className="text-white/90 hover:text-purple"
          >
            PROJECTS
          </a>
          <a
            href="#experience"
            onClick={() => setShowMenu(false)}
            className="text-white/90 hover:text-purple"
          >
            ACADEMICS
          </a>
          <a
            href="#contact"
            onClick={() => setShowMenu(false)}
            className="text-white/90 hover:text-purple"
          >
            CONTACT
          </a>
        </div>
      )} */}

      {showMenu && (
        <div className="md:hidden absolute right-0 top-full w-2/3 bg-dark-300/70 backdrop-blur-xl py-6 rounded-bl-xl flex flex-col space-y-6 text-center shadow-lg">
          <a
            href="#home"
            onClick={() => setShowMenu(false)}
            className="text-white hover:text-purple"
          >
            HOME
          </a>
          <a
            href="#about"
            onClick={() => setShowMenu(false)}
            className="text-white hover:text-purple"
          >
            ABOUT
          </a>
          <a
            href="#skills"
            onClick={() => setShowMenu(false)}
            className="text-white hover:text-purple"
          >
            SKILLS
          </a>
          <a
            href="#projects"
            onClick={() => setShowMenu(false)}
            className="text-white hover:text-purple"
          >
            PROJECTS
          </a>
          <a
            href="#experience"
            onClick={() => setShowMenu(false)}
            className="text-white hover:text-purple"
          >
            ACADEMICS
          </a>
          <a
            href="#contact"
            onClick={() => setShowMenu(false)}
            className="text-white hover:text-purple"
          >
            CONTACT
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
