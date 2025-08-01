"use client";

import { useState, useEffect } from "react";
import { Calendar, MapPin, Building, Users, Code, Award } from "lucide-react";

export default function Experience() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const experiences = [
    {
      id: 1,
      role: "Full Stack Developer Intern",
      company: "Wecofy",
      location: "Remote",
      duration: "Jun 2024 - Aug 2024",
      type: "Internship",
      description:
        "Developed web applications using Next.js and React.js with modern technologies.",
      technologies: ["Next.js", "React.js", "TypeScript", "Tailwind CSS"],
      icon: <Building className="w-6 h-6" />,
      color: "from-blue-500 to-purple-500",
    },
    {
      id: 2,
      role: "Open Source Contributor",
      company: "GirlScript Summer of Code",
      location: "Remote",
      duration: "May 2024 - Aug 2024",
      type: "Open Source",
      description:
        "Contributed to open-source projects with bug fixes and feature implementations.",
      technologies: ["React.js", "JavaScript", "Git", "GitHub"],
      icon: <Code className="w-6 h-6" />,
      color: "from-pink-500 to-red-500",
    },
  ];

  return (
    <section id="experience" className="py-20 relative overflow-hidden">
      {/* Mountain Background for Experience Section */}
      <div className="absolute inset-0 overflow-hidden">
        <svg
          className="absolute bottom-0 w-full h-full opacity-20"
          viewBox="0 0 1200 600"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="expMountain1" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(59, 130, 246, 0.06)" />
              <stop offset="100%" stopColor="rgba(59, 130, 246, 0.02)" />
            </linearGradient>
            <linearGradient id="expMountain2" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(139, 92, 246, 0.05)" />
              <stop offset="100%" stopColor="rgba(139, 92, 246, 0.01)" />
            </linearGradient>
          </defs>

          <path
            d="M0,600 L0,320 L200,260 L400,300 L600,240 L800,280 L1000,250 L1200,290 L1200,600 Z"
            fill="url(#expMountain2)"
          />
          <path
            d="M0,600 L0,420 L150,380 L350,360 L550,400 L750,370 L950,410 L1200,390 L1200,600 Z"
            fill="url(#expMountain1)"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Experience
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            My professional journey and contributions to the tech community
            through internships and open source projects.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-gradient-to-b from-purple-500 via-pink-500 to-blue-500 rounded-full"></div>

            {experiences.map((exp, index) => (
              <div
                key={exp.id}
                className={`relative mb-12 ${
                  index % 2 === 0
                    ? "md:pr-1/2 md:text-right"
                    : "md:pl-1/2 md:ml-8"
                }`}
              >
                {/* Timeline Dot */}
                <div
                  className={`absolute left-6 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-gradient-to-r ${exp.color} rounded-full border-4 border-slate-900 z-10`}
                ></div>

                {/* Experience Card */}
                <div
                  className={`ml-16 md:ml-0 bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 hover:border-purple-500/30 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-purple-500/10 ${
                    isVisible
                      ? "animate-fade-in-up"
                      : "opacity-0 translate-y-10"
                  }`}
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  {/* Header */}
                  <div className="flex items-start gap-4 mb-4">
                    <div
                      className={`p-3 rounded-lg bg-gradient-to-r ${exp.color} text-white`}
                    >
                      {exp.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
                        <h3 className="text-xl font-bold text-white">
                          {exp.role}
                        </h3>
                        <span
                          className={`px-2 py-1 text-xs rounded-full bg-gradient-to-r ${exp.color} text-white w-fit shrink-0`}
                        >
                          {exp.type}
                        </span>
                      </div>
                      <h4 className="text-lg font-semibold text-purple-400 mb-2">
                        {exp.company}
                      </h4>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {exp.duration}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {exp.location}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-300 mb-4 leading-relaxed">
                    {exp.description}
                  </p>

                  {/* Technologies */}
                  <div>
                    <h5 className="text-white font-semibold mb-2">
                      Technologies Used
                    </h5>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-slate-700/50 text-gray-300 rounded-full text-sm border border-slate-600/50 hover:border-purple-500/30 transition-colors duration-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-8 h-8 bg-purple-500/20 rounded-full animate-float-1"></div>
        <div className="absolute bottom-20 right-10 w-6 h-6 bg-pink-500/20 rounded-full animate-float-2"></div>
        <div className="absolute top-1/2 left-20 w-4 h-4 bg-blue-500/20 rounded-full animate-float-3"></div>
      </div>
    </section>
  );
}
