/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

export default function App() {
  return (
    <div className="relative min-h-screen w-full bg-white overflow-hidden font-sans flex items-center justify-center p-6">
      {/* Background Curvy Lines SVG */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-20"
        viewBox="0 0 1440 1000"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Left Side Curvy Path (Strictly wall-to-wall) */}
        <path
          d="M 0 0 
             C 150 200, 100 450, 350 600 
             C 550 750, 550 900, 350 900 
             C 150 900, 150 700, 350 700 
             C 550 700, 450 900, 0 1000"
          stroke="#E11D48"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Right Side Curvy Path (Vertically & Horizontally Mirrored) */}
        <path
          d="M 1440 1000 
             C 1290 800, 1340 550, 1090 400 
             C 890 250, 890 100, 1090 100 
             C 1290 100, 1290 300, 1090 300 
             C 890 300, 990 100, 1440 0"
          stroke="#E11D48"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      {/* Subtle Bottom Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-1/4 bg-gradient-to-t from-rose-50/50 to-transparent pointer-events-none" />
    </div>
  );
}
