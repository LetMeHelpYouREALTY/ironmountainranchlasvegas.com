"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { REALSCOUT_AGENT_ENCODED_ID } from "@/lib/realscout-config";
import { siteConfig } from "@/lib/site-config";
import HeroBrandPortrait from "@/components/sections/HeroBrandPortrait";

export default function HeroSection() {
  const [currentImage, setCurrentImage] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  
  const images = [
    {
      src: "/images/hero/iron-mountain-ranch.jpg",
      alt: "Iron Mountain Ranch neighborhood street with Mediterranean homes in northwest Las Vegas",
    },
    {
      src: "/images/neighborhoods/iron-mountain-ranch-pool.jpg",
      alt: "Iron Mountain Ranch backyard pool with desert mountain views",
    },
    {
      src: "/images/neighborhoods/luxury-estate.jpg",
      alt: "Luxury Las Vegas estate home with desert landscaping",
    },
  ];

  useEffect(() => {
    // Don't animate if user prefers reduced motion
    if (prefersReducedMotion) return;
    
    const intervalId = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(intervalId);
    // images is a stable constant in this component
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReducedMotion]);

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background Images */}
      <div className="absolute inset-0">
        {images.map((image, index) => (
          <div
            key={image.src}
            className={`absolute inset-0 ${
              prefersReducedMotion 
                ? '' 
                : 'transition-opacity duration-1000'
            } ${
              index === currentImage ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover"
              priority={index === 0}
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/20 to-black/10" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center justify-center h-full px-4 text-center">
        <HeroBrandPortrait size="lg" showByline={false} onDark priority className="mb-6" />
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-3 leading-[1.05] tracking-tight">
          {siteConfig.name}
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-4 font-medium">
          {siteConfig.byline}
        </p>
        <p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl">
          Northwest Las Vegas gated villages, large lots, and Gass Peak views — buying and selling
          with village-by-village expertise.
        </p>

        {/* RealScout Search Widget */}
        <div className="realscout-wrapper mb-4">
          <div
            dangerouslySetInnerHTML={{
              __html: `<realscout-simple-search agent-encoded-id="${REALSCOUT_AGENT_ENCODED_ID}"></realscout-simple-search>`,
            }}
          />
        </div>

        {/* Trust Indicators */}
        <div className="mt-8 flex flex-wrap justify-center gap-6 text-white/90 text-sm">
          <div className="flex items-center gap-2">
            <span className="font-semibold">500+</span>
            <span>Properties Sold</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold">Since 2008</span>
            <span>Licensed</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold">4.9★</span>
            <span>Realtor.com (51 reviews, December 2026)</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div 
        className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 ${
          prefersReducedMotion ? '' : 'animate-bounce'
        }`}
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/50 rounded-full" />
        </div>
      </div>
    </div>
  );
}
