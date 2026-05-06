"use client";

import { useRef, useEffect, CSSProperties } from "react";

interface MagnetLinesProps {
  rows?: number;
  columns?: number;
  containerSize?: string;
  lineColor?: string;
  lineWidth?: string;
  lineHeight?: string;
  baseAngle?: number;
  className?: string;
  style?: CSSProperties;
}

export default function MagnetLines({
  rows = 9,
  columns = 9,
  containerSize = "80vmin",
  lineColor = "#efefef",
  lineWidth = "2px",
  lineHeight = "30px",
  baseAngle = -10,
  className = "",
  style = {},
}: MagnetLinesProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const items = container.querySelectorAll<HTMLSpanElement>("span");

    const onPointerMove = (pointer: { x: number; y: number }) => {
      items.forEach((item) => {
        const rect = item.getBoundingClientRect();

        const centerX = rect.x + rect.width / 2;
        const centerY = rect.y + rect.height / 2;

        const dx = pointer.x - centerX;
        const dy = pointer.y - centerY;

        const distance = Math.sqrt(dx * dx + dy * dy) || 1;

        const angle =
          ((Math.acos(dx / distance) * 180) / Math.PI) *
          (pointer.y > centerY ? 1 : -1);

        item.style.transform = `rotate(${angle}deg)`;
      });
    };

    const handlePointerMove = (e: PointerEvent) => {
      onPointerMove({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("pointermove", handlePointerMove);

    // Initial center alignment
    if (items.length) {
      const middle = items[Math.floor(items.length / 2)];
      const rect = middle.getBoundingClientRect();

      onPointerMove({
        x: rect.x + rect.width / 2,
        y: rect.y + rect.height / 2,
      });
    }

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, [rows, columns]);

  const total = rows * columns;

  return (
    <div
      ref={containerRef}
      className={`grid place-items-center ${className}`}
      style={{
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
        gridTemplateRows: `repeat(${rows}, 1fr)`,
        width: containerSize,
        height: containerSize,
        ...style,
      }}
    >
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          className="block rounded-full transition-transform duration-150 ease-out will-change-transform"
          style={{
            transform: `rotate(${baseAngle}deg)`,
            backgroundColor: lineColor,
            width: lineWidth,
            height: lineHeight,
          }}
        />
      ))}
    </div>
  );
}