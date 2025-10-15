import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { Download } from 'lucide-react';
import * as teacherApi from '../api/teacherApi';

function TeacherDashboard() {
  const [subjects, setSubjects] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [students, setStudents] = useState([]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendance, setAttendance] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const teacherId = localStorage.getItem('userId');

  useEffect(() => {
    loadSubjects();
  }, []);

  const loadSubjects = async () => {
    try {
      const res = await teacherApi.getTeacherSubjects(teacherId);
      setSubjects(Array.from(res.data));
    } catch (error) {
      console.error('Error loading subjects:', error);
    }
  };

  const handleSubjectSelect = async (subject) => {
    setSelectedSubject(subject);
    try {
      const res = await teacherApi.getStudentsBySubject(subject.id);
      setStudents(res.data);
      await loadAttendanceForDate(subject.id, date, res.data);
    } catch (error) {
      console.error('Error loading students:', error);
    }
  };

  const loadAttendanceForDate = async (subjectId, selectedDate, studentsList) => {
    try {
      const res = await teacherApi.getAttendanceBySubject(subjectId);
      const dateAttendance = res.data.filter(record => record.date === selectedDate);
      
      const newAttendance = {};
      studentsList.forEach(student => {
        const existingRecord = dateAttendance.find(r => r.student?.id === student.id);
        newAttendance[student.id] = existingRecord ? existingRecord.status : 'present';
      });
      
      setAttendance(newAttendance);
      setIsSubmitted(dateAttendance.length > 0);
    } catch (error) {
      console.error('Error loading attendance:', error);
      setIsSubmitted(false);
    }
  };

  useEffect(() => {
    if (selectedSubject && students.length > 0) {
      loadAttendanceForDate(selectedSubject.id, date, students);
    }
  }, [date]);

  const handleAttendanceChange = (studentId, status) => {
    setAttendance({ ...attendance, [studentId]: status });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitted) {
      alert('Attendance already submitted for this date and subject!');
      return;
    }
    try {
      const attendanceData = {
        subjectId: selectedSubject.id,
        date: date,
        students: Object.entries(attendance).map(([studentId, status]) => ({
          studentId: parseInt(studentId),
          status
        }))
      };
      await teacherApi.markAttendance(attendanceData);
      setIsSubmitted(true);
      alert('Attendance marked successfully!');
    } catch (error) {
      alert('Error marking attendance');
    }
  };

  const downloadPDF = () => {
    const presentCount = Object.values(attendance).filter(s => s === 'present').length;
    const absentCount = Object.values(attendance).filter(s => s === 'absent').length;
    const totalStudents = students.length;
    const percentage = ((presentCount / totalStudents) * 100).toFixed(2);

    let content = `Attendance Report\n\n`;
    content += `Subject: ${selectedSubject.name}\n`;
    content += `Date: ${date}\n`;
    content += `Total Students: ${totalStudents}\n`;
    content += `Present: ${presentCount}\n`;
    content += `Absent: ${absentCount}\n`;
    content += `Attendance Percentage: ${percentage}%\n\n`;
    content += `Student Details:\n`;
    content += `${'='.repeat(50)}\n`;
    
    students.forEach(student => {
      const status = attendance[student.id] || 'present';
      content += `${student.name} (${student.rollNo}) - ${status.toUpperCase()}\n`;
    });

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `attendance_${selectedSubject.name}_${date}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-primary-dark">
      <Navbar title="Teacher Dashboard" />
      
      <div className="container mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-secondary-dark p-6 rounded-lg shadow-lg">
            <h2 className="text-xl font-bold mb-4 text-light">My Subjects</h2>
            <div className="space-y-2">
              {subjects.map((subject) => (
                <button
                  key={subject.id}
                  onClick={() => handleSubjectSelect(subject)}
                  className={`w-full p-4 text-left rounded transition ${
                    selectedSubject?.id === subject.id
                      ? 'bg-accent text-white font-semibold'
                      : 'bg-primary-dark/50 text-light hover:bg-primary-dark/70 border border-accent/20'
                  }`}
                >
                  <p className="font-semibold">{subject.name}</p>
                  <p className="text-sm opacity-75">Semester {subject.semester}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            {selectedSubject ? (
              <div className="bg-secondary-dark p-6 rounded-lg shadow-lg">
                <h2 className="text-xl font-bold mb-4 text-light">
                  Mark Attendance - {selectedSubject.name}
                </h2>
                <form onSubmit={handleSubmit}>
                  {isSubmitted && (
                    <div className="mb-4 p-3 bg-accent/20 border border-accent rounded text-accent text-sm">
                      ℹ️ Attendance already submitted for this date. Viewing read-only mode.
                    </div>
                  )}
                  <div className="mb-4 flex gap-4 items-end">
                    <div className="flex-1">
                      <label className="block text-sm font-medium mb-2 text-light">Date</label>
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-4 py-2 bg-primary-dark text-light border border-accent/30 rounded focus:ring-2 focus:ring-accent"
                        required
                      />
                    </div>
                    <button
                      type="button"
                      onClick={downloadPDF}
                      className="px-4 py-2 bg-secondary-dark text-accent border border-accent/30 rounded hover:bg-primary-dark transition flex items-center gap-2"
                    >
                      <Download size={18} />
                      Download Report
                    </button>
                  </div>

                  <div className="mb-4 p-4 bg-primary-dark/50 rounded border border-accent/20">
                    <h3 className="text-lg font-semibold mb-2 text-accent">Summary</h3>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <p className="text-2xl font-bold text-accent">
                          {students.filter(s => attendance[s.id] === 'present').length}
                        </p>
                        <p className="text-sm text-light/70">Present</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-red-500">
                          {students.filter(s => attendance[s.id] === 'absent').length}
                        </p>
                        <p className="text-sm text-light/70">Absent</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-light">{students.length}</p>
                        <p className="text-sm text-light/70">Total</p>
                      </div>
                    </div>
                    <div className="mt-3 text-center">
                      <p className="text-sm text-light/70">Attendance Rate</p>
                      <p className="text-xl font-bold text-accent">
                        {students.length > 0 ? ((students.filter(s => attendance[s.id] === 'present').length / students.length) * 100).toFixed(2) : 0}%
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 max-h-96 overflow-y-auto mb-4">
                    {students.map((student) => (
                      <div key={student.id} className="flex items-center justify-between p-3 bg-primary-dark/50 rounded border border-accent/20">
                        <div>
                          <p className="font-semibold text-light">{student.name}</p>
                          <p className="text-sm text-light/70">Roll: {student.rollNo}</p>
                        </div>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => handleAttendanceChange(student.id, 'present')}
                            disabled={isSubmitted}
                            className={`px-4 py-2 rounded font-semibold transition ${
                              attendance[student.id] === 'present'
                                ? 'bg-accent text-primary-dark'
                                : 'bg-secondary-dark/50 text-light border border-accent/20'
                            } ${isSubmitted ? 'opacity-50 cursor-not-allowed' : ''}`}
                          >
                            Present
                          </button>
                          <button
                            type="button"
                            onClick={() => handleAttendanceChange(student.id, 'absent')}
                            disabled={isSubmitted}
                            className={`px-4 py-2 rounded font-semibold transition ${
                              attendance[student.id] === 'absent'
                                ? 'bg-red-500 text-white'
                                : 'bg-secondary-dark/50 text-light border border-accent/20'
                            } ${isSubmitted ? 'opacity-50 cursor-not-allowed' : ''}`}
                          >
                            Absent
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitted}
                    className={`w-full bg-accent text-white py-3 rounded font-semibold transition ${
                      isSubmitted ? 'opacity-50 cursor-not-allowed' : 'hover:bg-accent/80'
                    }`}
                  >
                    {isSubmitted ? 'Already Submitted' : 'Submit Attendance'}
                  </button>
                </form>
              </div>
            ) : (
              <div className="bg-secondary-dark p-6 rounded-lg shadow-lg text-center text-light/70">
                Select a subject to mark attendance
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TeacherDashboard;
