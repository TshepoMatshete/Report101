 
import React from 'react';
import ReportItem from './ReportItem';

const ReportList = ({ reports }) => {
  return (
    <div className="max-w-4xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">All Reports</h2>
      {reports.length === 0 ? (
        <p className="text-gray-500">No reports available.</p>
      ) : (
        <div className="grid gap-4">
          {reports.map((report) => (
            <ReportItem key={report._id} report={report} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ReportList;
