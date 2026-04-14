import React, { useState, useEffect, useMemo } from 'react';
import { MdSearch, MdEmail, MdPeople } from 'react-icons/md';
import { fetchOrgEmployees, fetchOrgDepartments } from '../api.js';

const EMPLOYEE_GRID = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4';

const DEPT_COLORS = {
  Engineering: { bg: 'bg-blue-100',   text: 'text-blue-700',   avatar: 'bg-blue-500'   },
  Product:     { bg: 'bg-purple-100', text: 'text-purple-700', avatar: 'bg-purple-500' },
  HR:          { bg: 'bg-green-100',  text: 'text-green-700',  avatar: 'bg-green-500'  },
  Finance:     { bg: 'bg-yellow-100', text: 'text-yellow-700', avatar: 'bg-yellow-500' },
  Sales:       { bg: 'bg-pink-100',   text: 'text-pink-700',   avatar: 'bg-pink-500'   },
};

const DEFAULT_COLOR = { bg: 'bg-gray-100', text: 'text-gray-700', avatar: 'bg-gray-400' };

function EmployeeCard({ emp }) {
  const c = DEPT_COLORS[emp.department] || DEFAULT_COLOR;
  const isManager = emp.managerId === null;

  return (
    <div className="card flex flex-col gap-3 hover:shadow-md transition-shadow duration-150">
      <div className="flex items-start gap-3">
        <div className={`w-11 h-11 rounded-full ${c.avatar} flex items-center justify-center text-white text-sm font-bold shrink-0`}>
          {emp.avatar}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-semibold text-gray-800 truncate">{emp.name}</span>
            {isManager && (
              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-gray-100 text-gray-500">Lead</span>
            )}
          </div>
          <p className="text-xs text-gray-500 truncate">{emp.role}</p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${c.bg} ${c.text}`}>
          {emp.department}
        </span>
        <a
          href={`mailto:${emp.email}`}
          className="flex items-center gap-1 text-xs text-blue-500 hover:text-blue-700 truncate"
        >
          <MdEmail size={13} />
          <span className="truncate">{emp.email}</span>
        </a>
      </div>
    </div>
  );
}

export default function OrgPage() {
  const [employees,   setEmployees]   = useState([]);
  const [departments, setDepartments] = useState(['All']);
  const [activeDept,  setActiveDept]  = useState('All');
  const [search,      setSearch]      = useState('');
  const [loading,     setLoading]     = useState(true);

  // Load departments once (parallel with initial employee fetch)
  useEffect(() => {
    fetchOrgDepartments().then(setDepartments).catch(() => {});
  }, []);

  // Reload employees on filter change; debounce search to avoid per-keystroke requests
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setLoading(true);
      const params = {};
      if (activeDept !== 'All') params.department = activeDept;
      if (search.trim()) params.search = search.trim();
      fetchOrgEmployees(params)
        .then(setEmployees)
        .catch(() => setEmployees([]))
        .finally(() => setLoading(false));
    }, search ? 300 : 0); // instant on dept change, debounced on search
    return () => clearTimeout(timeoutId);
  }, [activeDept, search]);

  // Group employees by department (only when activeDept === 'All')
  const grouped = useMemo(() => employees.reduce((acc, emp) => {
    if (!acc[emp.department]) acc[emp.department] = [];
    acc[emp.department].push(emp);
    return acc;
  }, {}), [employees]);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-bold text-gray-800">Organisation</h1>
          <p className="text-xs text-gray-400">{employees.length} employee{employees.length !== 1 ? 's' : ''} found</p>
        </div>

        {/* Search */}
        <div className="relative">
          <MdSearch size={16} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search name, role, email…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pl-8 pr-3 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200 w-56"
          />
        </div>
      </div>

      {/* Department filter tabs */}
      <div className="flex items-center gap-2 flex-wrap">
        {departments.map(dept => (
          <button
            key={dept}
            onClick={() => setActiveDept(dept)}
            className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors duration-150
              ${activeDept === dept
                ? 'bg-blue-500 text-white border-blue-500'
                : 'bg-white text-gray-500 border-gray-200 hover:border-blue-300'}`}
          >
            {dept}
          </button>
        ))}
      </div>

      {/* Content */}
      {loading ? (
        <div className={EMPLOYEE_GRID}>
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="card h-28 animate-pulse bg-gray-100" />
          ))}
        </div>
      ) : employees.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-48 gap-2">
          <MdPeople size={36} className="text-gray-200" />
          <p className="text-sm text-gray-400">No employees found</p>
        </div>
      ) : activeDept !== 'All' ? (
        /* Flat grid when filtered by dept */
        <div className={EMPLOYEE_GRID}>
          {employees.map(emp => <EmployeeCard key={emp.id} emp={emp} />)}
        </div>
      ) : (
        /* Grouped by department */
        <div className="space-y-6">
          {Object.entries(grouped).map(([dept, emps]) => {
            const c = DEPT_COLORS[dept] || DEFAULT_COLOR;
            return (
              <div key={dept}>
                <div className="flex items-center gap-2 mb-3">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${c.bg} ${c.text}`}>{dept}</span>
                  <span className="text-xs text-gray-400">{emps.length} member{emps.length !== 1 ? 's' : ''}</span>
                  <div className="flex-1 h-px bg-gray-100" />
                </div>
                <div className={EMPLOYEE_GRID}>
                  {emps.map(emp => <EmployeeCard key={emp.id} emp={emp} />)}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
