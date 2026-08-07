// src/sections/Projects.jsx
import React from 'react';
import ProjectsSlider from '../components/ProjectCard';

const Projects = () => {
  return (
    <section className="mt-16 mb-20 md:my-32 scroll-mt-24 px-4 md:px-10 lg:px-20 max-w-7xl mx-auto" id="projects">
      {/* Header
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
          Featured <span className="text-sky-600">Projects</span>
        </h1>
      </div> */}

      {/* Modern Interactive Projects Slider */}
      <ProjectsSlider />
    </section>
  );
};

export default Projects;