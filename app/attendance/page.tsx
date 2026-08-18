"use client";

import { useCallback, useState, useEffect } from "react";
// @ts-ignore
import useEmblaCarousel from "embla-carousel-react";
// @ts-ignore
import Autoplay from "embla-carousel-autoplay";
import { ArrowLeft, Layers, Code2, ChevronLeft, ChevronRight, LayoutTemplate } from "lucide-react";
import { SiPython } from "react-icons/si";
import Link from "next/link";
import Image from "next/image";

// Importing all images directly from the ICI folder
import adminDashboard from "../../assets/ICI/ADMIN_Dashboard.png";
import adminEmployees from "../../assets/ICI/ADMIN_Employees.png";
import adminLogin from "../../assets/ICI/ADMIN_Login.png";
import adminProfile from "../../assets/ICI/ADMIN_Profile.png";
import adminTimeClock from "../../assets/ICI/ADMIN_time Clock.png";
import userHome2 from "../../assets/ICI/USER_Home 2.png";
import userHome from "../../assets/ICI/USER_Home.png";
import userLogin2 from "../../assets/ICI/USER_Login 2.png";
import userProfile from "../../assets/ICI/USER_Profile.png";

export default function AttendancePage() {
  const [plugins] = useState(() => [
    Autoplay({ delay: 2000, stopOnInteraction: false })
  ]);

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" }, plugins);

  useEffect(() => {
    if (emblaApi) {
      setTimeout(() => {
        emblaApi.reInit();
      }, 100);
    }
  }, [emblaApi]);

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

  // All screenshots loaded into the carousel sequence
  const slides = [
    { src: adminLogin, alt: "Admin Login View" },
    { src: adminDashboard, alt: "Admin Dashboard" },
    { src: adminTimeClock, alt: "Admin Time Clock" },
    { src: adminEmployees, alt: "Admin Employees List" },
    { src: adminProfile, alt: "Admin Profile" },
    { src: userLogin2, alt: "User Login View" },
    { src: userHome, alt: "User Home Dashboard" },
    { src: userHome2, alt: "User Home Alternate View" },
    { src: userProfile, alt: "User Profile Details" },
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

        <span className="text-zinc-400 font-mono text-sm tracking-widest uppercase block mb-2">Corporate Workflow</span>
        <h1 className="text-5xl md:text-7xl font-black text-zinc-900 tracking-tight mb-8">Attendance System</h1>

        {/* DESKTOP BROWSER MOCKUP CAROUSEL */}
        <div className="relative w-full py-12 md:py-20 bg-zinc-50 border border-zinc-200 rounded-[3rem] mb-12 shadow-inner flex justify-center items-center px-4 md:px-16 group">
          
          {/* Desktop Browser Frame */}
          <div className="relative w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl border border-zinc-800 bg-zinc-950 z-10">
            
            {/* Fake Mac Window Controls */}
            <div className="h-8 bg-zinc-900 border-b border-zinc-800 flex items-center px-4 gap-2">
              <div className="w-3 h-3 rounded-full bg-zinc-700 group-hover:bg-rose-500 transition-colors duration-500" />
              <div className="w-3 h-3 rounded-full bg-zinc-700 group-hover:bg-amber-500 transition-colors duration-500 delay-75" />
              <div className="w-3 h-3 rounded-full bg-zinc-700 group-hover:bg-emerald-500 transition-colors duration-500 delay-150" />
            </div>

            {/* SCREEN VIEWPORT */}
            <div className="relative w-full aspect-video overflow-hidden bg-zinc-950" ref={emblaRef}>
              <div className="flex h-full">
                {slides.map((slide, index) => (
                  <div key={index} className="relative flex-[0_0_100%] min-w-0 h-full">
                    <Image 
                      src={slide.src} 
                      alt={slide.alt} 
                      fill 
                      className="object-contain" 
                      priority={index === 0} 
                    />
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Navigation Arrows */}
          {slides.length > 1 && (
            <>
              <button 
                type="button"
                onClick={scrollPrev}
                className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white border border-zinc-200 shadow-xl flex items-center justify-center text-zinc-800 hover:bg-zinc-900 hover:text-white transition-all z-50 cursor-pointer"
                aria-label="Previous Slide"
              >
                <ChevronLeft size={28} />
              </button>

              <button 
                type="button"
                onClick={scrollNext}
                className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white border border-zinc-200 shadow-xl flex items-center justify-center text-zinc-800 hover:bg-zinc-900 hover:text-white transition-all z-50 cursor-pointer"
                aria-label="Next Slide"
              >
                <ChevronRight size={28} />
              </button>
            </>
          )}

        </div>

        {/* DETAILS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          <div className="md:col-span-2 space-y-6">
            <h3 className="text-3xl font-bold text-zinc-900 tracking-tight flex items-center gap-2">
              <Layers className="text-zinc-700" size={28} /> Project Description
            </h3>
            <p className="text-zinc-600 text-lg leading-relaxed">
              Developed for <strong>Innovative Controls, Inc.</strong>, this system modernizes corporate attendance tracking by providing a stable, scalable, and automated workflow.
            </p>
            <p className="text-zinc-600 text-lg leading-relaxed">
              The application replaces manual logging with a streamlined digital environment, reducing administrative overhead and ensuring accurate, real-time employee data processing. Built dynamically to run smoothly across platforms.
            </p>
          </div>

          <div className="bg-zinc-50 p-8 rounded-[2rem] border border-zinc-200 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold text-zinc-900 mb-6 flex items-center gap-2">
                <Code2 className="text-zinc-700" size={24} /> Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2.5">
                <span className="px-4 py-2 bg-white border border-zinc-200 rounded-full text-zinc-800 font-semibold text-sm shadow-sm flex items-center gap-1.5">
                  <SiPython className="text-blue-500" /> Python
                </span>
                <span className="px-4 py-2 bg-white border border-zinc-200 rounded-full text-zinc-800 font-semibold text-sm shadow-sm flex items-center gap-1.5">
                  <LayoutTemplate className="text-indigo-500" size={16} /> Flet Framework
                </span>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-zinc-200">
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block">Status</span>
              <span className="text-sm font-bold text-emerald-600">Deployed internally</span>
            </div>
          </div>

        </div>

      </div>
    </main>
  );
}