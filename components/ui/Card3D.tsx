"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface Card3DProps {
  children: React.ReactNode;
  className?: string;
  depth?: number; // max tilt angle in degrees
  shine?: boolean;
}

export function Card3D({
  children,
  className = "",
  depth = 14,
  shine = true,
}: Card3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const shineX = useMotionValue(50);
  const shineY = useMotionValue(50);

  const spring = { stiffness: 200, damping: 22 };
  const rotateX = useSpring(
    useTransform(rawY, [-1, 1], [depth, -depth]),
    spring,
  );
  const rotateY = useSpring(
    useTransform(rawX, [-1, 1], [-depth, depth]),
    spring,
  );
  const scale = useSpring(hovering ? 1.03 : 1, { stiffness: 250, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    rawX.set((nx - 0.5) * 2);
    rawY.set((ny - 0.5) * 2);
    shineX.set(nx * 100);
    shineY.set(ny * 100);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    shineX.set(50);
    shineY.set(50);
    setHovering(false);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        scale,
        transformStyle: "preserve-3d",
        perspective: 700,
      }}
      className={`relative cursor-default ${className}`}
    >
      {children}

      {/* Shine overlay */}
      {shine && (
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none overflow-hidden"
          style={{ opacity: hovering ? 1 : 0, transition: "opacity 0.3s" }}
        >
          <motion.div
            className="absolute inset-0"
            style={{
              background: useTransform(
                [shineX, shineY],
                ([sx, sy]) =>
                  `radial-gradient(circle at ${sx}% ${sy}%, rgba(255,255,255,0.07) 0%, transparent 60%)`,
              ),
            }}
          />
        </motion.div>
      )}
    </motion.div>
  );
}
