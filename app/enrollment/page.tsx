"use client";

import { useCallback, useState, useEffect } from "react";
// @ts-ignore
import useEmblaCarousel from "embla-carousel-react";
// @ts-ignore
import Autoplay from "embla-carousel-autoplay";
import { ArrowLeft, Layers, Code2, ChevronLeft, ChevronRight } from "lucide-react";
import { SiPython, SiDjango, SiMysql } from "react-icons/si";
import Link from "next/link";
import Image from "next/image";

// Importing all images directly from the enrollment_system folder exactly as named
import error404Img from "../../assets/enrollment_system/404.png";
import addStudentImg from "../../assets/enrollment_system/add_student.png";
import addStudent2Img from "../../assets/enrollment_system/add_student2.png";
import enrollBillingImg from "../../assets/enrollment_system/enroll_billiing.png";
import enrollCourseImg from "../../assets/enrollment_system/enroll_course.png";
import enrollEnrollImg from "../../assets/enrollment_system/enroll_enroll.png";
import enrollEvaluateImg from "../../assets/enrollment_system/enroll_evaluate.png";
import loginOfficerImg from "../../assets/enrollment_system/login_offcer.png";
import printCorImg from "../../assets/enrollment_system/print_cor.png";
import registrarDashboardNoDataImg from "../../assets/enrollment_system/registrar_dashboard_nodata.png";
import registrarDashboardImg from "../../assets/enrollment_system/registrar_dashboard.jpg";
import waitlistedImg from "../../assets/enrollment_system/waitlisted.png";

export default function EnrollmentPage() {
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

  // All screenshots loaded logically into the carousel sequence
  const slides = [
    { src: loginOfficerImg, alt: "Officer Login" },
    { src: registrarDashboardImg, alt: "Registrar Dashboard" },
    { src: registrarDashboardNoDataImg, alt: "Registrar Dashboard (Empty State)" },
    { src: addStudentImg, alt: "Add Student Form" },
    { src: addStudent2Img, alt: "Add Student Details" },
    { src: enrollCourseImg, alt: "Course Selection" },
    { src: enrollEvaluateImg, alt: "Evaluation Step" },
    { src: enrollBillingImg, alt: "Billing Overview" },
    { src: enrollEnrollImg, alt: "Enrollment Confirmation" },
    { src: printCorImg, alt: "Print Certificate of Registration" },
    { src: waitlistedImg, alt: "Waitlisted Students" },
    { src: error404Img, alt: "404 Error Page" },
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

        <span className="text-zinc-400 font-mono text-sm tracking-widest uppercase block mb-2">Academic Management</span>
        <h1 className="text-5xl md:text-7xl font-black text-zinc-900 tracking-tight mb-8">Enrollment System</h1>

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
                      className="object-cover object-top" 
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
              A robust, secure web application engineered to handle high-volume student registrations, academic records, billing management, and enrollment workflows seamlessly.
            </p>
            <p className="text-zinc-600 text-lg leading-relaxed">
              Designed with a focus on administrative efficiency, it transforms the traditionally tedious enrollment process into a fast, intuitive digital experience for registrars and enrollment officers. Features include real-time evaluation, waitlist tracking, and automated Certificate of Registration (COR) printing.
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
                  <SiDjango className="text-emerald-700" /> Django Framework
                </span>
                <span className="px-4 py-2 bg-white border border-zinc-200 rounded-full text-zinc-800 font-semibold text-sm shadow-sm flex items-center gap-1.5">
                  <SiMysql className="text-blue-600" /> SQL
                </span>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-zinc-200">
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block">Status</span>
              <span className="text-sm font-bold text-emerald-600">Completed</span>
            </div>
          </div>

        </div>

      </div>
    </main>
  );
}