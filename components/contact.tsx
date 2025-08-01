"use client";

import type React from "react";

import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Github, Linkedin, Loader2 } from "lucide-react";
import { useState } from "react";

interface EmailResponse {
  success: boolean;
  message: string;
  data?: {
    emailId: string;
    timestamp: string;
    recipient: string;
    sender: string;
  };
}

export default function Contact() {
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState<EmailResponse | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setResponse(null);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      message: formData.get("message") as string,
    };

    try {
      console.log("🚀 Sending email API request...");

      const apiResponse = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result: EmailResponse = await apiResponse.json();

      console.log("📨 Email API Response:", result);
      setResponse(result);

      // Reset form if successful
      if (result.success) {
        (e.target as HTMLFormElement).reset();
      }
    } catch (error) {
      console.error("❌ Network Error:", error);
      setResponse({
        success: false,
        message: "Network error. Please check your connection and try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 relative">
      {/* Mountain Background for Contact Section */}
      <div className="absolute inset-0 overflow-hidden">
        <svg
          className="absolute bottom-0 w-full h-full opacity-10"
          viewBox="0 0 1200 300"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient
              id="contactMountain1"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="rgba(236, 72, 153, 0.03)" />
              <stop offset="100%" stopColor="rgba(236, 72, 153, 0.01)" />
            </linearGradient>
          </defs>

          <path
            d="M0,300 L0,200 L200,150 L400,180 L600,130 L800,160 L1000,140 L1200,170 L1200,300 Z"
            fill="url(#contactMountain1)"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Let's Connect
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            I'm always open to discussing new opportunities, interesting
            projects, or just having a chat about technology.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-white mb-6">
                  Get in Touch
                </h3>
                <p className="text-gray-300 mb-8">
                  Feel free to reach out to me through any of the following
                  channels. I'll get back to you as soon as possible!
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    <Mail className="text-white" size={20} />
                  </div>
                  <div>
                    <p className="text-white font-medium">Email</p>
                    <a
                      href="mailto:devu935352@gmail.com"
                      className="text-gray-300 hover:text-purple-400 transition-colors"
                    >
                      devu935352@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    <Phone className="text-white" size={20} />
                  </div>
                  <div>
                    <p className="text-white font-medium">Phone</p>
                    <a
                      href="tel:+919353529616"
                      className="text-gray-300 hover:text-purple-400 transition-colors"
                    >
                      +91-9353529616
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    <MapPin className="text-white" size={20} />
                  </div>
                  <div>
                    <p className="text-white font-medium">Location</p>
                    <p className="text-gray-300">Bengaluru, Karnataka</p>
                  </div>
                </div>
              </div>

              <div className="flex space-x-4 pt-6">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-0 bg-purple-500/10 text-purple-300 hover:bg-purple-500/20 backdrop-blur-sm"
                  asChild
                >
                  <a
                    href="https://github.com/DevendraCodes93/Devendra9353"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="mr-2" size={20} />
                    GitHub
                  </a>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-0 bg-purple-500/10 text-purple-300 hover:bg-purple-500/20 backdrop-blur-sm"
                  asChild
                >
                  <a
                    href="https://linkedin.com/in/devendra-hosamani-509754327"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin className="mr-2" size={20} />
                    LinkedIn
                  </a>
                </Button>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-gradient-to-b from-slate-800/20 via-slate-800/30 to-slate-800/10 backdrop-blur-xl rounded-3xl p-8 border-0 shadow-2xl shadow-purple-500/5 relative overflow-hidden">
              {/* Subtle gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-pink-500/5 rounded-3xl"></div>

              <div className="relative z-10">
                <h3 className="text-2xl font-bold text-white mb-6">
                  Send a Message
                </h3>

                {response && (
                  <div
                    className={`mb-6 p-4 rounded-2xl backdrop-blur-sm border ${
                      response.success
                        ? "bg-green-500/10 border-green-500/20 text-green-400"
                        : "bg-red-500/10 border-red-500/20 text-red-400"
                    }`}
                  >
                    <p className="font-medium">{response.message}</p>
                    {response.success && response.data && (
                      <div className="mt-2 text-xs text-green-300/80">
                        <p>Email ID: {response.data.emailId}</p>
                        <p>Sent to: {response.data.recipient}</p>
                      </div>
                    )}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-gray-300 mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      disabled={isLoading}
                      className="w-full px-4 py-3 bg-slate-700/20 border-0 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/30 backdrop-blur-sm disabled:opacity-50"
                      placeholder="Your Name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-gray-300 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      disabled={isLoading}
                      className="w-full px-4 py-3 bg-slate-700/20 border-0 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/30 backdrop-blur-sm disabled:opacity-50"
                      placeholder="your.email@example.com"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-gray-300 mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      disabled={isLoading}
                      className="w-full px-4 py-3 bg-slate-700/20 border-0 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/30 resize-none backdrop-blur-sm disabled:opacity-50"
                      placeholder="Your message..."
                    ></textarea>
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 border-0 disabled:opacity-50"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      "Send Message"
                    )}
                  </Button>
                </form>

                {/* Status Indicator */}
                <div className="mt-4 text-center">
                  <p className="text-xs text-gray-400">
                    {isLoading ? (
                      <span className="text-yellow-400">
                        🔄 Processing request...
                      </span>
                    ) : (
                      "you can send a message or reach out via email."
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-20 pt-8 border-t border-purple-500/10 backdrop-blur-sm">
        <div className="text-center">
          <p className="text-gray-400">
            © 2025 Devendra Hosamani. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Built with Next.js and Tailwind CSS
          </p>
        </div>
      </div>
    </section>
  );
}
