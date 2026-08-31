"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin, FaFacebook, FaPalette, FaVideo, FaLaptopCode, FaCss3Alt } from "react-icons/fa";
import { SiPython, SiDjango, SiReact, SiUnity, SiHtml5, SiJavascript, SiPhp, SiLaravel, SiMysql } from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";
import Image from "next/image";
import Link from "next/link";
import myPortrait from "../assets/harold.png";

// FIX: Correctly import the cover images here instead of using raw strings
import kulturarCover from "../assets/KulturAR/KULTURAR.jpg"; 
import attendanceCover from "../assets/ICI/ADMIN_Login.png";
import enrollmentCover from "../assets/enrollment_system/login_offcer.png";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

export default function Portfolio() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // 1. Hero Animations
    const tl = gsap.timeline();
    tl.from("header", { y: -30, opacity: 0, duration: 1.5, ease: "expo.out" });
    tl.from(".huge-text", { y: 150, opacity: 0, duration: 1.5, stagger: 0.2, ease: "expo.out" }, "-=1");
    tl.from(".portrait-area", { scale: 0.9, y: 50, opacity: 0, duration: 2, ease: "power4.out" }, "-=1.2");
    tl.from(".ui-element", { y: 40, opacity: 0, duration: 1.2, stagger: 0.1, ease: "expo.out" }, "-=1.5");

    // 2. Section Headers
    gsap.utils.toArray<HTMLElement>(".section-header").forEach((header) => {
      gsap.fromTo(header, 
        { y: 60, opacity: 0 },
        { scrollTrigger: { trigger: header, start: "top 85%" }, y: 0, opacity: 1, duration: 1.2, ease: "expo.out" }
      );
    });

    // 3. Skills Animation
    gsap.fromTo(".skill-pill", 
      { scale: 0.5, opacity: 0, y: 40 },
      { scrollTrigger: { trigger: "#skills", start: "top 75%" }, scale: 1, opacity: 1, y: 0, duration: 1, stagger: 0.05, ease: "expo.out" }
    );

    // 4. Timeline Animation
    gsap.fromTo(".timeline-item", 
      { x: -60, opacity: 0 }, 
      { scrollTrigger: { trigger: "#education-experience", start: "top 75%" }, x: 0, opacity: 1, duration: 1.2, stagger: 0.2, ease: "expo.out" }
    );

    // 5. Training Animation
    gsap.fromTo(".training-card", 
      { y: 80, opacity: 0 }, 
      { scrollTrigger: { trigger: "#training", start: "top 75%" }, y: 0, opacity: 1, duration: 1.2, stagger: 0.15, ease: "expo.out" }
    );

    // 6. Projects Animation
    gsap.fromTo(".project-card", 
      { y: 120, scale: 0.95, opacity: 0 }, 
      { scrollTrigger: { trigger: "#projects", start: "top 80%" }, y: 0, scale: 1, opacity: 1, duration: 1.5, stagger: 0.15, ease: "expo.out" }
    );

    // 7. Contact Animation
    gsap.fromTo(".contact-anim", 
      { y: 60, opacity: 0 }, 
      { scrollTrigger: { trigger: "#contact", start: "top 85%" }, y: 0, opacity: 1, duration: 1.2, stagger: 0.15, ease: "expo.out" }
    );

    setTimeout(() => { ScrollTrigger.refresh(); }, 500);
  }, { scope: container });

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault(); 
    gsap.to(window, { duration: 1.5, scrollTo: { y: target, offsetY: 0 }, ease: "expo.inOut" });
  };

  const techSkills = [
    { name: "Python", icon: <SiPython /> },
    { name: "Django", icon: <SiDjango /> },
    { name: "React Native", icon: <SiReact /> },
    { name: "Unity", icon: <SiUnity /> },
    { name: "HTML", icon: <SiHtml5 /> },
    { name: "CSS", icon: <FaCss3Alt /> },          
    { name: "JavaScript", icon: <SiJavascript /> },
    { name: "PHP", icon: <SiPhp /> },
    { name: "C#", icon: <TbBrandCSharp /> },       
    { name: "SQL", icon: <SiMysql /> },
    { name: "Laravel", icon: <SiLaravel /> },
    { name: "Web Development", icon: <FaLaptopCode /> },
    { name: "Graphic Design", icon: <FaPalette /> },
    { name: "Video & Image Editing", icon: <FaVideo /> },
  ];

  return (
    <main ref={container} className="min-h-screen bg-white relative overflow-hidden flex flex-col">
      
      {/* HEADER */}
      <header className="fixed top-0 left-0 w-full flex justify-between items-center px-6 md:px-12 py-6 z-50 bg-white/80 backdrop-blur-lg border-b border-zinc-200/50">
        <div className="flex items-center gap-3 border border-zinc-200 rounded-full px-5 py-2.5 shadow-sm bg-white">
          <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" />
          <span className="text-sm font-semibold text-zinc-800">Available for New Project</span>
        </div>
        <nav className="hidden xl:flex items-center gap-8 font-medium text-zinc-900 text-[14px]">
          <a href="#skills" onClick={(e) => handleNavClick(e, "#skills")} className="hover:text-zinc-500 transition-colors">Skills</a>
          <a href="#education-experience" onClick={(e) => handleNavClick(e, "#education-experience")} className="hover:text-zinc-500 transition-colors">Edu & Exp</a>
          <a href="#training" onClick={(e) => handleNavClick(e, "#training")} className="hover:text-zinc-500 transition-colors">Training & Certs</a>
          <a href="#projects" onClick={(e) => handleNavClick(e, "#projects")} className="hover:text-zinc-500 transition-colors">Projects</a>
          <a href="#contact" onClick={(e) => handleNavClick(e, "#contact")} className="hover:text-zinc-500 transition-colors">Contact</a>
        </nav>
        <a href="#contact" onClick={(e) => handleNavClick(e, "#contact")} className="flex items-center gap-2 bg-zinc-900 text-white px-7 py-3 rounded-full font-medium hover:bg-zinc-800 transition-all shadow-md hover:shadow-lg cursor-pointer">
          Let's Talk <ArrowUpRight size={18} />
        </a>
      </header>

      {/* HERO SECTION */}
      <section id="home" className="relative flex flex-col items-center justify-start pt-48 md:pt-60 min-h-[90vh]">
        <div className="absolute top-32 md:top-56 w-full flex justify-center gap-4 md:gap-8 text-[18vw] md:text-[14vw] font-black leading-none tracking-tighter z-0 pointer-events-none whitespace-nowrap px-4">
          <span className="huge-text text-transparent" style={{ WebkitTextStroke: '3px #18181b' }}>HAROLD</span>
          <span className="huge-text text-zinc-900">VONN</span>
        </div>
        <div className="portrait-area z-10 mt-24 md:mt-32 w-[300px] md:w-[450px] h-[400px] md:h-[600px] relative flex items-end justify-center">
           <Image 
             src={myPortrait} 
             alt="Harold Vonn" 
             fill
             className="object-contain object-bottom grayscale hover:grayscale-0 transition-all duration-700 cursor-pointer"
             priority
           />
        </div>
        <div className="ui-element absolute bottom-8 left-6 md:bottom-16 md:left-12 max-w-[280px] z-20 bg-white/50 backdrop-blur-md p-4 rounded-2xl md:bg-transparent md:backdrop-blur-none md:p-0">
          <h1 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-3 leading-tight">IT Specialist &<br/>Developer</h1>
          <p className="text-zinc-500 text-sm md:text-base leading-relaxed mb-6 font-medium">Designing digital environments and automated workflows that are stable, scalable, and conversion focused.</p>
          <a href="#contact" onClick={(e) => handleNavClick(e, "#contact")} className="inline-flex items-center gap-2 bg-zinc-900 text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-zinc-800 transition-all cursor-pointer">Let's collaborate <ArrowUpRight size={16} /></a>
        </div>
        <div className="ui-element absolute bottom-8 right-6 md:bottom-16 md:right-12 flex flex-col gap-3 z-20">
          <a href="https://github.com/ultra066?tab=repositories" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-6 py-3 bg-white border border-zinc-200 rounded-full hover:bg-zinc-50 transition-colors shadow-sm text-sm font-semibold text-zinc-700 w-40">
            <FaGithub size={18} className="text-zinc-900" /> GitHub
          </a>
          <a href="https://www.linkedin.com/in/harold-vonn-ultra-904045423/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-6 py-3 bg-white border border-zinc-200 rounded-full hover:bg-zinc-50 transition-colors shadow-sm text-sm font-semibold text-zinc-700 w-40">
            <FaLinkedin size={18} className="text-zinc-900" /> LinkedIn
          </a>
          <a href="https://www.facebook.com/Vonnzxc/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-6 py-3 bg-white border border-zinc-200 rounded-full hover:bg-zinc-50 transition-colors shadow-sm text-sm font-semibold text-zinc-700 w-40">
            <FaFacebook size={18} className="text-zinc-900" /> Facebook
          </a>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="w-full min-h-screen px-6 md:px-12 bg-zinc-50 flex flex-col items-center justify-center">
        <div className="w-full max-w-6xl flex flex-col items-center text-center">
          <h2 className="section-header text-5xl md:text-7xl font-black text-zinc-900 tracking-tight mb-6">Technical Arsenal.</h2>
          <p className="text-zinc-500 font-medium max-w-2xl text-lg mb-16">
            The languages, frameworks, and tools I use to build scalable digital experiences, pulled directly from my professional stack.
          </p>
          
          <div className="flex flex-wrap justify-center gap-5">
            {techSkills.map((skill, index) => (
              <div 
                key={index} 
                className="skill-pill flex items-center gap-3 px-8 py-5 bg-white border border-zinc-200 rounded-full text-zinc-800 font-bold text-xl hover:bg-zinc-900 hover:text-white hover:border-zinc-900 transition-all duration-300 cursor-default shadow-sm hover:shadow-lg"
              >
                <span className="text-2xl">{skill.icon}</span>
                {skill.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EDU & EXP SECTION */}
      <section id="education-experience" className="w-full px-6 md:px-12 py-24 md:py-32 bg-white flex flex-col items-center border-t border-zinc-100">
        <div className="w-full max-w-5xl">
          <h2 className="section-header text-5xl md:text-7xl font-black text-zinc-900 tracking-tight mb-16">Edu & Exp.</h2>
          
          <div className="border-l-2 border-zinc-100 pl-8 md:pl-12 space-y-16 ml-4">
            <div className="timeline-item relative">
              <div className="absolute -left-[41px] md:-left-[57px] top-1 w-5 h-5 bg-zinc-900 rounded-full border-4 border-white shadow-sm" />
              <span className="text-zinc-500 font-mono text-sm tracking-wide">July 2025 — Sept 2025</span>
              <h3 className="text-3xl font-bold text-zinc-900 mt-2 mb-1">IT Specialist Intern</h3>
              <p className="text-xl text-zinc-500">Innovative Controls, Inc.</p>
              <span className="inline-block mt-4 px-3 py-1 bg-zinc-100 text-zinc-800 rounded-md text-xs font-bold uppercase tracking-wider">Professional</span>
            </div>

            <div className="timeline-item relative">
              <div className="absolute -left-[41px] md:-left-[57px] top-1 w-5 h-5 bg-zinc-300 rounded-full border-4 border-white shadow-sm" />
              <span className="text-zinc-500 font-mono text-sm tracking-wide">2022 — Present</span>
              <h3 className="text-3xl font-bold text-zinc-900 mt-2 mb-1">Bachelor of Science in Computer Science</h3>
              <p className="text-xl text-zinc-500">Cavite State University</p>
              <span className="inline-block mt-4 px-3 py-1 bg-yellow-100 text-yellow-800 rounded-md text-xs font-bold uppercase tracking-wider">Cum Laude</span>
            </div>

            <div className="timeline-item relative">
              <div className="absolute -left-[41px] md:-left-[57px] top-1 w-5 h-5 bg-zinc-300 rounded-full border-4 border-white shadow-sm" />
              <span className="text-zinc-500 font-mono text-sm tracking-wide">2019 — 2021</span>
              <h3 className="text-3xl font-bold text-zinc-900 mt-2 mb-1">Science, Technology, Engineering, and Mathematics</h3>
              <p className="text-xl text-zinc-500">Paliparan III Senior High School</p>
              <span className="inline-block mt-4 px-3 py-1 bg-zinc-100 text-zinc-600 rounded-md text-xs font-bold uppercase tracking-wider">With High Honor</span>
            </div>
          </div>
        </div>
      </section>

      {/* TRAINING SECTION */}
      <section id="training" className="w-full px-6 md:px-12 py-24 md:py-32 bg-zinc-50 flex flex-col items-center">
        <div className="w-full max-w-6xl">
          <h2 className="section-header text-5xl md:text-7xl font-black text-zinc-900 tracking-tight mb-16 text-center">Credentials.</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="training-card bg-white p-8 rounded-3xl border border-zinc-200 hover:shadow-xl hover:border-zinc-300 transition-all duration-300 flex flex-col justify-between min-h-[220px]">
              <div>
                <span className="text-zinc-400 font-mono text-sm">2026</span>
                <p className="text-cyan-600 font-bold text-sm mt-1 uppercase tracking-wide">CISCO Academy</p>
              </div>
              <h3 className="text-2xl font-bold text-zinc-900 leading-tight">Security Operations & Defense Analyst</h3>
            </div>

            <div className="training-card bg-white p-8 rounded-3xl border border-zinc-200 hover:shadow-xl hover:border-zinc-300 transition-all duration-300 flex flex-col justify-between min-h-[220px]">
              <div>
                <span className="text-zinc-400 font-mono text-sm">2026</span>
                <p className="text-cyan-600 font-bold text-sm mt-1 uppercase tracking-wide">CISCO Academy</p>
              </div>
              <h3 className="text-2xl font-bold text-zinc-900 leading-tight">Cybersecurity Defense Analyst</h3>
            </div>

            <div className="training-card bg-white p-8 rounded-3xl border border-zinc-200 hover:shadow-xl hover:border-zinc-300 transition-all duration-300 flex flex-col justify-between min-h-[220px]">
              <div>
                <span className="text-zinc-400 font-mono text-sm">2026</span>
                <p className="text-cyan-600 font-bold text-sm mt-1 uppercase tracking-wide">CISCO Academy</p>
              </div>
              <h3 className="text-2xl font-bold text-zinc-900 leading-tight">Python Essentials</h3>
            </div>

            <div className="training-card bg-white p-8 rounded-3xl border border-zinc-200 hover:shadow-xl hover:border-zinc-300 transition-all duration-300 flex flex-col justify-between min-h-[220px]">
              <div>
                <span className="text-zinc-400 font-mono text-sm">July 2025</span>
                <p className="text-emerald-600 font-bold text-sm mt-1 uppercase tracking-wide">FreeCodeCamp</p>
              </div>
              <h3 className="text-2xl font-bold text-zinc-900 leading-tight">Responsive Web Design</h3>
            </div>

            <div className="training-card bg-white p-8 rounded-3xl border border-zinc-200 hover:shadow-xl hover:border-zinc-300 transition-all duration-300 flex flex-col justify-between min-h-[220px]">
              <div>
                <span className="text-zinc-400 font-mono text-sm">March 2019</span>
                <p className="text-amber-600 font-bold text-sm mt-1 uppercase tracking-wide">TESDA</p>
              </div>
              <h3 className="text-2xl font-bold text-zinc-900 leading-tight">National Certificate II</h3>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="w-full px-6 md:px-12 py-24 md:py-32 bg-white flex flex-col items-center">
        <div className="w-full max-w-6xl">
          <h2 className="section-header text-5xl md:text-7xl font-black text-zinc-900 tracking-tight mb-16">Selected Works.</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* 1. KulturAR (Feature Projects) */}
            <Link 
              href="/kulturar"
              className="project-card md:col-span-2 relative overflow-hidden text-white rounded-[2.5rem] p-10 md:p-16 flex flex-col md:flex-row justify-between md:items-end group cursor-pointer shadow-xl block min-h-[400px]"
            >
              {/* FIX: Use the imported variable `kulturarCover` */}
              <Image src={kulturarCover} alt="KulturAR Project" fill className="object-cover transition-transform duration-700 group-hover:scale-105 z-0" />
              <div className="absolute inset-0 bg-zinc-950/60 group-hover:bg-zinc-950/40 transition-colors duration-500 z-10" />

              <div className="mb-8 md:mb-0 relative z-20">
                <span className="text-zinc-300 font-mono text-lg block mb-4">01 // Feature</span>
                <h3 className="text-5xl md:text-7xl font-black tracking-tight">KulturAR</h3>
              </div>
              <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center group-hover:bg-white group-hover:text-zinc-950 transition-all duration-300 relative z-20">
                <ArrowUpRight size={32} />
              </div>
            </Link>

            {/* 2. Attendance System */}
            <Link 
              href="/attendance"
              className="project-card relative overflow-hidden text-white rounded-[2.5rem] p-10 flex flex-col justify-between min-h-[350px] group cursor-pointer shadow-lg block"
            >
              {/* FIX: Use the imported variable `attendanceCover` */}
              <Image src={attendanceCover} alt="Attendance System" fill className="object-cover transition-transform duration-700 group-hover:scale-105 z-0" />
              <div className="absolute inset-0 bg-zinc-950/70 group-hover:bg-zinc-950/50 transition-colors duration-500 z-10" />

              <div className="flex justify-between items-start relative z-20">
                <span className="text-zinc-300 font-mono">02</span>
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center shadow-sm group-hover:bg-white group-hover:text-zinc-900 transition-all duration-300">
                  <ArrowUpRight size={24} />
                </div>
              </div>
              <div className="relative z-20">
                <h3 className="text-3xl font-bold mb-2">Attendance System</h3>
                <p className="text-zinc-300 font-medium">Innovative Controls, Inc.</p>
              </div>
            </Link>

            {/* 3. Enrollment System */}
            <Link 
              href="/enrollment"
              className="project-card relative overflow-hidden text-white rounded-[2.5rem] p-10 flex flex-col justify-between min-h-[350px] group cursor-pointer shadow-lg block"
            >
              {/* FIX: Use the imported variable `enrollmentCover` */}
              <Image src={enrollmentCover} alt="Enrollment System" fill className="object-cover transition-transform duration-700 group-hover:scale-105 z-0" />
              <div className="absolute inset-0 bg-zinc-950/70 group-hover:bg-zinc-950/50 transition-colors duration-500 z-10" />

              <div className="flex justify-between items-start relative z-20">
                <span className="text-zinc-300 font-mono">03</span>
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center shadow-sm group-hover:bg-white group-hover:text-zinc-900 transition-all duration-300">
                  <ArrowUpRight size={24} />
                </div>
              </div>
              <div className="relative z-20">
                <h3 className="text-3xl font-bold mb-2">Enrollment System</h3>
                <p className="text-zinc-300 font-medium">Academic Management Workflow</p>
              </div>
            </Link>

          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="w-full px-6 md:px-12 py-24 md:py-32 bg-zinc-950 text-white flex flex-col items-center">
        <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-16">
          
          <div className="flex flex-col justify-between">
            <div>
              <h2 className="section-header text-5xl md:text-7xl font-black tracking-tight mb-6">Let's connect.</h2>
              <p className="text-zinc-400 text-lg mb-12 max-w-md contact-anim">
                Whether you have a question, a project in mind, or just want to say hi, my inbox is always open.
              </p>
            </div>
            <div className="space-y-6 contact-anim">
              <div className="flex items-center gap-4">
                <Mail className="text-zinc-500" />
                <span className="text-xl font-medium">vonnultra@gmail.com</span>
              </div>
               <div className="flex items-center gap-4">
                <Phone className="text-zinc-500" />
                <span className="text-xl font-medium">09772536556</span>
              </div>
               <div className="flex items-center gap-4">
                <MapPin className="text-zinc-500" />
                <span className="text-xl font-medium">Mabuhay City, Paliparan III</span>
              </div>
            </div>
          </div>

          <div className="bg-zinc-900 p-8 md:p-12 rounded-[2.5rem] contact-anim border border-zinc-800 shadow-2xl">
            <form className="flex flex-col gap-6">
              <input type="text" placeholder="Your Name" className="w-full bg-transparent border-b border-zinc-700 py-4 text-white focus:outline-none focus:border-white transition-colors placeholder:text-zinc-500" />
              <input type="email" placeholder="Email Address" className="w-full bg-transparent border-b border-zinc-700 py-4 text-white focus:outline-none focus:border-white transition-colors placeholder:text-zinc-500" />
              <textarea placeholder="Your Message" rows={4} className="w-full bg-transparent border-b border-zinc-700 py-4 text-white focus:outline-none focus:border-white transition-colors placeholder:text-zinc-500 resize-none" />
              <button type="button" className="mt-8 bg-white text-zinc-950 font-bold py-4 rounded-full flex justify-center items-center gap-2 hover:bg-zinc-200 transition-colors">
                Send Message <ArrowUpRight size={20} />
              </button>
            </form>
          </div>

        </div>
      </section>

    </main>
  );
}