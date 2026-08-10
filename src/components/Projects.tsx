import React, { useState } from 'react';
import { PROJECTS_DATA } from '../data/projects';
import { Project } from '../types';
import { CaseStudyModal } from './CaseStudyModal';
import { ExternalLink, Filter, Sparkles, CheckCircle2, ArrowRight, FolderKanban, Clock } from 'lucide-react';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('ALL');

  const filterOptions = ['ALL', 'Power Platform', 'n8n & Webhooks', 'Canvas Apps', 'Full-Stack Automation'];

  const filteredProjects = PROJECTS_DATA.filter((p) => {
    if (activeFilter === 'ALL') return true;
    return p.category === activeFilter || p.tags.includes(activeFilter);
  });

  return (
    <section className="py-20 bg-white border-b border-slate-200" id="projects">
      <div className="max-w-[1140px] mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 border border-emerald-200 rounded-full mb-3">
              <FolderKanban size={14} className="text-emerald-600" />
              <span className="text-xs font-semibold text-emerald-800 uppercase tracking-wider">
                Production Deployments & Case Studies
              </span>
            </div>
            <h2 className="font-headline text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-2">
              Real Workflows. Real Measured Impact.
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-xl">
              Proven automation platforms running in live corporate environments, eliminating administrative overhead and human error.
            </p>
          </div>

          {/* Filter Bar */}
          <div className="flex items-center gap-1.5 bg-slate-50 p-1.5 rounded-xl border border-slate-200 shadow-xs overflow-x-auto max-w-full">
            <Filter size={14} className="text-slate-400 ml-2 shrink-0" />
            <div className="flex gap-1">
              {filterOptions.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    activeFilter === f
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-md hover:border-emerald-500 transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Image Header with Tags */}
                <div className="relative h-56 overflow-hidden bg-slate-100">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent" />

                  {/* Badges on image */}
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className="bg-white/90 backdrop-blur-md text-emerald-800 font-mono-tech text-[10px] font-bold px-2.5 py-1 rounded-md shadow-xs">
                      {project.category}
                    </span>
                    <span className="bg-slate-900/80 backdrop-blur-md text-slate-100 font-mono-tech text-[10px] font-semibold px-2.5 py-1 rounded-md">
                      {project.status}
                    </span>
                  </div>

                  {/* Title overlay at bottom of image */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="font-headline text-lg sm:text-xl font-bold leading-tight drop-shadow-sm group-hover:text-emerald-300 transition-colors">
                      {project.title}
                    </h3>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6 space-y-4">
                  {/* Summary */}
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {project.summary}
                  </p>

                  {/* Before vs After Impact Box */}
                  <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/80 space-y-2 text-xs">
                    <div className="flex items-start gap-2">
                      <span className="font-mono-tech text-[10px] font-bold text-red-600 bg-red-50 border border-red-200 px-1.5 py-0.5 rounded shrink-0 uppercase">
                        Before
                      </span>
                      <span className="text-slate-500">{project.before}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="font-mono-tech text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded shrink-0 uppercase">
                        After
                      </span>
                      <span className="text-slate-800 font-medium">{project.after}</span>
                    </div>
                  </div>

                  {/* Metric Chips */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                    {project.metrics.map((m, idx) => (
                      <div key={idx} className="bg-slate-50 p-2 rounded-lg border border-slate-200 text-center">
                        <div className="font-headline text-sm font-bold text-emerald-700">{m.value}</div>
                        <div className="text-[10px] font-mono-tech text-slate-500 uppercase truncate">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Tech Pill List */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] font-mono-tech bg-slate-100 text-slate-600 px-2 py-0.5 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button Footer */}
              <div className="p-6 pt-0">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="w-full bg-slate-900 hover:bg-emerald-600 text-white py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs hover:shadow"
                >
                  <span>View Full Architecture & Interactive Stepper</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      {selectedProject && (
        <CaseStudyModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
};
