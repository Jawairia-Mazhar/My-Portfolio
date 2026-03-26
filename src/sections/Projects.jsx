import React from 'react'
import ProjectCard from '../components/ProjectCard'
import Project1 from '../assets/P1CoffeeWeb.png';
import Project2 from '../assets/P2Travel.png';
import Project3 from '../assets/P3Food.png'; 
import Project4 from '../assets/P4QuickMart.png';

const Projects = () => {
  return (
    <section className="mt-8 mb-10 scroll-mt-16 md:scroll-mt-24 md:mb-30 " id="projects">
      <h1 className="text-2xl md:text-4xl font-semibold text-center mb-4 md:mb-8">My Work</h1>
      <div className='flex flex-col gap-y-6 md:flex-row md:flex-wrap md:justify-content md:gap-y-8'>
          
          <ProjectCard 
          title = "QuickMart E-Commerce" 
          image={Project4} className="md:w-110 md:h-75 object-cover"
          description="A feature-rich e-commerce platform for a fictional grocery store, offering a seamless shopping experience with real-time quantity controls. Designed to provide an intuitive and responsive user interface for online grocery shopping."
          role="Frontend Developer."
          tech="React, Tailwind CSS"
          outcome="Implemented dynamic state management for cart functionality, created reusable components, and optimized user interactions for a smooth shopping experience."
          linkToWeb="https://quickmartwebsite.netlify.app/"
          />
           <ProjectCard
             title = "Coffee Shop Website" 
             image={Project1} alt="Coffee Shop Website"
             description="A modern, responsive landing page designed to showcase a café's menu and ambiance through an interactive user experience. It features smooth scrolling, a dynamic search overlay, and a mobile-optimized menu."
             role="UI/UX Design & Frontend Development."
             tech="HTML5, CSS3 (Custom Variables), JavaScript (ES6+)"
             outcome="Successfully delivered a high-performance site with optimized CTA (Call-to-Action) buttons and seamless mobile navigation."
             linkToWeb="https://jawairia-mazhar.github.io/Responsive-Coffee-Shop-Website"
          />

            {/* </div> */}
            <ProjectCard 
            title = "Travel Landing Page" 
            image={Project2} className="md:w-110 md:h-75 object-cover"
            description="A dynamic, responsive travel landing page designed to inspire adventure through immersive visuals and interactive search tools. Built to provide a premium user experience across all devices."
            role="Layout design, component structuring"
            tech="HTML, CSS (Flexbox/Grid), JavaScript (ScrollReveal)"
            outcome="Mastered advance CSS positioning and practiced grid systems and dynamic content rendering."
            linkToWeb="https://endearing-pony-af6261.netlify.app/"
            />

            <ProjectCard 
            title = "Foodie Zone Web" 
            image={Project3} className="md:w-110 md:h-75 object-cover"
            description="A dynamic food exploration interface featuring real-time category filtering and a responsive search system. Designed to provide a seamless menu browsing experience."
            role="Frontend Developer."
            tech="React, Tailwind CSS"
            outcome="Built reusable components, implemented efficient array filtering logic and dynamic UI updates based on user input."
            />
            
      </div>
    </section>

);
}

export default Projects