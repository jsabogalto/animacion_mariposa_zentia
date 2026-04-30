"use client";
import React from "react";
import { motion } from 'framer-motion';
import Animationbutterfly from "@/components/Animationbutterfly";

const AnimatedBox: React.FC = () => {

  const flightVariants = {
    loop: {

      x: [
        '0vw', '0vw', '0vw', '0vw',// Inicio
        '3vw', '6vw', '9vw', '13vw', '17vw', '21vw', '25vw', '30vw', '35vw',
        '40vw', '44vw', '48vw', '52vw', '55vw', '58vw', '60vw', '61vw', '62vw', '62vw', '62vw', // Ida (11-22)
        '-62vw', '-62vw', '-62vw', '-61vw', '-58vw', '-54vw', '-50vw', '-45vw', '-40vw', '-35vw', 
        '-30vw', '-25vw', '-20vw', '-15vw', '-11vw', '-8vw', '-5vw', '-3vw', '-1vw', '0vw' // Regreso (31-44)
      ],

      y: [
        0, 0, 0, 0// Inicio
        -5, -12, -20, -30, -40, -50, -60, -68, -75,
        -80, -80, -80, -80, -80, -80, -80, -80, -80, -80, -80,
        -80, -80, -80, -78, -74, -68, -60, -52, -44, -36,
        -28, -20, -14, -9, -5, -3, -1, -0.5, -0.2, 0
      ],

      rotate: [
        0,
        -2, -4, -7, -10, -12, -14, -15, -12, -8,
        -4, -2, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 0, 2, 5, 8, 12, 15, 12, 10,
        8, 6, 4, 3, 2, 1, 0.5, 0.2, 0.1, 0
      ],

      opacity: [
        1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0,
        0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1 , 1
      ],

      transition: {
        duration: 8,
        ease: "linear",
        times: Array.from({ length: 41 }, (_, i) => i * 0.025),
        repeat: Infinity,
      },
    },
  };

  const subtleWobble = {
    animate: {
      rotate: [0, 5, -5, 0],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "linear"
      },
    },
  };
  const butterflyFrames = [
    '/mariposa1.png', '/mariposa2.png', '/mariposa3.png', '/mariposa4.png',
    '/mariposa5.png', '/mariposa6.png', '/mariposa7.png', '/mariposa8.png',
    '/mariposa9.png', '/mariposa10.png', '/mariposa11.png', '/mariposa12.png',
    '/mariposa13.png', '/mariposa14.png'
  ];
  return (
    <section className="fixed inset-0 flex-col items-center justify-center w-full h-full bg-gray-100 overflow-hidden">
      <div className="relative w-full h-full flex items-center justify-center z-10">

        <motion.div
          variants={flightVariants}
          animate="loop"
          className="relative flex items-center justify-center"
        >
          <motion.div
            className="w-24 h-24 flex items-center justify-center"
            variants={subtleWobble}
            animate="animate"
            style={{ originX: 0.2, originY: 0.2 }}
          >
            <Animationbutterfly frames={butterflyFrames} speed={60} />
          </motion.div>
        </motion.div>

      </div>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 translate-y-09 z-0 pointer-events-none">
        <img
          src="/flower.png"
          alt="Flower"
          className="w-44 h-64 object-contain"
        />
      </div>
    </section>
  );
};

export default function Home() {
  return (
    <main className="relative min-h-screen w-full bg-gray-100 overflow-hidden flex items-center justify-center">
      <AnimatedBox />
    </main>
  );
}