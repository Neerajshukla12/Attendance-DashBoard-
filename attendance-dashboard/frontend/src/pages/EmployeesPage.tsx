import React, { useState } from 'react';
import { Search, Mail, Building2 } from 'lucide-react';
import { employees } from '../data/mockData';
import Avatar from '../components/ui/Avatar';

export default function EmployeesPage() {
  const [search, setSearch] = useState('');
  const filtered = employees.filter(e =>
    e.name.toLowerCase().includes(search.toLowerCase()) ||
    e.department.toLowerCase().includes(search.toLowerCase()) ||
    e.position.toLowerCase().includes(search.toLowerCase())
  );
  const departments = [...new Set(employees.map(e => e.department))];

  return (
    <div className="p-4 sm:p-6 space-y-5 max-w-[1600px] mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">Employees</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{employees.length} team members</p>
        </div>
        <div className="sm:ml-auto">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search employees..." value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-8 h-9 text-xs w-full sm:w-64" />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {departments.map(dept => (
          <div key={dept} className="card p-3 text-center hover:shadow-md transition-all">
            <p className="text-lg font-bold text-gray-900 dark:text-white">{employees.filter(e => e.department === dept).length}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 truncate">{dept}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map(emp => (
          <div key={emp.id} className="card p-4 hover:shadow-md transition-all duration-200 group">
            <div className="flex items-start gap-3">
              <Avatar initials={emp.avatar} size="lg" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900 dark:text-white truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{emp.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate mt-0.5">{emp.position}</p>
                <div className="flex items-center gap-1 mt-2">
                  <Building2 size={11} className="text-gray-400 flex-shrink-0" />
                  <span className="text-xs text-gray-400 truncate">{emp.department}</span>
                </div>
              </div>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0 ${emp.role === 'Admin' ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>{emp.role}</span>
            </div>
            <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-1.5 text-xs text-gray-400 truncate">
                <Mail size={11} className="flex-shrink-0" />
                <span className="truncate">{emp.email}</span>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full flex flex-col items-center justify-center py-16 text-center">
            <div className="w-14 h-14 bg-gray-100 dark:bg-gray-800 rounded-2xl flex items-center justify-center mb-3"><Search size={22} className="text-gray-400" /></div>
            <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">No employees found</p>
            <p className="text-xs text-gray-400 mt-1">Try a different search term</p>
          </div>
        )}
      </div>
    </div>
  );
}
