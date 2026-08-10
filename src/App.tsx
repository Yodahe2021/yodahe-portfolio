import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { InteractiveWorkflowDemo } from './components/InteractiveWorkflowDemo';
import { Metrics } from './components/Metrics';
import { TechStack } from './components/TechStack';
import { Methodology } from './components/Methodology';
import { Projects } from './components/Projects';
import { RoiCalculator } from './components/RoiCalculator';
import { RemoteReady } from './components/RemoteReady';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { DeployModal } from './components/DeployModal';
import { HandshakeModal } from './components/HandshakeModal';

export default function App() {
  const [showDeployModal, setShowDeployModal] = useState(false);
  const [showHandshakeModal, setShowHandshakeModal] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-emerald-500 selection:text-white font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Top Header Navbar */}
      <Navbar
        onOpenDeployModal={() => setShowDeployModal(true)}
        onOpenContactModal={() => setShowHandshakeModal(true)}
      />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <Hero
          onOpenDeployModal={() => setShowDeployModal(true)}
          onOpenContactModal={() => setShowHandshakeModal(true)}
        />

        {/* Interactive Live Workflow Simulator Demo */}
        <InteractiveWorkflowDemo />

        {/* Key Metrics Banner */}
        <Metrics />

        {/* Technical Stack Section */}
        <TechStack />

        {/* Development Methodology Framework */}
        <Methodology />

        {/* Selected Deployments & Case Studies */}
        <Projects />

        {/* Interactive ROI & Automation Savings Calculator */}
        <RoiCalculator onOpenContactModal={() => setShowHandshakeModal(true)} />

        {/* Global Remote Readiness */}
        <RemoteReady />

        {/* Frequently Asked Questions */}
        <FaqSection />

        {/* Contact / Project Inquiry Section */}
        <ContactSection onOpenHandshakeModal={() => setShowHandshakeModal(true)} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Global Modals */}
      {showDeployModal && (
        <DeployModal onClose={() => setShowDeployModal(false)} />
      )}

      {showHandshakeModal && (
        <HandshakeModal onClose={() => setShowHandshakeModal(false)} />
      )}
    </div>
  );
}
