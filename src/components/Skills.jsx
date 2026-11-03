import React from 'react';

export default function Skills({ skillsMatrix }) {
  return (
    <section id="skills" className="py-20 sm:py-24 border-b border-slate-200/80">
      <div className="max-w-5xl mx-auto px-6">
        {/* Section Label */}
        <div className="flex items-center gap-2 text-xs font-mono text-slate-500 uppercase tracking-widest mb-3">
          <span>02</span>
          <span className="text-slate-300">/</span>
          <span>Kompetensi Teknis</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-4">
          Keahlian & Teknologi
        </h2>
        <p className="text-slate-600 text-sm sm:text-base max-w-2xl mb-12">
          Teknologi dan perangkat yang saya pelajari selama perkuliahan Teknik Informatika dan saya terapkan dalam proyek akademik maupun magang.
        </p>

        {/* Structured Grid - 4 balanced cards with aligned rows */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {skillsMatrix.map((group) => (
            <div
              key={group.category}
              className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-2xs hover:border-slate-300 hover:shadow-xs transition-all flex flex-col justify-between"
            >
              <div>
                {/* Card Header */}
                <div className="flex items-start justify-between pb-3.5 mb-4 border-b border-slate-100 min-h-[44px]">
                  <h3 className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider leading-snug">
                    {group.category}
                  </h3>
                  <span className="text-[10px] font-mono text-slate-400 bg-slate-50 px-2 py-0.5 rounded border border-slate-200/60 shrink-0 ml-2">
                    {group.skills.length}
                  </span>
                </div>

                {/* Structured Skill Rows */}
                <div className="space-y-2">
                  {group.skills.map((skill) => (
                    <div
                      key={skill}
                      className="group/item flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-slate-50/70 border border-slate-200/70 hover:bg-white hover:border-slate-300 hover:shadow-2xs transition-all text-xs font-mono text-slate-800"
                    >
                      <span className="font-medium text-[11px] sm:text-xs leading-snug">{skill}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-300 group-hover/item:bg-slate-500 transition-colors shrink-0 ml-2" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
