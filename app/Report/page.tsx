'use client';
import React, { useState } from 'react';
import ReportForm from '../../components/ReportForm';
import { addReport } from '../../lib/localStore';

export default function ReportPage() {
  const [success, setSuccess] = useState(false);

  const handleSubmit = (data: any) => {
    addReport(data);
    setSuccess(true);
  };

  return (
    <main className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Submit a Report</h1>
      {success ? (
        <div className="bg-green-100 text-green-800 p-3 rounded">Report submitted successfully!</div>
      ) : (
        <ReportForm onSubmit={handleSubmit} />
      )}
    </main>
  );
}
