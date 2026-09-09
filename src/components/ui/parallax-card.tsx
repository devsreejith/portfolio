"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import React from "react";

interface ParallaxCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  maxTiltDegrees?: number;
}

export default function ParallaxCard({
  children,
  className = "",
  onClick,
  maxTiltDegrees = 8,
}: ParallaxCardProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 250, damping: 25 });
  const mouseY = useSpring(y, { stiffness: 250, damping: 25 });

  const rotateX = useTransform(
    mouseY,
    [-0.5, 0.5],
    [`${maxTiltDegrees}deg`, `-${maxTiltDegrees}deg`]
  );
  const rotateY = useTransform(
    mouseX,
    [-0.5, 0.5],
    [`-${maxTiltDegrees}deg`, `${maxTiltDegrees}deg`]
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseXPos = (e.clientX - rect.left) / width - 0.5;
    const mouseYPos = (e.clientY - rect.top) / height - 0.5;

    x.set(mouseXPos);
    y.set(mouseYPos);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div className="perspective-1000">
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
        className={`transform-gpu transition-all duration-300 ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
}
