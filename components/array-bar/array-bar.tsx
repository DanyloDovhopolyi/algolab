"use client";

import { motion } from "framer-motion";
import type { ArrayElement } from "@/lib/types";

interface ArrayBarProps {
  element: ArrayElement;
  maxValue: number;
  width: number;
}

export function ArrayBar({ element, maxValue, width }: ArrayBarProps) {
  const height = (element.value / maxValue) * 100;

  const getBarColor = () => {
    if (element.isSorted) return "bg-green-500";
    if (element.isPivot) return "bg-yellow-500";
    if (element.isComparing) return "bg-blue-500";
    if (element.isActive) return "bg-red-500";
    return "bg-gray-400";
  };

  return (
    <motion.div
      className="flex flex-col items-center gap-1"
      style={{ width: `${width}%` }}
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        className={`${getBarColor()} rounded-t transition-colors duration-200 w-full flex items-end justify-center`}
        style={{
          height: `${height}%`,
          minHeight: "20px",
        }}
        layout
        animate={{
          height: `${height}%`,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 30,
        }}
      >
        <span className="text-white text-xs font-medium p-1">
          {element.value}
        </span>
      </motion.div>
    </motion.div>
  );
}
