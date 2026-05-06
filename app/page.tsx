"use client";

import BlurText from "./components/BlurText";
import MagnetLines from "./components/MagnetLines";
import GeminiBox from "./components/GeminiBox";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center gap-16 px-6 py-10">
      
      {/* 🔹 Blur Text Section */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold">
          <BlurText text="Hover to reveal this text 👀" />
        </h1>
        <p className="text-gray-400">
          Simple interactive UI component
        </p>
      </div>

      {/* 🔹 Magnet Lines Section */}
      <div className="flex justify-center">
        <MagnetLines
          rows={10}
          columns={12}
          containerSize="40vmin"
          lineColor="#ffffff"
          lineWidth="2px"
          lineHeight="30px"
          baseAngle={-10}
        />
      </div>

      {/* 🔹 Gemini Section */}
      <div className="w-full max-w-xl">
        <GeminiBox />
      </div>

    </main>
  );
}