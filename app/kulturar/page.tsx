"use client";

import { useCallback, useState, useEffect } from "react";
// @ts-ignore
import useEmblaCarousel from "embla-carousel-react";
// @ts-ignore
import Autoplay from "embla-carousel-autoplay";
import { ArrowLeft, Layers, Code2, ChevronLeft, ChevronRight } from "lucide-react";
import { SiPython, SiReact, SiUnity } from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";
import { FaPalette } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";

// Importing all images
import loginImg from "../../assets/KulturAR/login.jpg";
import homeImg from "../../assets/KulturAR/Home.jpg";
import sitesImg from "../../assets/KulturAR/sites.jpg";
import siteDetailImg from "../../assets/KulturAR/site_detail.jpg";
import siteArImg from "../../assets/KulturAR/site_ar.jpg";
import festivalImg from "../../assets/KulturAR/festival.jpg";
import festivalArImg from "../../assets/KulturAR/festival_ar.jpg";
import artifactsImg from "../../assets/KulturAR/artifacts.jpg";
import artifactDetailImg from "../../assets/KulturAR/artifact_detail.jpg";
import artifactArImg from "../../assets/KulturAR/artifact_ar.jpg";
import cuisineImg from "../../assets/KulturAR/cuisine.jpg";
import cuisineDetailImg from "../../assets/KulturAR/cuisine_detail.jpg";
import cuisineArImg from "../../assets/KulturAR/cuisine_ar.jpg";
import mapImg from "../../assets/KulturAR/map.jpg";
import translationImg from "../../assets/KulturAR/translation.jpg";
import curatedTrailImg from "../../assets/KulturAR/curated_trail.jpg";
import revolutionTrailImg from "../../assets/KulturAR/revolution_trail.jpg";

