"use client";

import { useState, useEffect } from "react";
import WelcomeScreen from "@/components/welcome-screen";
import Hero from "@/components/hero";
import Skills from "@/components/skills";
import Projects from "@/components/projects";
import Experience from "@/components/experience";
import Education from "@/components/education";
import Contact from "@/components/contact";

export default function Home() {
  const [showWelcome, setShowWelcome] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if welcome screen has been shown in this session
    const welcomeShown = sessionStorage.getItem("welcomeShown");

    if (welcomeShown === "true") {
      // Skip welcome screen if already shown
      setShowWelcome(false);
      setShowContent(true);
      setIsLoading(false);
    } else {
      // Show welcome screen for first time
      setShowWelcome(true);
      setIsLoading(false);
    }
  }, []);

  const handleWelcomeComplete = () => {
    setShowWelcome(false);
    // Mark welcome as shown in session storage
    sessionStorage.setItem("welcomeShown", "true");

    setTimeout(() => {
      setShowContent(true);
    }, 300);
  };

  // Show loading state while checking session storage
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="flex space-x-2">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="w-3 h-3 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-bounce"
              style={{ animationDelay: `${i * 0.2}s` }}
            ></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <>
      {showWelcome && <WelcomeScreen onComplete={handleWelcomeComplete} />}

      {showContent && (
        <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 animate-fade-in relative">
          <Hero />

          {/* Mountain Divider 1 */}
          <div className="relative h-20 overflow-hidden">
            <svg
              className="absolute bottom-0 w-full h-full"
              viewBox="0 0 1200 80"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="divider1" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="rgba(139, 92, 246, 0.1)" />
                  <stop offset="100%" stopColor="rgba(139, 92, 246, 0.02)" />
                </linearGradient>
              </defs>
              <path
                d="M0,80 L0,40 L200,20 L400,35 L600,15 L800,30 L1000,25 L1200,35 L1200,80 Z"
                fill="url(#divider1)"
              />
            </svg>
          </div>

          <Skills />

          {/* Mountain Divider 2 */}
          <div className="relative h-16 overflow-hidden">
            <svg
              className="absolute bottom-0 w-full h-full"
              viewBox="0 0 1200 64"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="divider2" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="rgba(236, 72, 153, 0.08)" />
                  <stop offset="100%" stopColor="rgba(236, 72, 153, 0.01)" />
                </linearGradient>
              </defs>
              <path
                d="M0,64 L0,32 L150,18 L300,28 L450,12 L600,22 L750,16 L900,26 L1050,20 L1200,28 L1200,64 Z"
                fill="url(#divider2)"
              />
            </svg>
          </div>

          <Projects />

          {/* Mountain Divider 3 */}
          <div className="relative h-12 overflow-hidden">
            <svg
              className="absolute bottom-0 w-full h-full"
              viewBox="0 0 1200 48"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="divider3" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="rgba(59, 130, 246, 0.06)" />
                  <stop offset="100%" stopColor="rgba(59, 130, 246, 0.01)" />
                </linearGradient>
              </defs>
              <path
                d="M0,48 L0,24 L100,14 L250,20 L400,10 L550,18 L700,12 L850,20 L1000,16 L1200,22 L1200,48 Z"
                fill="url(#divider3)"
              />
            </svg>
          </div>

          <Experience />

          {/* Mountain Divider 4 */}
          <div className="relative h-14 overflow-hidden">
            <svg
              className="absolute bottom-0 w-full h-full"
              viewBox="0 0 1200 56"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="divider4" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="rgba(236, 72, 153, 0.07)" />
                  <stop offset="100%" stopColor="rgba(236, 72, 153, 0.01)" />
                </linearGradient>
              </defs>
              <path
                d="M0,56 L0,28 L180,16 L360,24 L540,12 L720,20 L900,14 L1080,22 L1200,18 L1200,56 Z"
                fill="url(#divider4)"
              />
            </svg>
          </div>

          <Education />

          {/* Mountain Divider 5 */}
          <div className="relative h-14 overflow-hidden">
            <svg
              className="absolute bottom-0 w-full h-full"
              viewBox="0 0 1200 56"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="divider5" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="rgba(139, 92, 246, 0.07)" />
                  <stop offset="100%" stopColor="rgba(139, 92, 246, 0.01)" />
                </linearGradient>
              </defs>
              <path
                d="M0,56 L0,28 L180,16 L360,24 L540,12 L720,20 L900,14 L1080,22 L1200,18 L1200,56 Z"
                fill="url(#divider5)"
              />
            </svg>
          </div>

          <Contact />
        </main>
      )}
    </>
  );
}
