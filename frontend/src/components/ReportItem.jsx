 

import React from 'react';

const ReportItem = ({ report }) => {
  return (
    <div className="p-4 bg-white shadow-md rounded">
      <h3 className="text-xl font-semibold">{report.title}</h3>
      <p className="text-gray-600">{report.description}</p>
      <p className="text-gray-500">Location: {report.location}</p>
      {report.imageUrl && (
        <img src={report.imageUrl} alt="Report" className="mt-2 max-w-xs rounded" />
      )}
      <p className="text-gray-500">Type: {report.type}</p>
      <p className="text-gray-500">Severity: {report.severity}</p>
      <p className="text-gray-500">Summary: {report.summary}</p>
      <p className="text-gray-500">Status: {report.status}</p>
      <p className="text-gray-400 text-sm">
        Created: {new Date(report.createdAt).toLocaleString()}
      </p>
    </div>
  );
};

export default ReportItem;
