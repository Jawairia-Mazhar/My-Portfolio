import { HashLink } from 'react-router-hash-link';
import React from 'react';
import logo from '../assets/JMIcon.png';

export default function Navbar() {
  return (
    <nav
      className="
        flex justify-between md:justify-between sticky top-0 z-50 items-center
        w-full
        p-1 md:p-4
        bg-white
        shadow-md
      "
    >
      <HashLink
        smooth to="#hero"
        className="
          mr-4
        "
      >
        <img
          src={logo} alt="logo"
          className="
            items-start
            w-12 h-12
          "
          /
        >
      </HashLink>

      <ul
        className="
          flex
          mr-5 md:mr-140
          gap-4 md:gap-12
        "
      >
        <HashLink
          smooth to="#hero"
          className="
            hover:font-bold hover:text-teal-300
            navlink
          "
        >Home</HashLink>
        <HashLink
          smooth to="#skills"
          className="
            hover:text-teal-300 hover:font-bold
            navlink
          "
        >Skills</HashLink>
        <HashLink
          smooth to="#projects"
          className="
            hover:font-bold hover:text-teal-300
            navlink
          "
        >Projects</HashLink>
        <HashLink
          smooth to="#contact"
          className="
            hover:font-bold hover:text-teal-300
            navlink
          "
        >Contact</HashLink>
      </ul>
    </nav>
  );
}
