'use client';

import { Building2 } from 'lucide-react';
import { companies } from '../data/companies';
import CompanyCard from '../components/CompanyCard';
import { useStudyStore } from '../store';

export default function CompaniesPage() {
  const { studyPlan } = useStudyStore();

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)] flex items-center gap-3">
          <Building2 className="w-7 h-7 text-amber-500" />
          Target Companies
        </h1>
        <p className="text-[var(--text-secondary)] mt-1">
          Select companies to prioritize questions based on their interview patterns.
          <span className="text-[var(--text-primary)] font-medium ml-1">
            {studyPlan.targetCompanies.length} selected
          </span>
        </p>
      </div>

      {/* Companies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {companies.map((company) => (
          <CompanyCard key={company.id} company={company} showDetails />
        ))}
      </div>

      {/* Info box */}
      <div className="card bg-amber-500/5 border-amber-500/20">
        <h3 className="font-semibold text-[var(--text-primary)] mb-2">
          💡 How company selection works
        </h3>
        <p className="text-sm text-[var(--text-secondary)]">
          Selected companies influence your recommended questions and study plan. 
          Questions that appear frequently at your target companies will be 
          prioritized in recommendations. Each company has different focus areas 
          and interview formats—check their details to understand what to expect.
        </p>
      </div>
    </div>
  );
}

