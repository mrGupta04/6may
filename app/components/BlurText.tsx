"use client";
import { useState } from "react";

export default function BlurText({
  text,
  alwaysSharp = false,
}: {
  text: string;
  alwaysSharp?: boolean;
}) {
  const [hovered, setHovered] = useState(false); 

  return (
    <span
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`transition duration-300 ${
        alwaysSharp
          ? "blur-0"
          : hovered
          ? "blur-sm" 
          : "blur-0"    
      }`}
    >
      {text}
    </span>
  );
}