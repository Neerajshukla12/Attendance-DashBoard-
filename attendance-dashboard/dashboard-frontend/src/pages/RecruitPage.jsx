import React, { useState, useEffect, useMemo } from 'react';
import { MdWork, MdLocationOn, MdPeople, MdArrowForward } from 'react-icons/md';
import { fetchRecruitJobs, fetchRecruitPipeline } from '../api.js';

const STAGES = ['Applied', 'Screening', 'Interview', 'Offer', 'Hired'];

const STAGE_CONFIG = {
  Applied:   { bg: 'bg-gray-100',   text: 'text-gray-600',   header: 'bg-gray-50',   border: 'border-gray-200'   },
  Screening: { bg: 'bg-yellow-100', text: 'text-yellow-700', header: 'bg-yellow-50', border: 'border-yellow-200' },
  Interview: { bg: 'bg-blue-100',   text: 'text-blue-700',   header: 'bg-blue-50',   border: 'border-blue-200'   },
  Offer:     { bg: 'bg-purple-100', text: 'text-purple-700', header: 'bg-purple-50', border: 'border-purple-200' },
  Hired:     { bg: 'bg-green-100',  text: 'text-green-700',  header: 'bg-green-50',  border: 'border-green-200'  },
};

const JOB_STATUS = {
  Open:   { bg: 'bg-green-100', text: 'text-green-700' },
  Closed: { bg: 'bg-red-100',   text: 'text-red-600'   },
};

const DEPT_COLORS = {
  Engineering: 'bg-blue-500',
  Product:     'bg-purple-500',
  HR:          'bg-green-500',
  Sales:       'bg-pink-500',
  Finance:     'bg-yellow-500',
};

function AvatarBadge({ initials, dept }) {
  const bg = DEPT_COLORS[dept] || 'bg-gray-400';
  return (
    <div className={`w-8 h-8 rounded-full ${bg} flex items-center justify-center text-white text-xs font-bold shrink-0`}>
      {initials}
    </div>
  );
}

export default function RecruitPage() {
  const [jobs,       setJobs]       = useState([]);
  const [pipeline,   setPipeline]   = useState([]);
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedJob,  setSelectedJob]  = useState(null);
  const [loading,    setLoading]    = useState(true);
  const [pipeLoading, setPipeLoading] = useState(false);

  useEffect(() => {
    // Reset selection immediately so stale data is never shown on filter change
    setSelectedJob(null);
    setPipeline([]);
    setLoading(true);
    fetchRecruitJobs(statusFilter)
      .then(setJobs)
      .catch(() => setJobs([]))
      .finally(() => setLoading(false));
  }, [statusFilter]);

  const handleSelectJob = (job) => {
    setSelectedJob(job);
    setPipeLoading(true);
    const jobId = job.id; // capture to guard against race condition
    fetchRecruitPipeline(jobId)
      .then(data => {
        // Discard result if user already clicked a different job
        setSelectedJob(current => {
          if (current?.id === jobId) setPipeline(data);
          return current;
        });
      })
      .catch(() => setPipeline([]))
      .finally(() => setPipeLoading(false));
  };

  // Only recompute grouping when pipeline changes
  const byStage = useMemo(() => STAGES.reduce((acc, s) => {
    acc[s] = pipeline.filter(p => p.stage === s);
    return acc;
  }, {}), [pipeline]);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-bold text-gray-800">Recruit</h1>
          <p className="text-xs text-gray-400">{jobs.length} job{jobs.length !== 1 ? 's' : ''} found</p>
        </div>
        {/* Status filter */}
        <div className="flex items-center gap-2">
          {['All', 'Open', 'Closed'].map(s => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors
                ${statusFilter === s ? 'bg-blue-500 text-white border-blue-500' : 'bg-white text-gray-500 border-gray-200 hover:border-blue-300'}`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Job list */}
        <div className="lg:col-span-2 space-y-3">
          {loading ? (
            Array.from({length:4}).map((_,i) => (
              <div key={i} className="card h-24 animate-pulse bg-gray-100" />
            ))
          ) : jobs.length === 0 ? (
            <div className="card text-center py-10">
              <MdWork size={32} className="text-gray-200 mx-auto mb-2" />
              <p className="text-sm text-gray-400">No jobs found</p>
            </div>
          ) : jobs.map(job => {
            const sc = JOB_STATUS[job.status] || JOB_STATUS.Open;
            const isSelected = selectedJob?.id === job.id;
            return (
              <button
                key={job.id}
                onClick={() => handleSelectJob(job)}
                className={`w-full text-left card transition-all duration-150
                  ${isSelected ? 'ring-2 ring-blue-400 bg-blue-50' : 'hover:shadow-md'}`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="text-sm font-semibold text-gray-800 leading-tight">{job.title}</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${sc.bg} ${sc.text}`}>
                    {job.status}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-400 flex-wrap">
                  <span className="flex items-center gap-1"><MdWork size={12}/>{job.department}</span>
                  <span className="flex items-center gap-1"><MdLocationOn size={12}/>{job.location}</span>
                  <span className="flex items-center gap-1"><MdPeople size={12}/>{job.applicants} applicants</span>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-[10px] text-gray-400">{job.type} · Posted {job.posted}</span>
                  <MdArrowForward size={14} className={isSelected ? 'text-blue-500' : 'text-gray-300'} />
                </div>
              </button>
            );
          })}
        </div>

        {/* Pipeline kanban */}
        <div className="lg:col-span-3">
          {!selectedJob ? (
            <div className="card flex flex-col items-center justify-center h-48 gap-2">
              <MdWork size={32} className="text-gray-200" />
              <p className="text-sm text-gray-400">Select a job to view pipeline</p>
            </div>
          ) : (
            <div className="card">
              <h2 className="text-sm font-semibold text-gray-700 mb-3">
                Pipeline — <span className="text-blue-600">{selectedJob.title}</span>
              </h2>
              {pipeLoading ? (
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {STAGES.map(s => (
                    <div key={s} className="min-w-[120px] h-32 rounded-lg bg-gray-100 animate-pulse shrink-0" />
                  ))}
                </div>
              ) : (
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {STAGES.map(stage => {
                    const sc = STAGE_CONFIG[stage];
                    const candidates = byStage[stage] || [];
                    return (
                      <div key={stage} className={`shrink-0 min-w-[130px] flex-1 rounded-xl border ${sc.border}`}>
                        <div className={`${sc.header} px-2 py-1.5 rounded-t-xl border-b ${sc.border}`}>
                          <p className={`text-[10px] font-bold ${sc.text} uppercase tracking-wide`}>{stage}</p>
                          <p className={`text-xs font-semibold ${sc.text}`}>{candidates.length}</p>
                        </div>
                        <div className="p-2 space-y-2 min-h-[80px]">
                          {candidates.map(candidate => (
                            <div key={candidate.id} className={`flex items-center gap-2 p-1.5 rounded-lg ${sc.bg}`}>
                              <AvatarBadge initials={candidate.avatar} dept={selectedJob.department} />
                              <div className="min-w-0">
                                <p className="text-xs font-semibold text-gray-700 truncate">{candidate.name}</p>
                                <p className="text-[9px] text-gray-400">{candidate.appliedDate}</p>
                              </div>
                            </div>
                          ))}
                          {candidates.length === 0 && (
                            <p className="text-[10px] text-gray-300 text-center pt-2">Empty</p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
