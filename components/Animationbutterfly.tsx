'use client';
import React from 'react';

import { useState, useEffect } from 'react';
import Image from 'next/image';

interface ButterflyProps {
  frames: string[]; 
  speed?: number;
  altText?: string;
}

const Animationbutterfly: React.FC<ButterflyProps> = ({ 
  frames, 
  speed = 60, 
  altText = "Mariposa volando" 
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {

    if (!frames || frames.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        
        prevIndex === frames.length - 1 ? 0 : prevIndex + 1
      );
    }, speed);

    return () => clearInterval(interval);
  }, [speed, frames.length]);

  return (
    <div className="relative w-24 h-24 mx-auto">
      <div className="relative w-full h-full">
        {frames.map((src, index) => (
          <div 
            key={src}
            className={`absolute inset-0 transition-opacity duration-75 ${
              currentIndex === index ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Image
              src={src}
              alt={`${altText} - Frame ${index + 1}`}
              fill
              className="object-contain"
              priority={index < 3}
              sizes="136px"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Animationbutterfly;