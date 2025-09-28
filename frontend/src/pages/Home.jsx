 
import React, { useState, useEffect } from 'react';
import ReportForm from '../components/ReportForm';
import ReportList from '../components/ReportList';
import Loader from '../components/Loader';
import { getReports } from '../services/api';

const Home = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const response = await getReports();
        setReports(response.reports);
      } catch (err) {
        setError('Failed to fetch reports');
      }
      setLoading(false);
    };
    fetchReports();
  }, []);

  const handleReportCreated = (newReport) => {
    setReports([newReport, ...reports]);
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-center mb-8">Report101</h1>
      {error && <p className="text-red-500 text-center">{error}</p>}
      <ReportForm onReportCreated={handleReportCreated} />
      {loading ? <Loader /> : <ReportList reports={reports} />}
    </div>
  );
};

export default Home;
