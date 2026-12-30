/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AboutSection } from './components/AboutSection';
import { ConnectFooter } from './components/ConnectFooter';
import { ContentSection } from './components/ContentSection';
import { Hero } from './components/Hero';
import { KotlinShowcase } from './components/KotlinShowcase';
import { Navbar } from './components/Navbar';
import { SkillsMatrix } from './components/SkillsMatrix';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0F172A] text-[#F8FAFC]">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <SkillsMatrix />
        <KotlinShowcase />
        <ContentSection />
      </main>
      <ConnectFooter />
    </div>
  );
}
