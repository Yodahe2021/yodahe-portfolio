import React, { useState } from 'react';
import { PROJECTS_DATA } from '../data/projects';
import { Project } from '../types';
import { CaseStudyModal } from './CaseStudyModal';
import { ExternalLink, Filter } from 'lucide-react';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('ALL');

  const filterOptions = ['ALL', 'POWER_PLATFORM', 'CANVAS_APP', 'N8N'];

  const filteredProjects = PROJECTS_DATA.filter((p) => {
    if (activeFilter === 'ALL') return true;
    return p.tags.includes(activeFilter);
  });

  return (
    <section className="py-20 max-w-[1040px] mx-auto px-6" id="projects">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-4">
        <div>
          <h2 className="font-headline text-2xl sm:text-3xl font-semibold text-white uppercase tracking-tighter mb-2">
            Selected_Deployments
          </h2>
          <p className="text-[#8A96AB] text-sm sm:text-base">
            Production-tested workflows currently operating in live corporate environments.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex items-center gap-2 bg-[#0a0e16] p-1.5 rounded-lg border border-[#223052]">
          <Filter size={14} className="text-[#8A96AB] ml-2" />
          <div className="flex gap-1">
            {filterOptions.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-3 py-1 rounded font-mono-tech text-[10px] uppercase transition-colors cursor-pointer ${
                  activeFilter === f
                    ? 'bg-[#00ff9d] text-[#007143] font-bold'
                    : 'text-[#8A96AB] hover:text-white'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="glass-card rounded-xl overflow-hidden flex flex-col group hover:-translate-y-1 transition-all border border-[#223052]"
          >
            {/* Image Container with Zoom */}
            <div className="relative h-48 overflow-hidden bg-[#0a0e16]">
              <div className="absolute top-3 left-3 z-10 flex gap-2">
                {project.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="bg-[#10131b]/90 backdrop-blur-md border border-[#00ff9d]/30 text-[#00ff9d] px-2 py-0.5 rounded font-mono-tech text-[10px]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <img
                src={project.image}
                alt={project.imageAlt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#10131b] via-transparent to-transparent opacity-80" />
            </div>

            {/* Content Container */}
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-headline text-lg font-bold text-white group-hover:text-[#00ff9d] transition-colors">
                    {project.title}
                  </h3>
                  <span className="font-mono-tech text-[10px] text-[#3DDC97] px-2 py-0.5 rounded bg-[#3DDC97]/10 border border-[#3DDC97]/20">
                    {project.status}
                  </span>
                </div>

                <div className="space-y-3 font-['IBM_Plex_Sans'] text-xs text-[#8A96AB] mt-3">
                  <div>
                    <span className="font-mono-tech text-[10px] text-[#00e38b] block mb-0.5">//PROBLEM</span>
                    <p className="line-clamp-2">{project.problem}</p>
                  </div>

                  <div>
                    <span className="font-mono-tech text-[10px] text-[#3DDC97] block mb-0.5">//OUTCOME</span>
                    <p className="line-clamp-2 text-[#e0e2ed]">{project.outcome}</p>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-[#223052]/50">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="w-full bg-[#121B31] hover:bg-[#00ff9d] hover:text-[#007143] text-[#00ff9d] py-2.5 rounded-lg font-mono-tech text-xs uppercase font-bold tracking-widest transition-all flex items-center justify-center gap-2 cursor-pointer border border-[#00ff9d]/30 hover:border-[#00ff9d]"
                >
                  <span>Case_Study</span>
                  <ExternalLink size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Case Study Modal */}
      {selectedProject && (
        <CaseStudyModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
};
