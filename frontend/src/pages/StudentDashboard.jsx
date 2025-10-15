import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import ProgressBar from '../components/ProgressBar';
import AnimatedContent from '../components/AnimatedContent';
import * as studentApi from '../api/studentApi';

function StudentDashboard() {
  const [stats, setStats] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [overallPercentage, setOverallPercentage] = useState(0);
  const studentId = localStorage.getItem('userId');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [statsRes, alertsRes] = await Promise.all([
        studentApi.getAttendanceStats(studentId),
        studentApi.getAlerts(studentId)
      ]);
      
      setStats(statsRes.data);
      setAlerts(alertsRes.data);
      
      if (statsRes.data.length > 0) {
        const total = statsRes.data.reduce((sum, stat) => sum + stat.percentage, 0);
        setOverallPercentage((total / statsRes.data.length).toFixed(2));
      }
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  return (
    <div className="min-h-screen bg-primary-dark">
      <Navbar title="Student Dashboard" />
      
      <AnimatedContent distance={50} duration={0.6}>
        <div className="container mx-auto p-6">
          {alerts.length > 0 && (
            <div className="bg-red-500/20 border-l-4 border-red-500 text-red-400 p-4 mb-6 rounded">
              <p className="font-bold">⚠️ Low Attendance Alert!</p>
              <p>You have {alerts.length} subject(s) with attendance below 75%</p>
            </div>
          )}

          <div className="bg-secondary-dark p-6 rounded-lg shadow-lg mb-6">
            <h2 className="text-2xl font-bold mb-4 text-light">Overall Attendance</h2>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <ProgressBar percentage={overallPercentage} />
              </div>
              <div className="text-3xl font-bold text-accent">
                {overallPercentage}%
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.subjectId}
                className={`bg-secondary-dark p-6 rounded-lg shadow-lg ${
                  stat.percentage < 75 ? 'border-2 border-red-400' : 'border border-accent/20'
                }`}
              >
                <h3 className="text-lg font-bold mb-3 text-light">{stat.subjectName}</h3>
                
                <div className="space-y-3">
                  <div className="flex justify-between text-sm text-light/70">
                    <span>Total Classes:</span>
                    <span className="font-semibold text-light">{stat.totalClasses}</span>
                  </div>
                  <div className="flex justify-between text-sm text-light/70">
                    <span>Present:</span>
                    <span className="font-semibold text-accent">{stat.presentCount}</span>
                  </div>
                  <div className="flex justify-between text-sm text-light/70">
                    <span>Absent:</span>
                    <span className="font-semibold text-red-400">
                      {stat.totalClasses - stat.presentCount}
                    </span>
                  </div>
                  
                  <div className="pt-3 border-t">
                    <ProgressBar percentage={stat.percentage} />
                    <p className="text-center mt-2 text-xl font-bold text-accent">
                      {stat.percentage.toFixed(2)}%
                    </p>
                  </div>
                  
                  {stat.percentage < 75 && (
                    <div className="bg-red-400/10 text-red-400 text-sm p-2 rounded text-center border border-red-400/30">
                      Below 75% - Attend more classes!
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {stats.length === 0 && (
            <div className="bg-secondary-dark p-6 rounded-lg shadow-lg text-center text-light/70">
              No attendance records found
            </div>
          )}
        </div>
      </AnimatedContent>
    </div>
  );
}

export default StudentDashboard;
