'use client';
import React, { useEffect, useState } from 'react';
import MapView from '../../components/MapView';
import type { Report, Category, Status } from '../../Types';
import { getReports, addReport } from '../../lib/localStore';
import ReportCard from '../../components/ReportCard';

const categories: (Category | 'all')[] = ['all', 'road', 'water', 'electricity', 'waste', 'other'];
const statuses: (Status | 'all')[] = ['all', 'pending', 'in_progress', 'resolved'];

export default function DashboardPage() {
  const [reports, setReports] = useState<Report[]>([]);
  const [filterCategory, setFilterCategory] = useState<Category | 'all'>('all');
  const [filterStatus, setFilterStatus] = useState<Status | 'all'>('all');

  const refreshReports = () => {
    const r = getReports();
    // Sort by severity: high → medium → low
    const severityOrder: Record<string, number> = { high: 3, medium: 2, low: 1 };
    r.sort((a, b) => (severityOrder[b.severity ?? 'low'] ?? 0) - (severityOrder[a.severity ?? 'low'] ?? 0));
    setReports(r);
  };

  useEffect(() => {
    refreshReports();
  }, []);

  const handleAddReport = (report: Omit<Report, 'id'>) => {
    addReport(report);
    refreshReports();
  };

  const filteredReports = reports.filter(
    (r) =>
      (filterCategory === 'all' || r.category === filterCategory) &&
      (filterStatus === 'all' || r.status === filterStatus)
  );

  return (
    <main className="p-6 max-w-6xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Community Dashboard</h1>

      {/* Filters */}
      <div className="flex gap-4 flex-wrap items-center">
        <div>
          <label className="mr-2 font-medium">Category:</label>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value as Category | 'all')}
            className="border rounded p-1"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mr-2 font-medium">Status:</label>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as Status | 'all')}
            className="border rounded p-1"
          >
            {statuses.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Map */}
      <div className="rounded overflow-hidden shadow">
        <MapView
            reports={filteredReports}
            onAddReport={handleAddReport}
        />
      </div>

      {/* Reports Feed */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Reports Feed</h2>
        {filteredReports.length === 0 ? (
          <p className="text-gray-500">No reports to display.</p>
        ) : (
          <div className="grid gap-3">
            {filteredReports.map((r) => (
              <ReportCard key={r.id} report={r} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

