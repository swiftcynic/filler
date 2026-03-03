"use client";

import Header from "@/layout/header";
import Image from "next/image";
import { useState } from "react";
import { Vortex } from "../components/ui/vortex";

export default function Home() {

  const [playerAScore, setPlayerAScore] = useState(1);
  const [playerBScore, setPlayerBScore] = useState(1);

  return (
    <Vortex
      backgroundColor="black"
      rangeY={800}
      particleCount={100}
      baseHue={220}
      baseSpeed={0.01}
      className="flex items-center flex-col justify-center w-screen h-screen"
    >
      <div className="w-full min-h-screen flex items-center justify-center font-sans">
        <main className="flex w-full h-full flex-col items-center justify-between py-32">
          <Header players={[{ name: 'Red Team', score: playerAScore }, { name: 'Blue Team', score: playerBScore }]} />
        </main>
      </div>
    </Vortex>
  );
}
