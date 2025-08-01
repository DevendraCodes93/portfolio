"use client";

import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import Header from "./header";
import { useEffect, useState, useRef } from "react";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const [showNavbarLogo, setShowNavbarLogo] = useState(true);
  const [showProfileInNavbar, setShowProfileInNavbar] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const heroHeight = window.innerHeight;

      // Check if user scrolled past the profile picture area
      const profilePicSection = heroHeight * 0.7; // When profile pic area is passed

      // Profile picture in navbar logic - show profile image and hide logo when scrolled past section
      if (scrollPosition > profilePicSection) {
        setShowNavbarLogo(false);
        setShowProfileInNavbar(true);
      } else {
        setShowNavbarLogo(true);
        setShowProfileInNavbar(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleResumeDownload = async () => {
    try {
      const response = await fetch("/api/download-resume?download=true");
      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "Devendra_Hosamani_Resume.pdf";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      } else {
        // Fallback to direct link
        const link = document.createElement("a");
        link.href = "/resume/Devendra_Hosamani_Resume.pdf";
        link.download = "Devendra_Hosamani_Resume.pdf";
        link.target = "_blank";
        link.click();
      }
    } catch (error) {
      console.error("Download error:", error);
      // Fallback to direct link
      const link = document.createElement("a");
      link.href = "/resume/Devendra_Hosamani_Resume.pdf";
      link.download = "Devendra_Hosamani_Resume.pdf";
      link.target = "_blank";
      link.click();
    }
  };

  const handleContactScroll = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col overflow-hidden"
    >
      <Header
        showLogo={showNavbarLogo}
        showProfileImage={showProfileInNavbar}
      />

      {/* Mountain Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Mountain Silhouettes */}
        <svg
          className="absolute bottom-0 w-full h-full"
          viewBox="0 0 1200 800"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="mountain1" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(139, 92, 246, 0.1)" />
              <stop offset="100%" stopColor="rgba(139, 92, 246, 0.05)" />
            </linearGradient>
            <linearGradient id="mountain2" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(236, 72, 153, 0.08)" />
              <stop offset="100%" stopColor="rgba(236, 72, 153, 0.03)" />
            </linearGradient>
            <linearGradient id="mountain3" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(59, 130, 246, 0.06)" />
              <stop offset="100%" stopColor="rgba(59, 130, 246, 0.02)" />
            </linearGradient>
          </defs>

          {/* Back mountains */}
          <path
            d="M0,800 L0,400 L200,300 L400,350 L600,250 L800,320 L1000,280 L1200,350 L1200,800 Z"
            fill="url(#mountain3)"
          />

          {/* Middle mountains */}
          <path
            d="M0,800 L0,500 L150,420 L350,380 L550,450 L750,400 L950,460 L1200,420 L1200,800 Z"
            fill="url(#mountain2)"
          />

          {/* Front mountains */}
          <path
            d="M0,800 L0,600 L100,550 L300,520 L500,580 L700,540 L900,590 L1100,560 L1200,580 L1200,800 Z"
            fill="url(#mountain1)"
          />
        </svg>

        {/* Enhanced Background Pattern */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-purple-500/5 to-pink-500/5 rounded-full blur-3xl animate-spin-slow"></div>

        {/* Moving Grid Lines */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-500 to-transparent h-px animate-slide-right"
            style={{ top: "20%" }}
          ></div>
          <div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-pink-500 to-transparent h-px animate-slide-left"
            style={{ top: "60%" }}
          ></div>
          <div
            className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500 to-transparent w-px animate-slide-down"
            style={{ left: "30%" }}
          ></div>
          <div
            className="absolute inset-0 bg-gradient-to-b from-transparent via-pink-500 to-transparent w-px animate-slide-up"
            style={{ left: "70%" }}
          ></div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center pt-20 relative z-10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <h1
                  className={`text-4xl md:text-6xl font-bold text-white leading-tight transition-all duration-1200 ease-out ${
                    isVisible
                      ? "translate-x-0 opacity-100"
                      : "-translate-x-full opacity-0"
                  }`}
                >
                  <span className="inline-block animate-slide-in-left">
                    Hi, I am
                  </span>
                  <br />
                  <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent inline-block animate-slide-in-left animation-delay-300">
                    Devendra Hosamani
                  </span>
                </h1>

                <div
                  className={`flex flex-wrap items-center gap-2 text-xl md:text-2xl text-gray-300 transition-all duration-1200 delay-600 ease-out ${
                    isVisible
                      ? "translate-x-0 opacity-100"
                      : "-translate-x-full opacity-0"
                  }`}
                >
                  <span className="whitespace-nowrap">I am a</span>
                  <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent font-semibold whitespace-nowrap typing-animation">
                    Full Stack Developer |
                  </span>
                </div>
              </div>

              <p
                className={`text-gray-300 text-lg leading-relaxed max-w-2xl transition-all duration-1200 delay-800 ease-out ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-10 opacity-0"
                }`}
              >
                Passionate and driven Full Stack Developer with strong
                proficiency in the MERN stack and hands-on experience building
                scalable web applications. Currently learning Next.js and aiming
                to contribute effectively to real-world projects while rapidly
                growing in a dynamic development team.
              </p>

              <div
                className={`flex flex-col sm:flex-row gap-4 transition-all duration-1200 delay-1000 ease-out ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-10 opacity-0"
                }`}
              >
                <Button
                  size="lg"
                  onClick={handleResumeDownload}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-3 transform hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/25 animate-slide-in-bottom"
                >
                  <Download className="mr-2" size={20} />
                  Check Resume
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleContactScroll}
                  className="border-purple-500 text-purple-400 hover:bg-purple-500/10 px-8 py-3 bg-transparent transform hover:scale-105 transition-all duration-300 animate-slide-in-bottom animation-delay-200"
                >
                  <Download className="mr-2" size={20} />
                  Contact Me
                </Button>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <div
                className={`relative transition-all duration-1500 delay-500 ease-out ${
                  isVisible
                    ? "translate-x-0 opacity-100 scale-100"
                    : "translate-x-full opacity-0 scale-75"
                }`}
              >
                {/* Enhanced Animated Sprinkles/Particles */}
                <div className="absolute inset-0 -z-10">
                  {/* Floating Particles */}
                  <div className="absolute top-10 left-10 w-3 h-3 bg-purple-400 rounded-full animate-float-1 opacity-70 animate-slide-in-diagonal"></div>
                  <div className="absolute top-20 right-8 w-2 h-2 bg-pink-400 rounded-full animate-float-2 opacity-60 animate-slide-in-diagonal animation-delay-200"></div>
                  <div className="absolute bottom-16 left-6 w-4 h-4 bg-blue-400 rounded-full animate-float-3 opacity-50 animate-slide-in-diagonal animation-delay-400"></div>
                  <div className="absolute bottom-32 right-12 w-2 h-2 bg-yellow-400 rounded-full animate-float-1 opacity-70 animate-slide-in-diagonal animation-delay-600"></div>
                  <div className="absolute top-32 left-20 w-3 h-3 bg-green-400 rounded-full animate-float-2 opacity-60 animate-slide-in-diagonal animation-delay-800"></div>
                  <div className="absolute top-48 right-20 w-2 h-2 bg-red-400 rounded-full animate-float-3 opacity-50 animate-slide-in-diagonal animation-delay-1000"></div>

                  {/* Geometric Shapes */}
                  <div className="absolute top-16 right-16 w-4 h-4 bg-gradient-to-r from-purple-400 to-pink-400 rotate-45 animate-spin-slow opacity-60 animate-slide-in-scale"></div>
                  <div className="absolute bottom-20 left-16 w-3 h-3 bg-gradient-to-r from-blue-400 to-purple-400 rotate-45 animate-bounce-slow opacity-50 animate-slide-in-scale animation-delay-300"></div>
                  <div className="absolute top-40 left-8 w-2 h-8 bg-gradient-to-b from-pink-400 to-purple-400 animate-pulse opacity-40 animate-slide-in-scale animation-delay-600"></div>
                  <div className="absolute bottom-40 right-6 w-6 h-2 bg-gradient-to-r from-yellow-400 to-orange-400 animate-pulse opacity-40 animate-slide-in-scale animation-delay-900"></div>

                  {/* Enhanced Sparkle Effects */}
                  <div className="absolute top-8 right-24 text-purple-400 animate-twinkle text-lg animate-slide-in-bounce">
                    ✨
                  </div>
                  <div className="absolute bottom-8 left-24 text-pink-400 animate-twinkle animation-delay-500 text-sm animate-slide-in-bounce animation-delay-200">
                    ⭐
                  </div>
                  <div className="absolute top-56 right-4 text-blue-400 animate-twinkle animation-delay-1000 text-xs animate-slide-in-bounce animation-delay-400">
                    💫
                  </div>
                  <div className="absolute bottom-56 left-4 text-yellow-400 animate-twinkle animation-delay-1500 text-lg animate-slide-in-bounce animation-delay-600">
                    ✨
                  </div>
                </div>

                {/* PEEK-A-BOO SKILLS BEHIND PHOTO - ONLY 5 CORE SKILLS */}
                <div className="absolute inset-0 -z-10 overflow-visible">
                  {/* MongoDB Logo */}
                  <div className="absolute top-4 left-2 w-12 h-12 z-20 animate-peek-a-boo-mongo">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg"
                      alt="MongoDB"
                      className="w-full h-full object-contain opacity-50"
                    />
                  </div>

                  {/* Express.js Logo */}
                  <div className="absolute top-8 right-2 w-10 h-10 z-20 animate-peek-a-boo-express">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg"
                      alt="Express.js"
                      className="w-full h-full object-contain filter invert opacity-40"
                    />
                  </div>

                  {/* JavaScript Logo */}
                  <div className="absolute bottom-4 left-4 w-14 h-14 z-20 animate-peek-a-boo-js">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
                      alt="JavaScript"
                      className="w-full h-full object-contain opacity-60"
                    />
                  </div>

                  {/* React Logo */}
                  <div className="absolute bottom-8 right-4 w-16 h-16 z-20 animate-peek-a-boo-react">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
                      alt="React"
                      className="w-full h-full object-contain opacity-50"
                    />
                  </div>

                  {/* Next.js Logo */}
                  <div className="absolute top-1/2 -left-2 w-12 h-12 z-20 animate-peek-a-boo-nextjs">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg"
                      alt="Next.js"
                      className="w-full h-full object-contain filter invert opacity-40"
                    />
                  </div>
                </div>

                {/* Profile Photo - Fixed Position */}
                <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-purple-500/30 shadow-2xl hover:border-purple-500/50 transition-all duration-1000 hover:scale-105 hover:shadow-3xl hover:shadow-purple-500/20 animate-slide-in-scale relative z-10">
                  <img
                    src="/images/devendra-profile.jpg"
                    alt="Devendra Hosamani"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                    style={{ objectPosition: "50% 20%" }}
                  />
                </div>
                <div className="absolute -inset-4 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-xl -z-10 animate-pulse"></div>

                {/* Enhanced Orbiting Elements */}
                <div className="absolute inset-0 animate-spin-very-slow">
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2 w-2 h-2 bg-purple-400 rounded-full animate-slide-in-orbit"></div>
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-2 w-2 h-2 bg-pink-400 rounded-full animate-slide-in-orbit animation-delay-500"></div>
                  <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-2 w-2 h-2 bg-blue-400 rounded-full animate-slide-in-orbit animation-delay-1000"></div>
                  <div className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-2 w-2 h-2 bg-yellow-400 rounded-full animate-slide-in-orbit animation-delay-1500"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
