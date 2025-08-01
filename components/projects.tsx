"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Loader2 } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "VybeReel",
      description:
        "Built a full-stack social media app with reels, post sharing, likes, comments, and more. Implemented features to mimic Instagram functionalities with a modern dark theme interface.",
      technologies: ["MERN", "Cloudinary", "JWT Auth", "Socket.IO"],
      status: "Completed",
      image: "/images/vybereel-main.png",
      github: "https://github.com/DevendraCodes93/Devendra9353",
      live: "https://vybereel.netlify.app",
    },
    {
      title: "SafeBuddy",
      description:
        "🛡️ Your Real-Time Safety Companion. Lost a child, friend, or elder? Don't panic. SafeBuddy lets you track, share, and protect your loved ones instantly with live location sharing, SOS alerts, and smart safety features. No app needed for receivers. Just a link. Because every second matters. 💙",
      technologies: [
        "React",
        "Next.js",
        "Real-time Location",
        "SOS Alerts",
        "GPS Tracking",
      ],
      status: "Completed",
      image: "/images/safebuddy-main.png",
      github: "https://github.com/DevendraCodes93/SafeBuddy",
      live: "https://safe-buddy.vercel.app",
    },
    {
      title: "Image Search App",
      description:
        "Developed an image search platform with user authentication and email verification. Features a clean, minimalist interface with instant image discovery, download, and sharing capabilities.",
      technologies: ["MERN", "JWT", "Email Verification", "Image API"],
      status: "Completed",
      image: "/images/image-search-landing.jpeg",
      github: "https://github.com/DevendraCodes93/Devendra9353",
      live: "https://devucodes123.netlify.app/",
    },
    {
      title: "InterviewPrep Platform",
      description:
        "Platform for practicing interviews with 1-on-1 live video calls between interviewers and candidates. Built with WebRTC and React for real-time communication.",
      technologies: ["React", "Next.js", "WebRTC", "Socket.IO"],
      status: "In Development",
      image: null,
      github: "https://github.com/DevendraCodes93/Devendra9353",
      live: null,
      isLoading: true,
    },
  ];

  const LoadingProjectCard = () => (
    <div className="bg-gradient-to-b from-slate-800/20 via-slate-800/30 to-slate-800/10 backdrop-blur-xl rounded-3xl overflow-hidden border-0 shadow-2xl shadow-purple-500/5 relative">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/3 via-transparent to-cyan-500/3 rounded-3xl"></div>

      <div className="relative z-10">
        {/* Loading Image Area */}
        <div className="relative h-48 bg-gradient-to-br from-slate-700/30 to-slate-600/30 flex items-center justify-center">
          <div className="flex flex-col items-center space-y-4">
            <div className="relative">
              <Loader2 className="w-12 h-12 text-blue-400 animate-spin" />
              <div className="absolute inset-0 w-12 h-12 border-2 border-blue-400/20 rounded-full animate-pulse"></div>
            </div>
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
              <div
                className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"
                style={{ animationDelay: "0.1s" }}
              ></div>
              <div
                className="w-2 h-2 bg-pink-400 rounded-full animate-bounce"
                style={{ animationDelay: "0.2s" }}
              ></div>
            </div>
          </div>

          {/* Animated Background Elements */}
          <div className="absolute top-4 left-4 w-8 h-8 border border-blue-400/30 rounded-full animate-pulse"></div>
          <div
            className="absolute bottom-4 right-4 w-6 h-6 border border-purple-400/30 rounded-full animate-pulse"
            style={{ animationDelay: "0.5s" }}
          ></div>
          <div className="absolute top-1/2 left-8 w-4 h-4 bg-cyan-400/20 rounded-full animate-ping"></div>
          <div
            className="absolute top-8 right-8 w-3 h-3 bg-blue-400/20 rounded-full animate-ping"
            style={{ animationDelay: "0.3s" }}
          ></div>

          <div className="absolute top-4 right-4">
            <Badge className="bg-yellow-500/20 text-yellow-400 border-0 backdrop-blur-sm animate-pulse">
              In Development
            </Badge>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-center space-x-2 mb-3">
            <h3 className="text-xl font-bold text-white">
              InterviewPrep Platform
            </h3>
            <div className="flex space-x-1">
              <div className="w-1 h-1 bg-blue-400 rounded-full animate-pulse"></div>
              <div
                className="w-1 h-1 bg-purple-400 rounded-full animate-pulse"
                style={{ animationDelay: "0.2s" }}
              ></div>
              <div
                className="w-1 h-1 bg-pink-400 rounded-full animate-pulse"
                style={{ animationDelay: "0.4s" }}
              ></div>
            </div>
          </div>

          <p className="text-gray-300 text-sm mb-4 leading-relaxed">
            Platform for practicing interviews with 1-on-1 live video calls
            between interviewers and candidates. Built with WebRTC and React for
            real-time communication.
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {["React", "Next.js", "WebRTC", "Socket.IO"].map((tech, index) => (
              <Badge
                key={tech}
                variant="outline"
                className="border-0 bg-purple-500/10 text-purple-300 text-xs backdrop-blur-sm animate-pulse"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {tech}
              </Badge>
            ))}
          </div>

          <div className="flex gap-3">
            <Button
              size="sm"
              variant="outline"
              className="border-0 bg-purple-500/10 text-purple-300 hover:bg-purple-500/20 flex-1 backdrop-blur-sm"
              asChild
            >
              <a
                href="https://github.com/DevendraCodes93/Devendra9353"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={16} className="mr-2" />
                Code
              </a>
            </Button>
            <Button
              size="sm"
              disabled
              className="bg-gradient-to-r from-slate-500 to-slate-600 flex-1 border-0 opacity-50 cursor-not-allowed"
            >
              <Loader2 size={16} className="mr-2 animate-spin" />
              Coming Soon
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section id="projects" className="py-20 relative">
      {/* Mountain Background for Projects Section */}
      <div className="absolute inset-0 overflow-hidden">
        <svg
          className="absolute bottom-0 w-full h-full opacity-20"
          viewBox="0 0 1200 500"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient
              id="projectsMountain1"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="rgba(59, 130, 246, 0.06)" />
              <stop offset="100%" stopColor="rgba(59, 130, 246, 0.02)" />
            </linearGradient>
            <linearGradient
              id="projectsMountain2"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="rgba(59, 130, 246, 0.04)" />
              <stop offset="100%" stopColor="rgba(59, 130, 246, 0.01)" />
            </linearGradient>
          </defs>

          <path
            d="M0,500 L0,300 L200,220 L400,260 L600,200 L800,240 L1000,210 L1200,250 L1200,500 Z"
            fill="url(#projectsMountain2)"
          />
          <path
            d="M0,500 L0,400 L150,350 L350,330 L550,370 L750,340 L950,380 L1200,360 L1200,500 Z"
            fill="url(#projectsMountain1)"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Projects
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Here are some of the projects I've built to showcase my skills and
            passion for development.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => {
            if (project.isLoading) {
              return <LoadingProjectCard key={index} />;
            }

            return (
              <div
                key={index}
                className="bg-gradient-to-b from-slate-800/20 via-slate-800/30 to-slate-800/10 backdrop-blur-xl rounded-3xl overflow-hidden border-0 hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-300 hover:transform hover:scale-105 relative"
              >
                <div className="relative z-10">
                  <div className="relative">
                    <div className="relative overflow-hidden">
                      <img
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        className={`w-full h-48 object-cover transition-all duration-500 ease-in-out transform hover:scale-105 ${
                          project.status === "In Development"
                            ? "opacity-100 blur-0"
                            : "opacity-50 blur-[3px] hover:opacity-100 hover:blur-0"
                        }`}
                      />
                      {/* Subtle overlay for enhanced fade effect - only for completed projects */}
                      {project.status !== "In Development" && (
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-slate-900/15 hover:opacity-0 transition-opacity duration-500"></div>
                      )}
                    </div>
                    <div className="absolute top-4 right-4">
                      <Badge
                        variant={
                          project.status === "Completed"
                            ? "default"
                            : "secondary"
                        }
                        className={
                          project.status === "Completed"
                            ? "bg-green-500/20 text-green-400 border-0 backdrop-blur-sm"
                            : "bg-yellow-500/20 text-yellow-400 border-0 backdrop-blur-sm"
                        }
                      >
                        {project.status}
                      </Badge>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-3">
                      {project.title}
                    </h3>
                    <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech) => (
                        <Badge
                          key={tech}
                          variant="outline"
                          className="border-0 bg-purple-500/10 text-purple-300 text-xs backdrop-blur-sm"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex gap-3">
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-0 bg-purple-500/10 text-purple-300 hover:bg-purple-500/20 flex-1 backdrop-blur-sm"
                        asChild
                      >
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github size={16} className="mr-2" />
                          Code
                        </a>
                      </Button>
                      {project.live && (
                        <Button
                          size="sm"
                          className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 flex-1 border-0"
                          asChild
                        >
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink size={16} className="mr-2" />
                            Live
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
