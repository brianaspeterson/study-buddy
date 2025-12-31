'use client';

import { useState } from 'react';
import { Settings, Target, Calendar, RotateCcw, Download, Upload, Trash2 } from 'lucide-react';
import { useStudyStore } from '../store';
import { format } from 'date-fns';

export default function SettingsPage() {
  const { studyPlan, updateStudyPlan } = useStudyStore();
  const [dailyGoal, setDailyGoal] = useState(studyPlan.dailyGoal);
  const [targetDate, setTargetDate] = useState(
    format(new Date(studyPlan.targetDate), 'yyyy-MM-dd')
  );

  const handleSaveGoal = () => {
    updateStudyPlan({ dailyGoal });
  };

  const handleSaveDate = () => {
    updateStudyPlan({ targetDate: new Date(targetDate) });
  };

  const handleResetProgress = () => {
    if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
      // Clear localStorage
      localStorage.removeItem('study-buddy-storage');
      window.location.reload();
    }
  };

  const handleExportData = () => {
    const data = localStorage.getItem('study-buddy-storage');
    if (data) {
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `study-buddy-backup-${format(new Date(), 'yyyy-MM-dd')}.json`;
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  const handleImportData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const data = event.target?.result as string;
        try {
          JSON.parse(data); // Validate JSON
          localStorage.setItem('study-buddy-storage', data);
          window.location.reload();
        } catch {
          alert('Invalid backup file');
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)] flex items-center gap-3">
          <Settings className="w-7 h-7 text-amber-500" />
          Settings
        </h1>
        <p className="text-[var(--text-secondary)] mt-1">
          Customize your study experience
        </p>
      </div>

      {/* Study Goals */}
      <div className="card">
        <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
          <Target className="w-5 h-5 text-amber-500" />
          Study Goals
        </h2>
        
        <div className="space-y-4">
          {/* Daily goal */}
          <div>
            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
              Daily Question Goal
            </label>
            <div className="flex gap-3">
              <input
                type="number"
                min="1"
                max="20"
                value={dailyGoal}
                onChange={(e) => setDailyGoal(parseInt(e.target.value) || 1)}
                className="input w-24"
              />
              <button onClick={handleSaveGoal} className="btn btn-secondary">
                Save
              </button>
            </div>
            <p className="text-xs text-[var(--text-tertiary)] mt-1">
              Complete this many questions per day to maintain your streak
            </p>
          </div>

          {/* Target date */}
          <div>
            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
              Target Interview Date
            </label>
            <div className="flex gap-3">
              <input
                type="date"
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                className="input w-48"
              />
              <button onClick={handleSaveDate} className="btn btn-secondary">
                Save
              </button>
            </div>
            <p className="text-xs text-[var(--text-tertiary)] mt-1">
              This helps prioritize your study schedule
            </p>
          </div>
        </div>
      </div>

      {/* Data Management */}
      <div className="card">
        <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-amber-500" />
          Data Management
        </h2>
        
        <div className="space-y-4">
          {/* Export */}
          <div className="flex items-center justify-between p-4 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-subtle)]">
            <div>
              <h3 className="font-medium text-[var(--text-primary)]">Export Data</h3>
              <p className="text-sm text-[var(--text-tertiary)]">
                Download a backup of your progress
              </p>
            </div>
            <button onClick={handleExportData} className="btn btn-secondary">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>

          {/* Import */}
          <div className="flex items-center justify-between p-4 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-subtle)]">
            <div>
              <h3 className="font-medium text-[var(--text-primary)]">Import Data</h3>
              <p className="text-sm text-[var(--text-tertiary)]">
                Restore from a backup file
              </p>
            </div>
            <label className="btn btn-secondary cursor-pointer">
              <Upload className="w-4 h-4" />
              Import
              <input
                type="file"
                accept=".json"
                onChange={handleImportData}
                className="hidden"
              />
            </label>
          </div>

          {/* Reset */}
          <div className="flex items-center justify-between p-4 rounded-lg bg-red-500/5 border border-red-500/20">
            <div>
              <h3 className="font-medium text-[var(--text-primary)]">Reset Progress</h3>
              <p className="text-sm text-[var(--text-tertiary)]">
                Clear all progress and start fresh
              </p>
            </div>
            <button onClick={handleResetProgress} className="btn bg-red-500/10 text-red-500 hover:bg-red-500/20">
              <Trash2 className="w-4 h-4" />
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="card">
        <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
          <RotateCcw className="w-5 h-5 text-amber-500" />
          Current Stats
        </h2>
        
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="p-3 rounded-lg bg-[var(--bg-tertiary)]">
            <p className="text-[var(--text-tertiary)]">Current Streak</p>
            <p className="text-xl font-bold text-[var(--text-primary)]">
              {studyPlan.currentStreak} days
            </p>
          </div>
          <div className="p-3 rounded-lg bg-[var(--bg-tertiary)]">
            <p className="text-[var(--text-tertiary)]">Target Companies</p>
            <p className="text-xl font-bold text-[var(--text-primary)]">
              {studyPlan.targetCompanies.length}
            </p>
          </div>
        </div>
      </div>

      {/* About */}
      <div className="card">
        <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-2">
          About StudyBuddy
        </h2>
        <p className="text-sm text-[var(--text-secondary)]">
          A personalized frontend interview study application designed to maximize your 
          preparation efficiency. Built with Next.js, React, and Tailwind CSS.
        </p>
        <p className="text-xs text-[var(--text-tertiary)] mt-3">
          Version 1.0.0 • Made with ❤️ for frontend engineers
        </p>
      </div>
    </div>
  );
}

