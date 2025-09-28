import type { Report } from '../Types';

const KEY = 'report101_reports';

// Distance threshold to consider reports "similar" (in degrees ~1 km)
const DIST_THRESHOLD = 0.01;

function isSimilar(r1: Report, r2: Report) {
  const latDiff = Math.abs(r1.location.lat - r2.location.lat);
  const lngDiff = Math.abs(r1.location.lng - r2.location.lng);
  return r1.category === r2.category && latDiff < DIST_THRESHOLD && lngDiff < DIST_THRESHOLD;
}

// Increase severity
function bumpSeverity(current: 'low' | 'medium' | 'high'): 'low' | 'medium' | 'high' {
  if (current === 'low') return 'medium';
  if (current === 'medium') return 'high';
  return 'high';
}

export function getReports(): Report[] {
  const data = localStorage.getItem('reports');
  return data ? JSON.parse(data) : [];
}

export function addReport(report: Omit<Report, 'id'>): void {
  const reports = getReports();
  const newReport: Report = {
    ...report,
    id: Date.now().toString(), // <-- generate unique id
  };
  reports.push(newReport);
  localStorage.setItem('reports', JSON.stringify(reports));
}

