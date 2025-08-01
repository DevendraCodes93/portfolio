"use client"

import { useEffect, useState } from "react"

interface WelcomeScreenProps {
  onComplete: () => void
}

export default function WelcomeScreen({ onComplete }: WelcomeScreenProps) {
  const [currentText, setCurrentText] = useState(0)
  const [isExiting, setIsExiting] = useState(false)
  const [showText, setShowText] = useState(false)

  const welcomeTexts = [
    "Welcome",
    "नमस्ते", // Hindi
    "ಸ್ವಾಗತ", // Kannada
    "Welcome to my Portfolio",
  ]

  useEffect(() => {
    // Reduced initial delay for faster page opening
    const initialDelay = setTimeout(() => {
      setShowText(true)
    }, 200) // Reduced from 500ms to 200ms

    const textInterval = setInterval(() => {
      setCurrentText((prev) => {
        if (prev < welcomeTexts.length - 1) {
          // Faster fade out
          setShowText(false)

          // Quicker transition between texts
          setTimeout(() => {
            setShowText(true)
          }, 300) // Reduced from 600ms to 300ms

          return prev + 1
        } else {
          clearInterval(textInterval)
          // Shorter hold time on final text
          setTimeout(() => {
            setIsExiting(true)
            setTimeout(onComplete, 800) // Reduced from 1200ms to 800ms
          }, 1000) // Reduced from 2000ms to 1000ms
          return prev
        }
      })
    }, 1500) // Reduced from 2500ms to 1500ms

    return () => {
      clearTimeout(initialDelay)
      clearInterval(textInterval)
    }
  }, [onComplete])

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 transition-all duration-800 ease-in-out ${
        isExiting ? "opacity-0 scale-110" : "opacity-100 scale-100"
      }`}
    >
      {/* Optimized Background - Fewer elements for faster rendering */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Reduced gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-purple-500/12 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/12 rounded-full blur-3xl animate-pulse delay-500"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-purple-500/6 to-pink-500/6 rounded-full blur-3xl animate-spin-very-slow"></div>

        {/* Reduced floating particles for better performance */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-1 h-1 bg-gradient-to-r from-purple-300 to-pink-300 rounded-full animate-float-${(i % 3) + 1} opacity-30`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`, // Reduced delay
              animationDuration: `${4 + Math.random() * 2}s`, // Faster animation
            }}
          ></div>
        ))}
      </div>

      {/* Welcome Content - Optimized for speed */}
      <div className="text-center z-10 px-8 max-w-5xl mx-auto">
        <div className="mb-8">
          {/* Smaller logo for faster rendering */}
          <div className="w-20 h-20 mx-auto mb-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-xl shadow-purple-500/20 animate-bounce-slow">
            <span className="text-white font-bold text-2xl">D</span>
          </div>

          {/* Text Container with faster transitions */}
          <div className="h-28 md:h-36 flex items-center justify-center mb-6">
            <h1
              className={`text-4xl md:text-6xl lg:text-7xl font-bold text-white transition-all duration-500 ease-in-out transform ${
                showText ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-4"
              }`}
            >
              <span className="inline-block bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent bg-size-200 animate-gradient-x">
                {welcomeTexts[currentText]}
              </span>
            </h1>
          </div>

          {/* Faster subtitle animation */}
          {currentText === welcomeTexts.length - 1 && (
            <div
              className={`transition-all duration-600 delay-200 ease-out ${
                showText ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <p className="text-gray-300 text-lg md:text-xl font-light tracking-wide">
                Full Stack Developer Portfolio
              </p>
              <div className="w-20 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto mt-3 rounded-full"></div>
            </div>
          )}
        </div>

        {/* Faster loading animation */}
        <div className="flex justify-center">
          <div className="flex space-x-3">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="w-2.5 h-2.5 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-bounce opacity-60"
                style={{
                  animationDelay: `${i * 0.2}s`,
                  animationDuration: "1s", // Faster bounce
                }}
              ></div>
            ))}
          </div>
        </div>

        {/* Simplified progress indicator */}
        <div className="mt-6">
          <div className="flex justify-center space-x-2">
            {welcomeTexts.map((_, index) => (
              <div
                key={index}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  index === currentText
                    ? "bg-gradient-to-r from-purple-400 to-pink-400 scale-125"
                    : index < currentText
                      ? "bg-purple-400/40"
                      : "bg-gray-600/50"
                }`}
              ></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
