'use client';
import React from 'react';
import type { Report } from '../Types';

export default function ReportCard({ report }: { report: Report }) {
  return (
    <div className="border rounded p-3 shadow-sm">
      <div className="font-semibold capitalize">{report.category}</div>
      <div className="text-gray-700">{report.description}</div>
      <div className="text-xs text-gray-500">
        Severity: {report.severity} | Status: {report.status}
      </div>
    </div>
  );
}
