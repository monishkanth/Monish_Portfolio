import React from 'react';

const experiences = [
  { 
    id: 1, 
    type: 'Work Experience',
    title: 'HCL Technologies', 
    role: 'Lead Engineer',
    period: 'Nov 2025 – Present',
    points: [
      'Working on enterprise MDM solutions using Semarchy xDM for the Volvo project.',
      'Configuring data models, golden record survivorship rules, workflows, and dashboards.',
      'Performing SQL-based data validation and data quality analysis.',
      'Collaborating with stakeholders for requirement analysis and enhancement implementation.',
      'Supporting deployments and ensuring environment stability.'
    ]
  },
  { 
    id: 2, 
    type: 'Work Experience',
    title: 'Mastech InfoTrellis', 
    role: 'Master Data Management Specialist',
    period: 'Jan 2022 – Nov 2025',
    points: [
      'Designed and developed MDM solutions using Semarchy xDM.',
      'Built scalable data models, workflows, dashboards, and governance rules.',
      'Managed golden records, survivorship logic, metadata, and versioning.',
      'Led deployments across DEV, QA, and PROD environments.',
      'Performed data profiling, cleansing, and integration activities using SQL.'
    ]
  },
  { 
    id: 3, 
    type: 'Project Experience',
    title: 'Amadeus Travel Domain', 
    role: 'Semarchy xDM Developer',
    period: '',
    points: [
      'Designed Semarchy xDM data models and golden record survivorship rules.',
      'Developed workflows, dashboards, and governance configurations.',
      'Supported multi-environment deployments and version upgrades.'
    ]
  },
  { 
    id: 4, 
    type: 'Project Experience',
    title: 'Scotiabank Banking Domain', 
    role: 'MDM Specialist',
    period: '',
    points: [
      'Streamlined data extracts and implemented solutions for evolving business requirements.',
      'Ensured system health, data integrity, and data quality monitoring.'
    ]
  },
];

export default function Projects() {
  return (
    <section className="relative z-20 min-h-screen bg-black text-white py-24 px-8 md:px-24">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-bold mb-16 tracking-tight">Experience & Projects</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {experiences.map((exp) => (
            <div 
              key={exp.id}
              className="group relative p-8 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 overflow-hidden cursor-pointer transition-all duration-500 hover:scale-[1.02] hover:bg-white/10 hover:shadow-[0_0_40px_rgba(255,255,255,0.1)] flex flex-col"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10 flex flex-col h-full">
                <span className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-3 block">{exp.type}</span>
                <h3 className="text-2xl font-semibold mb-1">{exp.title}</h3>
                
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
                   <p className="text-blue-400 font-medium">{exp.role}</p>
                   {exp.period && <p className="text-gray-500 text-sm mt-1 md:mt-0 font-mono">{exp.period}</p>}
                </div>
                
                <ul className="space-y-3 text-gray-300 text-sm leading-relaxed list-disc list-inside mt-auto">
                  {exp.points.map((point, i) => (
                    <li key={i} className="pl-2 relative">
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
