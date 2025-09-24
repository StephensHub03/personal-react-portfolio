import React from "react";

const projects = [
  {
    title: "Udemy Course Platform",
    description:
      "A simple front-end clone of the Udemy homepage built with HTML and CSS. It features a navigation bar, course listings, category filters, and a clean, responsive layout.",
    image: "./images/udemy1.png",
    alt: "Udemy Logo",
    link: "https://stephenshub03.github.io/udemy_clone/",
    tags: ["HTML", "CSS", "Responsive"],
    category: "FRONTEND",
  },
  {
    title: "Greenden – Plant Shop Website",
    description:
      "A modern and responsive plant shop UI built with HTML and Tailwind CSS. Includes a hero section, product listings, and smooth animations for a clean user experience.",
    image: "./images/n2.jpeg",
    alt: "Plant Shop",
    link: "https://stephenshub03.github.io/greenden_tailwindcss/",
    tags: ["HTML", "Tailwind CSS", "UI"],
    category: "ECOMMERCE",
  },
  {
    title: "EduForm – Student Management System",
    description:
      "A responsive web app to manage student data using HTML, CSS, and JavaScript. It includes features like student registration, live search, filtering by course, and real-time statistics with smooth UI animations.",
    emoji: "📚",
    image: "./images/form.jpeg",
    alt: "Student Management System",
    link: "https://stephenshub03.github.io/Student_form/",
    tags: ["HTML", "CSS", "JavaScript"],
    category: "WEB APP",
  },
  {
    title: "Reestar - Restaurant Food Ordering Page",
    description:
      "Reestar – A clean and simple food ordering website with a dish gallery and contact form, built using HTML and CSS.",
    emoji: "🍔",
    image: "./images/4.png",
    alt: "Restaurant Website",
    link: "https://stephenshub03.github.io/stephen_restaurant.website/",
    tags: ["HTML", "CSS"],
    category: "FOOD",
  },
  {
    title: "Trip Makers",
    description:
      "A modern and responsive travel booking website built with HTML and CSS. It features dynamic destination cards, category filtering, and mobile-friendly layouts.",
    emoji: "🚀",
    image: "./images/travel.png",
    alt: "Travel Website",
    link: "https://stephenshub03.github.io/TripMakers.clone/",
    tags: ["HTML", "CSS"],
    category: "TRAVEL",
  },
  {
    title: "Nostra – Shopping Website",
    description:
      "A stylish fashion e-commerce layout built with HTML and CSS, featuring a hero banner and collection cards with background images. Clean design with a focus on user browsing experience.",
    emoji: "📈",
    image: "./images/dress.jpeg",
    alt: "Shopping Website",
    link: "https://stephenshub03.github.io/Nostra-website/",
    tags: ["HTML", "CSS"],
    category: "ECOMMERCE",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-gradient-to-b from-gray-900 to-black text-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-extrabold text-center mb-14 featured-title">
  Featured Projects
</h2>

        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="relative rounded-2xl border border-blue-500/30 bg-white/5 backdrop-blur-md shadow-lg overflow-hidden 
                         transition-all duration-300 hover:scale-[1.02] 
                         hover:border-violet-500 hover:shadow-[0_0_20px_4px_rgba(139,92,246,0.6)]"
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.alt || project.title}
                    className="w-full h-full object-cover opacity-20"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-7xl opacity-40">
                    {project.emoji}
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="relative z-10 p-6 flex flex-col h-full">
                {/* Category */}
                <div className="inline-flex items-center gap-2 border border-blue-400/50 text-blue-300 px-3 py-1 rounded-full text-sm font-medium mb-4">
                  {project.category || "PROJECT"}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-yellow-400 mb-2">{project.title}</h3>

                {/* Description */}
                <p className="text-blue-200 mb-4">{project.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags?.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-black/40 border border-blue-400/40 text-blue-300 text-sm rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Link */}
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-2 text-yellow-200 hover:box-shadow: 0 30px 60px rgba(139, 92, 246, 0.3); transform: scale(1.05);"
                >
                  Live Demo<span>↗</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
