"use client";

import React, { useState, useEffect } from "react";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [glitchText, setGlitchText] = useState("PIXELS 25");

  useEffect(() => {
    setMounted(true);

    // Subtle glitch effect on load
    const glitchChars = "!@#$%^&*()_+-=[]{}|;:,.<>?";
    const originalText = "PIXELS 25";
    let glitchCount = 0;

    const glitchInterval = setInterval(() => {
      if (glitchCount < 3) {
        setGlitchText(
          originalText
            .split("")
            .map((char, i) =>
              Math.random() < 0.3
                ? glitchChars[Math.floor(Math.random() * glitchChars.length)]
                : char
            )
            .join("")
        );

        setTimeout(() => setGlitchText(originalText), 50);
        glitchCount++;
      } else {
        clearInterval(glitchInterval);
      }
    }, 200);

    return () => clearInterval(glitchInterval);
  }, []);

  return (
    <main className="relative flex flex-col items-center justify-center min-h-screen text-center px-6 bg-gradient-to-br from-gray-900 via-black to-gray-900 overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

      {/* Floating orbs */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-indigo-500/10 rounded-full blur-xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-24 h-24 bg-purple-500/10 rounded-full blur-xl animate-float-delayed"></div>
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-cyan-400/10 rounded-full blur-xl animate-pulse"></div>

      {/* Main content */}
      <div
        className={`relative z-10 transition-all duration-1000 ${
          mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Main title with glitch effect */}
        <h1 className="relative mb-6 group">
          <span className="block text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter bg-gradient-to-r from-indigo-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent filter drop-shadow-2xl">
            {glitchText}
          </span>

          {/* Glitch layers */}
          <span className="absolute inset-0 text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-indigo-400/20 animate-glitch-1">
            PIXELS 25
          </span>
          <span className="absolute inset-0 text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-purple-400/20 animate-glitch-2">
            PIXELS 25
          </span>

          {/* Scanning line */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/30 to-transparent h-1 w-full animate-scan opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </h1>

        {/* Subtitle with typewriter effect */}
        <div className="relative mb-8">
          <h2 className="text-lg md:text-xl font-mono text-gray-400 tracking-wide mb-2 opacity-80">
            <span className="text-cyan-400">/</span> Department of CSE{" "}
            <span className="text-indigo-400">•</span> S.A. Engineering College{" "}
            <span className="text-cyan-400">/</span>
          </h2>

          {/* Decorative lines */}
          <div className="flex items-center justify-center space-x-4 mt-4">
            <div className="h-px bg-gradient-to-r from-transparent to-indigo-400/50 w-16"></div>
            <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse"></div>
            <div className="h-px bg-gradient-to-r from-indigo-400/50 to-transparent w-16"></div>
          </div>
        </div>

        {/* CTA with hover effects */}
        <div className="relative group cursor-pointer" onClick={() => {}}>
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 rounded-lg blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>

          <div className="relative bg-gray-900/80 backdrop-blur-sm border border-gray-700/50 rounded-lg px-8 py-4 group-hover:bg-gray-800/80 transition-all duration-300">
            <p className="text-lg md:text-xl font-semibold text-white flex items-center justify-center space-x-3">
              <span>Stay tuned – registrations opening soon</span>
              <span className="text-2xl animate-bounce">🚀</span>
            </p>

            {/* Progress bar */}
            <div className="mt-4 h-1 bg-gray-700 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-indigo-400 to-cyan-400 rounded-full animate-progress"></div>
            </div>

            <p className="text-sm text-gray-400 mt-2 font-mono">
              Loading experience...
            </p>
          </div>
        </div>

        {/* Tech-style decorative elements */}
        <div className="absolute -top-8 -right-8 text-indigo-400/20 font-mono text-xs">
          &lt;/event&gt;
        </div>
        <div className="absolute -bottom-8 -left-8 text-purple-400/20 font-mono text-xs">
          &lt;tech_fest/&gt;
        </div>
      </div>

      {/* Bottom tech indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-4 text-gray-600">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-xs font-mono">SYSTEM ONLINE</span>
        </div>
        <div className="text-gray-700">|</div>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse"></div>
          <span className="text-xs font-mono">2025.READY</span>
        </div>
      </div>

      <style jsx>{`
        .bg-grid-pattern {
          background-image: linear-gradient(
              rgba(99, 102, 241, 0.1) 1px,
              transparent 1px
            ),
            linear-gradient(90deg, rgba(99, 102, 241, 0.1) 1px, transparent 1px);
          background-size: 50px 50px;
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(180deg);
          }
        }

        @keyframes float-delayed {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-30px) rotate(-180deg);
          }
        }

        @keyframes glitch-1 {
          0%,
          100% {
            transform: translate(0);
          }
          20% {
            transform: translate(-2px, 2px);
          }
          40% {
            transform: translate(-2px, -2px);
          }
          60% {
            transform: translate(2px, 2px);
          }
          80% {
            transform: translate(2px, -2px);
          }
        }

        @keyframes glitch-2 {
          0%,
          100% {
            transform: translate(0);
          }
          20% {
            transform: translate(2px, -2px);
          }
          40% {
            transform: translate(2px, 2px);
          }
          60% {
            transform: translate(-2px, -2px);
          }
          80% {
            transform: translate(-2px, 2px);
          }
        }

        @keyframes scan {
          0% {
            transform: translateY(-100%);
          }
          100% {
            transform: translateY(500%);
          }
        }

        @keyframes progress {
          0% {
            width: 0%;
          }
          50% {
            width: 60%;
          }
          100% {
            width: 85%;
          }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 8s ease-in-out infinite;
        }

        .animate-glitch-1 {
          animation: glitch-1 3s infinite;
        }

        .animate-glitch-2 {
          animation: glitch-2 3s infinite reverse;
        }

        .animate-scan {
          animation: scan 2s linear infinite;
        }

        .animate-progress {
          animation: progress 3s ease-out infinite;
        }
      `}</style>
    </main>
  );
}