export default function KulturarPage() {
  const [plugins] = useState(() => [
    Autoplay({ delay: 1500, stopOnInteraction: false })
  ]);

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" }, plugins);

  // FIX 1: Force Embla to recalculate its dimensions after the Next.js component mounts
  useEffect(() => {
    if (emblaApi) {
      setTimeout(() => {
        emblaApi.reInit();
      }, 100);
    }
  }, [emblaApi]);

  // FIX 2: Safely trigger scroll and safely reset the autoplay plugin
  const scrollPrev = useCallback(() => {
    if (!emblaApi) return;
    emblaApi.scrollPrev();
    emblaApi.plugins()?.autoplay?.reset();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (!emblaApi) return;
    emblaApi.scrollNext();
    emblaApi.plugins()?.autoplay?.reset();
  }, [emblaApi]);

  const slides = [
    { src: loginImg, alt: "KulturAR Login" },
    { src: homeImg, alt: "KulturAR Home" },
    { src: sitesImg, alt: "KulturAR Sites" },
    { src: siteDetailImg, alt: "KulturAR Site Detail" },
    { src: siteArImg, alt: "KulturAR Site AR" },
    { src: festivalImg, alt: "KulturAR Festival" },
    { src: festivalArImg, alt: "KulturAR Festival AR" },
    { src: artifactsImg, alt: "KulturAR Artifacts" },
    { src: artifactDetailImg, alt: "KulturAR Artifact Detail" },
    { src: artifactArImg, alt: "KulturAR Artifact AR" },
    { src: cuisineImg, alt: "KulturAR Cuisine" },
    { src: cuisineDetailImg, alt: "KulturAR Cuisine Detail" },
    { src: cuisineArImg, alt: "KulturAR Cuisine AR" },
    { src: mapImg, alt: "KulturAR Map" },
    { src: translationImg, alt: "KulturAR Translation" },
    { src: curatedTrailImg, alt: "KulturAR Curated Trail" },
    { src: revolutionTrailImg, alt: "KulturAR Revolution Trail" },
  ];

  return (
    <main className="min-h-screen bg-white relative flex flex-col px-6 md:px-12 py-16">
      <div className="w-full max-w-5xl mx-auto">
        
        {/* Back Button */}
        <Link 
          href="/"
          className="inline-flex items-center gap-2 mb-8 text-zinc-600 hover:text-zinc-900 font-semibold transition-colors"
        >
          <ArrowLeft size={20} /> Back to Portfolio
        </Link>

        <span className="text-zinc-400 font-mono text-sm tracking-widest uppercase block mb-2">Featured Project Showcase</span>
        <h1 className="text-5xl md:text-7xl font-black text-zinc-900 tracking-tight mb-8">KulturAR</h1>

        {/* STATIONARY PHONE MOCKUP WITH INNER CAROUSEL */}
        <div className="relative w-full py-16 bg-zinc-50 border border-zinc-200 rounded-[3rem] mb-12 shadow-inner flex justify-center items-center">
          
          {/* Hardware Frame */}
          <div className="relative w-[280px] h-[560px] md:w-[320px] md:h-[640px] bg-black rounded-[45px] p-3 shadow-2xl border-4 border-zinc-800 flex flex-col items-center justify-center z-10">
            
            {/* Phone Speaker / Camera Notch */}
            <div className="absolute top-3 w-28 h-4 bg-zinc-900 rounded-full z-20 flex items-center justify-center shadow-md">
              <div className="w-3 h-3 bg-zinc-950 rounded-full mr-2" />
              <div className="w-10 h-1 bg-zinc-800 rounded-full" />
            </div>

            {/* SCREEN VIEWPORT */}
            <div className="relative w-full h-full rounded-[35px] overflow-hidden bg-zinc-950" ref={emblaRef}>
              <div className="flex h-full">
                {slides.map((slide, index) => (
                  <div key={index} className="relative flex-[0_0_100%] min-w-0 h-full">
                    <Image 
                      src={slide.src} 
                      alt={slide.alt} 
                      fill 
                      className="object-cover" 
                      priority={index === 0} 
                    />
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* FIX 3: Navigation Arrows pumped to z-[100] */}
          <button 
            type="button"
            onClick={scrollPrev}
            className="absolute left-6 md:left-24 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white border border-zinc-200 shadow-xl flex items-center justify-center text-zinc-800 hover:bg-zinc-900 hover:text-white transition-all z-[100] cursor-pointer"
            aria-label="Previous Slide"
          >
            <ChevronLeft size={28} />
          </button>

          <button 
            type="button"
            onClick={scrollNext}
            className="absolute right-6 md:right-24 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white border border-zinc-200 shadow-xl flex items-center justify-center text-zinc-800 hover:bg-zinc-900 hover:text-white transition-all z-[100] cursor-pointer"
            aria-label="Next Slide"
          >
            <ChevronRight size={28} />
          </button>

        </div>

        {/* DETAILS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          <div className="md:col-span-2 space-y-6">
            <h3 className="text-3xl font-bold text-zinc-900 tracking-tight flex items-center gap-2">
              <Layers className="text-zinc-700" size={28} /> Project Description
            </h3>
            <p className="text-zinc-600 text-lg leading-relaxed">
              <strong>KulturAR</strong> is an immersive augmented reality application designed to bridge historical preservation and modern technology. It allows users to dynamically explore cultural landmarks, artifacts, and historical narratives through interactive AR environments.
            </p>
            <p className="text-zinc-600 text-lg leading-relaxed">
              The project focuses on high-performance rendering, responsive user flows, and optimized spatial computing workflows to deliver an engaging educational experience directly to mobile users.
            </p>
          </div>

          <div className="bg-zinc-50 p-8 rounded-[2rem] border border-zinc-200 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold text-zinc-900 mb-6 flex items-center gap-2">
                <Code2 className="text-zinc-700" size={24} /> Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2.5">
                <span className="px-4 py-2 bg-white border border-zinc-200 rounded-full text-zinc-800 font-semibold text-sm shadow-sm flex items-center gap-1.5">
                  <SiUnity className="text-zinc-900" /> Unity Engine
                </span>
                <span className="px-4 py-2 bg-white border border-zinc-200 rounded-full text-zinc-800 font-semibold text-sm shadow-sm flex items-center gap-1.5">
                  <TbBrandCSharp className="text-cyan-600" /> C#
                </span>
                <span className="px-4 py-2 bg-white border border-zinc-200 rounded-full text-zinc-800 font-semibold text-sm shadow-sm flex items-center gap-1.5">
                  <SiPython className="text-blue-600" /> Python
                </span>
                <span className="px-4 py-2 bg-white border border-zinc-200 rounded-full text-zinc-800 font-semibold text-sm shadow-sm flex items-center gap-1.5">
                  <SiReact className="text-cyan-500" /> React
                </span>
                <span className="px-4 py-2 bg-white border border-zinc-200 rounded-full text-zinc-800 font-semibold text-sm shadow-sm flex items-center gap-1.5">
                  <FaPalette className="text-pink-600" /> UI/UX Design
                </span>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-zinc-200">
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block">Status</span>
              <span className="text-sm font-bold text-emerald-600">Completed & Production Ready</span>
            </div>
          </div>

        </div>

      </div>
    </main>
  );
}