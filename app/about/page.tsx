"use client";

import HeroSection from "../components/about/HeroSection";
import MiddleSection from "../components/about/middleSection";
import TopSection from "../components/about/topSection";

interface SectionWrapperProps {
  children: React.ReactNode;
  className?: string;
}

function SectionWrapper({ children, className }: SectionWrapperProps) {
  return (
    <div className={`section-wrapper ${className || ''}`} data-wrapper="true">
      {children}
    </div>
  );
}

export default function About() {
  return (
    <main aria-label="About page content">
      <SectionWrapper>
        <HeroSection />
      </SectionWrapper>
       
      <SectionWrapper>
        <TopSection />
      </SectionWrapper>
      
      <SectionWrapper className="middle-section-special">
        <MiddleSection />
      </SectionWrapper>
    </main>
  );
}