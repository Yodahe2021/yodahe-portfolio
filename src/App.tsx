import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Metrics } from './components/Metrics';
import { TechStack } from './components/TechStack';
import { Methodology } from './components/Methodology';
import { Projects } from './components/Projects';
import { RemoteReady } from './components/RemoteReady';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { DeployModal } from './components/DeployModal';

export default function App() {
  const [showDeployModal, setShowDeployModal] = useState(false);

  return (
    <div className="min-h-screen bg-[#05080F] text-[#e0e2ed] selection:bg-[#00ff9d] selection:text-[#00391f] font-['IBM_Plex_Sans',sans-serif]">
      {/* Top Header Navbar */}
      <Navbar onOpenDeployModal={() => setShowDeployModal(true)} />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <Hero onOpenDeployModal={() => setShowDeployModal(true)} />

        {/* Key Metrics Banner */}
        <Metrics />

        {/* Technical Stack Section */}
        <TechStack />

        {/* Development Methodology Pipeline */}
        <Methodology />

        {/* Selected Deployments & Case Studies */}
        <Projects />

        {/* Global Remote Readiness */}
        <RemoteReady />

        {/* Contact / Initiate Handshake Section */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Global Deploy Modal */}
      {showDeployModal && (
        <DeployModal onClose={() => setShowDeployModal(false)} />
      )}
    </div>
  );
}
