import React from 'react';
import { Mail, Github, Linkedin, TrendingUp, Code, BarChart, ChevronDown } from 'lucide-react';

// Define the type of data the component expects
interface ExperienceItemProps {
  role: string;
  company: string;
  date: string;
  points: string[];
}

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-[#d4af37] selection:text-black font-sans">
      
      {/* Navigation - Styled for Fixed Top */}
      <nav className="fixed top-0 w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <div className="text-2xl font-bold tracking-tighter italic text-[#d4af37]">Faith Wangari</div>
          <div className="hidden md:flex space-x-8 text-sm font-medium text-gray-400">
            <a href="#about" className="hover:text-[#d4af37] transition-colors">About</a>
            <a href="#experience" className="hover:text-[#d4af37] transition-colors">Experience</a>
            <a href="#skills" className="hover:text-[#d4af37] transition-colors">Skills</a>
            <a href="#contact" className="hover:text-[#d4af37] transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section - Centered layout with gold accent */}
      <section className="pt-40 pb-20 px-6 text-center">
        <div className="relative inline-block mb-10">
          <div className="w-40 h-40 rounded-full border-4 border-[#d4af37] p-2 shadow-[0_0_30px_rgba(212,175,55,0.3)]">
            <img 
              src="c:\Users\User\OneDrive\Pictures\Screenshot 2026-02-27 182806.png" 
              alt="Faith Wangari" 
              className="rounded-full w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tighter leading-tight">
            Senior Operations <br />
            <span className="text-[#d4af37]"> & Technology Leader</span>
        </h1>
        
        <p className="max-w-3xl mx-auto text-gray-400 text-lg md:text-xl mb-12 leading-relaxed">
            Operations leader with over five years of experience. Expert in scaling operations, data analytics, and full-stack software development to drive regional growth.
        </p>

        <div className="flex flex-wrap justify-center gap-5">
          <a href="mailto:njihiafaith@gmail.com" 
             className="bg-[#d4af37] text-black px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-[#b8962e] transition-all shadow-lg shadow-[#d4af37]/20">
            <Mail size={20} /> Get In Touch
          </a>
          <a href="https://github.com/Wangari-69" target="_blank" rel="noopener noreferrer"
             className="border border-[#d4af37]/30 bg-white/5 px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-white/10 transition-all">
            <Github size={20} /> View GitHub
          </a>
        </div>
      </section>

      {/* Experience Section - Styled timeline */}
      <section id="experience" className="max-w-5xl mx-auto py-24 px-6">
        <h2 className="text-4xl font-bold mb-20 text-center tracking-tight">Professional <span className="text-[#d4af37]">Experience</span></h2>
        <div className="space-y-16 border-l-2 border-[#d4af37]/30 pl-10 relative">
          
          <ExperienceItem 
            role="Head of Mass Market Operations"
            company="Kasha Global Inc."
            date="Nov 2022 - Apr 2025"
            points={[
              "Drove Uganda market entry and expanded operations across 16 Kenyan counties, delivering 30% regional revenue growth",
              "Led a network of over 200 agents, achieving 80% retention through training and engagement",
              "Optimised $200K+ monthly inventory, cutting stock-outs by 35% through predictive demand modelling"
            ]}
          />

          <ExperienceItem 
            role="Junior Data Analyst"
            company="Seven Seas Technologies"
            date="Jan 2019 - Jun 2019"
            points={[
              "Automated KPI reporting with SQL, saving over 20 hours each month",
              "Identified $150K annual cost savings through supplier performance analysis",
              "Built a churn dashboard that reduced attrition by 12%"
            ]}
          />

        </div>
      </section>

      {/* Footer - Social Links */}
      <footer id="contact" className="py-12 border-t border-white/5 text-center text-gray-600 bg-black/30">
        <div className="flex justify-center gap-6 mb-6">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#d4af37] transition-colors"><Linkedin size={24} /></a>
            <a href="https://github.com/Wangari-69" target="_blank" rel="noopener noreferrer" className="hover:text-[#d4af37] transition-colors"><Github size={24} /></a>
            <a href="mailto:njihiafaith@gmail.com" className="hover:text-[#d4af37] transition-colors"><Mail size={24} /></a>
        </div>
        <p className="text-sm">&copy; {new Date().getFullYear()} Faith Wangari Njihia. All rights reserved.</p>
      </footer>
    </div>
  );
}

// Sub-component for Experience items with Styling
function ExperienceItem({ role, company, date, points }: ExperienceItemProps) {
  return (
    <div className="relative">
      {/* Timeline Circle */}
      <div className="absolute -left-[61px] top-1 w-7 h-7 rounded-full bg-[#0a0a0a] border-4 border-[#d4af37] shadow-lg shadow-[#d4af37]/20"></div>
      
      <span className="text-xs font-bold text-[#d4af37] uppercase tracking-widest">{date}</span>
      <h3 className="text-3xl font-extrabold mt-2 text-white">{role}</h3>
      <p className="text-[#d4af37] font-semibold mb-6 italic">{company}</p>
      
      <ul className="space-y-4">
        {points.map((point, index) => (
          <li key={index} className="text-gray-300 text-base flex items-start gap-3 leading-relaxed">
            <span className="text-[#d4af37] mt-1.5 flex-shrink-0">▹</span> {point}
          </li>
        ))}
      </ul>
    </div>
  );
}