"use client"

import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin } from "lucide-react"

export default function Education() {
  const education = [
    {
      institution: "BMS Institute of Technology & Management (BMSIT)",
      degree: "Bachelor of Engineering - Electronics and Communication Engineering",
      duration: "2024 – Present",
      location: "Bengaluru, Karnataka",
      grade: "CGPA: 9.54",
      status: "Currently in 2nd Semester",
      type: "University",
    },
    {
      institution: "Government College",
      degree: "PUC (PCMB)",
      duration: "2024",
      location: "Haveri, Karnataka",
      grade: "Percentage: 94.33%",
      status: "Completed",
      type: "College",
    },
    {
      institution: "SMS High School",
      degree: "SSLC (Secondary School Leaving Certificate)",
      duration: "2022",
      location: "Haveri, Karnataka",
      grade: "Percentage: 94.24%",
      status: "Completed",
      type: "School",
    },
  ]

  const achievements = [
    {
      title: "Build and Conquer Hackathon",
      description: "Secured 3rd place in Round 1 among multiple participants",
      icon: "🏆",
    },
  ]

  return (
    <section id="education" className="py-20 relative">
      {/* Mountain Background for Education Section */}
      <div className="absolute inset-0 overflow-hidden">
        <svg className="absolute bottom-0 w-full h-full opacity-15" viewBox="0 0 1200 400" preserveAspectRatio="none">
          <defs>
            <linearGradient id="educationMountain1" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(139, 92, 246, 0.04)" />
              <stop offset="100%" stopColor="rgba(139, 92, 246, 0.01)" />
            </linearGradient>
          </defs>

          <path
            d="M0,400 L0,250 L180,180 L360,220 L540,160 L720,200 L900,170 L1080,210 L1200,190 L1200,400 Z"
            fill="url(#educationMountain1)"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Education & Achievements</h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            My academic journey and notable achievements that have shaped my development career.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Education Timeline */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-white mb-8 text-center">Education</h3>
            <div className="space-y-8">
              {education.map((edu, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-r from-slate-800/20 via-slate-800/30 to-slate-800/20 backdrop-blur-xl rounded-3xl p-6 border-0 hover:shadow-2xl hover:shadow-purple-500/5 transition-all duration-300 relative overflow-hidden"
                >
                  {/* Subtle gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/3 via-transparent to-pink-500/3 rounded-3xl"></div>

                  <div className="relative z-10">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="text-xl font-bold text-white">{edu.institution}</h4>
                          <Badge
                            variant="outline"
                            className="border-0 bg-purple-500/10 text-purple-300 text-xs backdrop-blur-sm"
                          >
                            {edu.type}
                          </Badge>
                        </div>
                        <p className="text-purple-300 font-medium mb-2">{edu.degree}</p>
                        <div className="flex flex-col sm:flex-row gap-4 text-gray-300 text-sm">
                          <div className="flex items-center gap-1">
                            <Calendar size={14} />
                            <span>{edu.duration}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin size={14} />
                            <span>{edu.location}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="bg-gradient-to-r from-purple-500/15 to-pink-500/15 rounded-2xl p-3 border-0 backdrop-blur-sm">
                          <div className="text-white font-bold">{edu.grade}</div>
                          <div className="text-gray-300 text-xs">{edu.status}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-8 text-center">Achievements</h3>
            <div className="grid gap-6">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-r from-slate-800/20 via-slate-800/30 to-slate-800/20 backdrop-blur-xl rounded-3xl p-6 border-0 hover:shadow-2xl hover:shadow-purple-500/5 transition-all duration-300 relative overflow-hidden"
                >
                  {/* Subtle gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/3 via-transparent to-orange-500/3 rounded-3xl"></div>

                  <div className="relative z-10">
                    <div className="flex items-start gap-4">
                      <div className="text-3xl">{achievement.icon}</div>
                      <div>
                        <h4 className="text-lg font-bold text-white mb-2">{achievement.title}</h4>
                        <p className="text-gray-300">{achievement.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
