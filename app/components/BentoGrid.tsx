"use client";

import React from "react";

interface BentoCard {
  src: string;
  alt: string;
  span: string;
}

export default function BentoGrid() {
  const cards: BentoCard[] = [
    { src: "/mom6.jpg", alt: "Mom portrait 1", span: "col-span-1" },
    { src: "/mom2.jpeg", alt: "Mom portrait 2", span: "col-span-1" }, // aligned to col-span-1 to keep row math clean (1+1+2 = 4)
    { src: "/mom1.jpeg", alt: "Pink Flowers Bunch", span: "col-span-1 md:col-span-2" },
    { src: "/mom4.jpg", alt: "Cat sticker", span: "col-span-1 md:col-span-2" },
    { src: "/mom5.jpg", alt: "Party Cap", span: "col-span-1" },
    { src: "/mom3.jpg", alt: "Heart Disco Ball", span: "col-span-1" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-5 w-full max-w-5xl mx-auto px-4 py-8">
      {cards.map((card, idx) => (
        <div
          key={idx}
          className={`relative ${card.span} rounded-3xl bg-[#14040d] border border-purple-500/20 overflow-hidden group hover:border-[#F10291]/50 transition-all duration-500 hover:shadow-[0_0_35px_rgba(241,2,145,0.2)] h-[240px] md:h-[320px] flex items-center justify-center`}
        >
          {/* Subtle neon glowing border indicators */}
          <div className="absolute top-0 right-0 w-[1px] h-full bg-gradient-to-b from-transparent via-purple-500/20 to-transparent group-hover:via-[#F10291]/60 transition-all duration-500 z-10" />
          <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-pink-500/20 to-transparent group-hover:via-[#F10291]/60 transition-all duration-500 z-10" />

          {/* Full scale image rendering inside bento cell with no borders or padding */}
          <img
            src={card.src}
            alt={card.alt}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 select-none"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              if (target.src.endsWith(".png") || target.src.includes(".png?")) {
                target.src = target.src.replace(".png", ".jpg");
              } else {
                target.style.display = "none";
              }
            }}
          />
        </div>
      ))}
    </div>
  );
}
