"use client";

import { useState } from "react";

export default function Skills() {
  const frontendSkills = [
    {
      name: "HTML",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
      fallback: "https://img.icons8.com/color/96/html-5--v1.png",
    },
    {
      name: "CSS",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
      fallback: "https://img.icons8.com/color/96/css3.png",
    },
    {
      name: "JavaScript",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      fallback: "https://img.icons8.com/color/96/javascript--v1.png",
    },
    {
      name: "React.js",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      fallback: "https://img.icons8.com/color/96/react-native.png",
    },
    {
      name: "Next.js",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
      fallback: "https://img.icons8.com/fluency-systems-filled/96/nextjs.png",
    },
    {
      name: "Tailwind CSS",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg",
      fallback: "https://img.icons8.com/color/96/tailwind_css.png",
    },
    {
      name: "Bootstrap",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
      fallback: "https://img.icons8.com/color/96/bootstrap.png",
    },
    {
      name: "TypeScript",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
      fallback: "https://img.icons8.com/color/96/typescript.png",
    },
    {
      name: "GSAP",
      logo: "https://greensock.com/uploads/monthly_2020_03/tweenmax.png.cf27916e926fdb37c7b1b5e2e8e0b5e8.png",
      fallback: "https://img.icons8.com/color/96/animation.png",
    },
  ];

  const backendSkills = [
    {
      name: "Node.js",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      fallback: "https://img.icons8.com/color/96/nodejs.png",
    },
    {
      name: "Express.js",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
      fallback: "https://img.icons8.com/color/96/express-js.png",
    },
    {
      name: "MongoDB",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      fallback: "https://img.icons8.com/color/96/mongodb.png",
    },
    {
      name: "Mongoose",
      logo: "https://raw.githubusercontent.com/github/explore/80688e429a7d4ef2fca1e82350fe8e3517d3494d/topics/mongoose/mongoose.png",
      fallback: "https://img.icons8.com/color/96/database.png",
    },
    {
      name: "JWT",
      logo: "https://jwt.io/img/pic_logo.svg",
      fallback: "https://img.icons8.com/color/96/key.png",
    },
    {
      name: "Socket.IO",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/socketio/socketio-original.svg",
      fallback: "https://img.icons8.com/color/96/websocket.png",
    },
    {
      name: "REST APIs",
      logo: "https://img.icons8.com/color/96/api-settings.png",
      fallback: "https://img.icons8.com/color/96/api.png",
    },
    {
      name: "Firebase",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
      fallback: "https://img.icons8.com/color/96/firebase.png",
    },
    {
      name: "WebRTC",
      logo: "https://webrtc.org/assets/images/webrtc-logo-vert-retro-255x305.png",
      fallback: "https://img.icons8.com/color/96/video-call.png",
    },
  ];

  const toolsAndPlatforms = [
    {
      name: "Git",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      fallback: "https://img.icons8.com/color/96/git.png",
    },
    {
      name: "GitHub",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
      fallback: "https://img.icons8.com/color/96/github--v1.png",
    },
    {
      name: "Postman",
      logo: "https://www.vectorlogo.zone/logos/getpostman/getpostman-icon.svg",
      fallback: "https://img.icons8.com/color/96/postman-api.png",
    },
    {
      name: "Vercel",
      logo: "https://assets.vercel.com/image/upload/v1662130559/nextjs/Icon_light_background.png",
      fallback: "https://img.icons8.com/color/96/cloud.png",
    },
    {
      name: "Render",
      logo: "https://avatars.githubusercontent.com/u/36424661?s=200&v=4",
      fallback: "https://img.icons8.com/color/96/cloud.png",
    },
    {
      name: "Cloudinary",
      logo: "https://cloudinary-marketing-res.cloudinary.com/images/w_1000,c_scale/v1679921049/Web_Assets/brand_evolution/cloudinary_logo_blue_0720fc/cloudinary_logo_blue_0720fc.png?_i=AA",
      fallback: "https://img.icons8.com/color/96/cloud-storage.png",
    },
  ];

  // Combine all skills for the sliding rows
  const allSkills = [...frontendSkills, ...backendSkills, ...toolsAndPlatforms];

  // Create skill item component with enhanced loading states
  const SkillItem = ({ skill, index }: { skill: any; index: number }) => {
    const [imageLoading, setImageLoading] = useState(true);
    const [imageError, setImageError] = useState(false);
    const [currentImageSrc, setCurrentImageSrc] = useState(skill.logo);

    const handleImageLoad = () => {
      // Add artificial delay to show loading state longer
      setTimeout(
        () => {
          setImageLoading(false);
        },
        800 + Math.random() * 1200
      ); // Random delay between 800ms-2000ms
    };

    const handleImageError = () => {
      if (currentImageSrc === skill.logo && skill.fallback) {
        // Try fallback image first
        setCurrentImageSrc(skill.fallback);
        setImageLoading(true); // Keep loading state
      } else {
        // If fallback also fails, show error state
        setTimeout(() => {
          setImageLoading(false);
          setImageError(true);
        }, 1000);
      }
    };

    return (
      <div className="flex-shrink-0 bg-slate-700/20 backdrop-blur-sm rounded-2xl p-4 mx-3 hover:bg-slate-700/40 transition-all duration-300 border-0 transform hover:scale-105 hover:shadow-lg hover:shadow-purple-500/10 min-w-[120px]">
        <div className="flex flex-col items-center space-y-3">
          <div className="flex justify-center w-12 h-12 relative">
            {imageLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-slate-700/30 rounded-lg">
                <div className="relative">
                  <div className="w-6 h-6 border-2 border-purple-400 border-t-transparent rounded-full animate-spin"></div>
                  <div className="absolute inset-0 w-6 h-6 border border-purple-400/20 rounded-full animate-pulse"></div>
                </div>
              </div>
            )}
            {imageError ? (
              <div className="w-full h-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg flex items-center justify-center border border-purple-500/30">
                <img
                  src="https://img.icons8.com/color/96/code.png"
                  alt={skill.name}
                  className="w-8 h-8 object-contain opacity-70"
                />
              </div>
            ) : (
              <img
                src={currentImageSrc || "/placeholder.svg"}
                alt={skill.name}
                className={`w-full h-full object-contain transition-all duration-500 ${
                  imageLoading ? "opacity-0 scale-75" : "opacity-100 scale-100"
                }`}
                onLoad={handleImageLoad}
                onError={handleImageError}
                loading="lazy"
              />
            )}
          </div>
          <div className="text-gray-300 text-sm font-medium text-center whitespace-nowrap">
            {skill.name}
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="skills" className="py-20 relative overflow-hidden">
      {/* Mountain Background for Skills Section */}
      <div className="absolute inset-0 overflow-hidden">
        <svg
          className="absolute bottom-0 w-full h-full opacity-30"
          viewBox="0 0 1200 600"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient
              id="skillsMountain1"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="rgba(139, 92, 246, 0.05)" />
              <stop offset="100%" stopColor="rgba(139, 92, 246, 0.02)" />
            </linearGradient>
            <linearGradient
              id="skillsMountain2"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="rgba(236, 72, 153, 0.04)" />
              <stop offset="100%" stopColor="rgba(236, 72, 153, 0.01)" />
            </linearGradient>
          </defs>

          <path
            d="M0,600 L0,350 L150,280 L300,320 L450,250 L600,300 L750,270 L900,310 L1050,280 L1200,320 L1200,600 Z"
            fill="url(#skillsMountain2)"
          />
          <path
            d="M0,600 L0,450 L100,400 L250,380 L400,420 L550,390 L700,430 L850,400 L1000,440 L1200,410 L1200,600 Z"
            fill="url(#skillsMountain1)"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Skills
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Here are some of the key technologies and tools I've been working
            with to build amazing web applications.
          </p>
        </div>

        {/* Sliding Skills Rows with Enhanced Mobile Speed */}
        <div className="space-y-8">
          {/* First Row - Left to Right */}
          <div className="relative overflow-hidden">
            <div className="flex animate-slide-left-to-right hover:animation-paused">
              {/* Triple the skills for seamless infinite loop */}
              {allSkills.map((skill, index) => (
                <SkillItem
                  key={`first-set1-${index}`}
                  skill={skill}
                  index={index}
                />
              ))}
              {allSkills.map((skill, index) => (
                <SkillItem
                  key={`first-set2-${index}`}
                  skill={skill}
                  index={index + allSkills.length}
                />
              ))}
              {allSkills.map((skill, index) => (
                <SkillItem
                  key={`first-set3-${index}`}
                  skill={skill}
                  index={index + allSkills.length * 2}
                />
              ))}
            </div>
          </div>

          {/* Second Row - Right to Left */}
          <div className="relative overflow-hidden">
            <div className="flex animate-slide-right-to-left hover:animation-paused">
              {/* Triple the skills (reversed order for variety) */}
              {[...allSkills].reverse().map((skill, index) => (
                <SkillItem
                  key={`second-set1-${index}`}
                  skill={skill}
                  index={index}
                />
              ))}
              {[...allSkills].reverse().map((skill, index) => (
                <SkillItem
                  key={`second-set2-${index}`}
                  skill={skill}
                  index={index + allSkills.length}
                />
              ))}
              {[...allSkills].reverse().map((skill, index) => (
                <SkillItem
                  key={`second-set3-${index}`}
                  skill={skill}
                  index={index + allSkills.length * 2}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Optional: Add pause on hover */}
        <div className="text-center mt-12">
          <p className="text-gray-400 text-sm">
            Hover over skills to pause animation
          </p>
        </div>
      </div>
    </section>
  );
}
