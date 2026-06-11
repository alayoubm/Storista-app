"use client";

import { useMemo } from "react";

interface Star {
  id: number;
  top: string;
  left: string;
  size: number;
  duration: string;
  delay: string;
  type: "twinkle" | "twinkle-slow";
}

export default function StarField() {
  const stars = useMemo<Star[]>(() => {
    const seed = [
      [7, 14], [23, 88], [41, 35], [15, 62], [67, 9],
      [80, 47], [55, 73], [92, 28], [33, 91], [74, 55],
      [19, 40], [88, 18], [48, 82], [62, 3], [5, 79],
      [37, 66], [95, 83], [28, 22], [71, 96], [13, 51],
      [58, 38], [84, 70], [46, 15], [22, 97], [76, 44],
      [39, 7], [11, 58], [90, 32], [53, 85], [66, 20],
      [31, 75], [78, 61], [44, 48], [9, 30], [86, 93],
      [60, 12], [25, 68], [97, 55], [17, 89], [70, 36],
      [42, 5], [83, 78], [35, 52], [64, 26], [8, 43],
      [51, 98], [79, 17], [26, 84], [93, 65], [57, 31],
    ];

    return seed.map(([top, left], i) => ({
      id: i,
      top: `${top}%`,
      left: `${left}%`,
      size: [1, 1.5, 2, 1, 2.5][i % 5],
      duration: `${2.5 + (i % 4) * 0.8}s`,
      delay: `${(i % 7) * 0.4}s`,
      type: i % 3 === 0 ? "twinkle-slow" : "twinkle",
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {stars.map((star) => (
        <div
          key={star.id}
          className={`star star-${star.type}`}
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDuration: star.duration,
            animationDelay: star.delay,
          }}
        />
      ))}
    </div>
  );
}
