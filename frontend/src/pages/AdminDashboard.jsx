import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import * as adminApi from '../api/adminApi';
function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('teachers');
  const [teachers, setTeachers] = useState([]);
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [newTeacher, setNewTeacher] = useState({ name: '' });
  const [newStudent, setNewStudent] = useState({ name: '', rollNo: '', year: 'FY', semester: 1 });
  const [newSubject, setNewSubject] = useState({ name: '', semester: 1 });
  const [assignment, setAssignment] = useState({ teacherId: '', subjectId: '' });
  const [editingTeacher, setEditingTeacher] = useState(null);
  const [editingStudent, setEditingStudent] = useState(null);
  const [searchTeacher, setSearchTeacher] = useState('');
  const [searchStudent, setSearchStudent] = useState('');
  const [filterSemester, setFilterSemester] = useState('');
  const [filterSubjectSemester, setFilterSubjectSemester] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [teachersRes, studentsRes, subjectsRes] = await Promise.all([
        adminApi.getTeachers(),
        adminApi.getStudents(),
        adminApi.getSubjects()
      ]);
      setTeachers(teachersRes.data);
      setStudents(studentsRes.data);
      setSubjects(subjectsRes.data);
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const handleAddTeacher = async (e) => {
    e.preventDefault();
    if (!newTeacher.name.trim()) {
      alert('Teacher name cannot be empty or whitespace only');
      return;
    }
    try {
      const res = await adminApi.addTeacher({ name: newTeacher.name.trim() });
      alert(`Teacher added successfully!\n\nUsername: ${res.data.username}\nPassword: ${res.data.username}\n\n(Username and Password are the same)`);
      setNewTeacher({ name: '' });
      loadData();
    } catch (error) {
      alert('Error adding teacher: ' + (error.response?.data || error.message));
    }
  };

  const handleAddStudent = async (e) => {
    e.preventDefault();
    if (!newStudent.name.trim()) {
      alert('Student name cannot be empty or whitespace only');
      return;
    }
    if (!newStudent.rollNo.trim()) {
      alert('Roll number cannot be empty or whitespace only');
      return;
    }
    try {
      const res = await adminApi.addStudent({
        ...newStudent,
        name: newStudent.name.trim(),
        rollNo: newStudent.rollNo.trim()
      });
      alert(`Student added successfully!\n\nUsername: ${res.data.username}\nPassword: ${res.data.username}\n\n(Username and Password are the same)`);
      setNewStudent({ name: '', rollNo: '', year: 'FY', semester: 1 });
      loadData();
    } catch (error) {
      alert('Error adding student: ' + (error.response?.data || error.message));
    }
  };

  const handleAssignment = async (e) => {
    e.preventDefault();
    try {
      await adminApi.assignTeacherSubject(assignment.teacherId, assignment.subjectId);
      alert('Teacher assigned to subject successfully!');
      setAssignment({ teacherId: '', subjectId: '' });
      loadData();
    } catch (error) {
      alert('Error: ' + (error.response?.data || error.message));
    }
  };

  const handleAddSubject = async (e) => {
    e.preventDefault();
    if (!newSubject.name.trim()) {
      alert('Subject name cannot be empty or whitespace only');
      return;
    }
    try {
      await adminApi.addSubject({ ...newSubject, name: newSubject.name.trim() });
      alert('Subject added successfully!');
      setNewSubject({ name: '', semester: 1 });
      loadData();
    } catch (error) {
      alert('Error adding subject: ' + (error.response?.data || error.message));
    }
  };

  const handleUpdateTeacher = async (id, data) => {
    if (!data.name.trim() || !data.username.trim()) {
      alert('Name and username cannot be empty or whitespace only');
      return;
    }
    try {
      await adminApi.updateTeacher(id, {
        name: data.name.trim(),
        username: data.username.trim()
      });
      alert('Teacher updated successfully!');
      setEditingTeacher(null);
      loadData();
    } catch (error) {
      alert('Error: ' + (error.response?.data || error.message));
    }
  };

  const handleUpdateStudent = async (id, data) => {
    if (!data.name.trim() || !data.rollNo.trim() || !data.username.trim()) {
      alert('Name, roll number, and username cannot be empty or whitespace only');
      return;
    }
    try {
      await adminApi.updateStudent(id, {
        ...data,
        name: data.name.trim(),
        rollNo: data.rollNo.trim(),
        username: data.username.trim()
      });
      alert('Student updated successfully!');
      setEditingStudent(null);
      loadData();
    } catch (error) {
      alert('Error: ' + (error.response?.data || error.message));
    }
  };

  const handleUnassign = async (teacherId, subjectId) => {
    if (!confirm('Unassign this subject from teacher?')) return;
    try {
      await adminApi.unassignTeacherSubject(teacherId, subjectId);
      alert('Subject unassigned successfully!');
      loadData();
    } catch (error) {
      alert('Error unassigning subject');
    }
  };

  const handleDeleteTeacher = async (id) => {
    if (!confirm('Are you sure you want to delete this teacher?')) return;
    try {
      await adminApi.deleteTeacher(id);
      alert('Teacher deleted successfully!');
      loadData();
    } catch (error) {
      alert('Error deleting teacher');
    }
  };

  const handleDeleteStudent = async (id) => {
    if (!confirm('Are you sure you want to delete this student?')) return;
    try {
      await adminApi.deleteStudent(id);
      alert('Student deleted successfully!');
      loadData();
    } catch (error) {
      alert('Error deleting student');
    }
  };

  const handleDeleteSubject = async (id) => {
    if (!confirm('Are you sure you want to delete this subject?')) return;
    try {
      await adminApi.deleteSubject(id);
      alert('Subject deleted successfully!');
      loadData();
    } catch (error) {
      alert('Error deleting subject');
    }
  };

  const filteredTeachers = teachers.filter(t => 
    t.name.toLowerCase().includes(searchTeacher.toLowerCase())
  );

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchStudent.toLowerCase()) &&
    (filterSemester === '' || s.semester === parseInt(filterSemester))
  );

  const filteredSubjects = subjects.filter(s => 
    filterSubjectSemester === '' || s.semester === parseInt(filterSubjectSemester)
  );
  return (
    <div className="min-h-screen bg-primary-dark">
      <Navbar title="Admin Dashboard" />

      <div className="container mx-auto p-6">
        <div className="flex gap-4 mb-6 flex-wrap">
          <button
            onClick={() => setActiveTab("teachers")}
            className={`px-6 py-2 rounded font-semibold transition ${
              activeTab === "teachers"
                ? "bg-accent text-white"
                : "bg-secondary-dark text-light hover:bg-secondary-dark/80"
            }`}
          >
            Teachers
          </button>
          <button
            onClick={() => setActiveTab("students")}
            className={`px-6 py-2 rounded font-semibold transition ${
              activeTab === "students"
                ? "bg-accent text-white"
                : "bg-secondary-dark text-light hover:bg-secondary-dark/80"
            }`}
          >
            Students
          </button>
          <button
            onClick={() => setActiveTab("subjects")}
            className={`px-6 py-2 rounded font-semibold transition ${
              activeTab === "subjects"
                ? "bg-accent text-white"
                : "bg-secondary-dark text-light hover:bg-secondary-dark/80"
            }`}
          >
            Subjects
          </button>
          <button
            onClick={() => setActiveTab("assign")}
            className={`px-6 py-2 rounded font-semibold transition ${
              activeTab === "assign"
                ? "bg-accent text-white"
                : "bg-secondary-dark text-light hover:bg-secondary-dark/80"
            }`}
          >
            Assign Teachers
          </button>
        </div>

        {activeTab === "teachers" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-secondary-dark p-6 rounded-lg shadow-lg">
              <h2 className="text-xl font-bold mb-4 text-light">Add Teacher</h2>
              <form onSubmit={handleAddTeacher} className="space-y-4">
                <input
                  type="text"
                  placeholder="Teacher Name"
                  value={newTeacher.name}
                  onChange={(e) => setNewTeacher({ name: e.target.value })}
                  className="w-full px-4 py-2 bg-primary-dark text-light border border-accent/30 rounded focus:ring-2 focus:ring-accent"
                  required
                />
                <button
                  type="submit"
                  className="w-full bg-accent text-white font-semibold py-2 rounded hover:bg-accent/80 transition"
                >
                  Add Teacher
                </button>
              </form>
            </div>

            <div className="bg-secondary-dark p-6 rounded-lg shadow-lg">
              <h2 className="text-xl font-bold mb-4 text-light">
                Teachers List ({filteredTeachers.length})
              </h2>
              <input
                type="text"
                placeholder="Search teachers..."
                value={searchTeacher}
                onChange={(e) => setSearchTeacher(e.target.value)}
                className="w-full px-4 py-2 bg-primary-dark text-light border border-accent/30 rounded mb-4 placeholder-light/50 focus:ring-2 focus:ring-accent"
              />
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {filteredTeachers.map((teacher) => (
                  <div
                    key={teacher.id}
                    className="p-3 bg-primary-dark/50 rounded border border-accent/20"
                  >
                    {editingTeacher?.id === teacher.id ? (
                      <div className="space-y-2">
                        <input
                          type="text"
                          value={editingTeacher.name}
                          onChange={(e) =>
                            setEditingTeacher({
                              ...editingTeacher,
                              name: e.target.value,
                            })
                          }
                          className="w-full px-2 py-1 bg-primary-dark text-light border border-accent/30 rounded focus:ring-2 focus:ring-accent"
                          placeholder="Name"
                        />
                        <input
                          type="text"
                          value={editingTeacher.username}
                          onChange={(e) =>
                            setEditingTeacher({
                              ...editingTeacher,
                              username: e.target.value,
                            })
                          }
                          className="w-full px-2 py-1 bg-primary-dark text-light border border-accent/30 rounded focus:ring-2 focus:ring-accent"
                          placeholder="Username"
                        />
                        <div className="flex gap-2">
                          <button
                            onClick={() =>
                              handleUpdateTeacher(teacher.id, editingTeacher)
                            }
                            className="px-3 py-1 bg-green-500 text-white rounded text-sm"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setEditingTeacher(null)}
                            className="px-3 py-1 bg-gray-500 text-white rounded text-sm"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <p className="font-semibold text-light">
                          {teacher.name}
                        </p>
                        <p className="text-sm text-light/70">
                          Username: {teacher.username}
                        </p>
                        <p className="text-sm text-light/70">
                          Subjects: {teacher.subjects?.length || 0}
                        </p>
                        <div className="mt-2 flex gap-2">
                          <button
                            onClick={() => setEditingTeacher(teacher)}
                            className="px-3 py-1 bg-accent text-white font-semibold rounded text-sm hover:bg-accent/80 transition"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteTeacher(teacher.id)}
                            className="px-3 py-1 bg-red-500 text-white font-semibold rounded text-sm hover:bg-red-600 transition"
                          >
                            Delete
                          </button>
                        </div>
                        {teacher.subjects?.length > 0 && (
                          <div className="mt-2">
                            {teacher.subjects.map((sub) => (
                              <span
                                key={sub.id}
                                className="inline-flex items-center gap-1 bg-accent/20 text-accent px-2 py-1 rounded text-xs mr-1 mb-1 border border-accent/30"
                              >
                                {sub.name}
                                <button
                                  onClick={() =>
                                    handleUnassign(teacher.id, sub.id)
                                  }
                                  className="text-red-600 font-bold"
                                >
                                  ×
                                </button>
                              </span>
                            ))}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "students" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-secondary-dark p-6 rounded-lg shadow-lg">
              <h2 className="text-xl font-bold mb-4 text-light">Add Student</h2>
              <form onSubmit={handleAddStudent} className="space-y-4">
                <input
                  type="text"
                  placeholder="Student Name"
                  value={newStudent.name}
                  onChange={(e) =>
                    setNewStudent({ ...newStudent, name: e.target.value })
                  }
                  className="w-full placeholder-light/90 px-4 py-2 bg-primary-dark text-light border-accent/30 border rounded"
                  required
                />
                <input
                  type="text"
                  placeholder="Roll Number"
                  value={newStudent.rollNo}
                  onChange={(e) =>
                    setNewStudent({ ...newStudent, rollNo: e.target.value })
                  }
                  className="w-full placeholder-light/90 px-4 py-2 bg-primary-dark text-light border border-accent/30 rounded focus:ring-2 focus:ring-accent"
                  required
                />
                <select
                  value={newStudent.year}
                  onChange={(e) =>
                    setNewStudent({ ...newStudent, year: e.target.value })
                  }
                  className="w-full px-4 py-2 bg-primary-dark text-light border border-accent/30 rounded focus:ring-2 focus:ring-accent"
                >
                  <option value="FY">FY</option>
                  <option value="SY">SY</option>
                  <option value="TY">TY</option>
                  <option value="BE">BE</option>
                </select>
                <select
                  value={newStudent.semester}
                  onChange={(e) =>
                    setNewStudent({
                      ...newStudent,
                      semester: parseInt(e.target.value),
                    })
                  }
                  className="w-full px-4 bg-primary-dark text-light border-accent/30 py-2 border rounded"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                    <option key={sem} value={sem}>
                      Semester {sem}
                    </option>
                  ))}
                </select>
                <button
                  type="submit"
                  className="w-full bg-accent text-white font-semibold hover:bg-accent/80 transition  border-accent/30 py-2 rounded "
                >
                  Add Student
                </button>
              </form>
            </div>

            <div className="bg-secondary-dark p-6 rounded-lg shadow-lg">
              <h2 className="text-xl font-bold mb-4 text-light">
                Students List
              </h2>
              <input
                type="text"
                placeholder="Search students..."
                value={searchStudent}
                onChange={(e) => setSearchStudent(e.target.value)}
                className="w-full px-4 py-2 bg-primary-dark text-light border border-accent/30 rounded mb-2 placeholder-light/90 focus:ring-2 focus:ring-accent"
              />
              <select
                value={filterSemester}
                onChange={(e) => setFilterSemester(e.target.value)}
                className="w-full px-4 py-2 bg-primary-dark text-light border border-accent/30 rounded mb-4 focus:ring-2 focus:ring-accent"
              >
                <option value="">All Semesters</option>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                  <option key={sem} value={sem}>
                    Semester {sem}
                  </option>
                ))}
              </select>
              <div className="space-y-2 max-h-80 overflow-y-auto">
                {filteredStudents.map((student) => (
                  <div
                    key={student.id}
                    className="p-3 bg-primary-dark/50 rounded border border-accent/20"
                  >
                    {editingStudent?.id === student.id ? (
                      <div className="space-y-2">
                        <input
                          type="text"
                          value={editingStudent.name}
                          onChange={(e) =>
                            setEditingStudent({
                              ...editingStudent,
                              name: e.target.value,
                            })
                          }
                          className="w-full px-2 py-1 bg-primary-dark text-light border border-accent/30 rounded focus:ring-2 focus:ring-accent"
                          placeholder="Name"
                        />
                        <input
                          type="text"
                          value={editingStudent.rollNo}
                          onChange={(e) =>
                            setEditingStudent({
                              ...editingStudent,
                              rollNo: e.target.value,
                            })
                          }
                          className="w-full px-2 py-1 bg-primary-dark text-light border border-accent/30 rounded focus:ring-2 focus:ring-accent"
                          placeholder="Roll No"
                        />
                        <input
                          type="text"
                          value={editingStudent.username}
                          onChange={(e) =>
                            setEditingStudent({
                              ...editingStudent,
                              username: e.target.value,
                            })
                          }
                          className="w-full px-2 py-1 bg-primary-dark text-light border border-accent/30 rounded focus:ring-2 focus:ring-accent"
                          placeholder="Username"
                        />
                        <select
                          value={editingStudent.year}
                          onChange={(e) =>
                            setEditingStudent({
                              ...editingStudent,
                              year: e.target.value,
                            })
                          }
                          className="w-full px-2 py-1 bg-primary-dark text-light border border-accent/30 rounded focus:ring-2 focus:ring-accent"
                        >
                          <option value="FY">FY</option>
                          <option value="SY">SY</option>
                          <option value="TY">TY</option>
                          <option value="BE">BE</option>
                        </select>
                        <select
                          value={editingStudent.semester}
                          onChange={(e) =>
                            setEditingStudent({
                              ...editingStudent,
                              semester: parseInt(e.target.value),
                            })
                          }
                          className="w-full px-2 py-1 bg-primary-dark text-light border border-accent/30 rounded focus:ring-2 focus:ring-accent"
                        >
                          {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                            <option key={sem} value={sem}>
                              Semester {sem}
                            </option>
                          ))}
                        </select>
                        <div className="flex gap-2">
                          <button
                            onClick={() =>
                              handleUpdateStudent(student.id, editingStudent)
                            }
                            className="px-3 py-1 bg-accent text-white font-semibold rounded text-sm hover:bg-accent/80 transition"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setEditingStudent(null)}
                            className="px-3 py-1 bg-secondary-dark/50 text-light rounded text-sm hover:bg-secondary-dark transition"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <p className="font-semibold text-light">
                          {student.name}
                        </p>
                        <p className="text-sm text-light/70">
                          Roll: {student.rollNo}
                        </p>
                        <p className="text-sm text-light/70">
                          {student.year} - Sem {student.semester}
                        </p>
                        <p className="text-sm text-light/70">
                          Username: {student.username}
                        </p>
                        <div className="mt-2 flex gap-2">
                          <button
                            onClick={() => setEditingStudent(student)}
                            className="px-3 py-1 bg-accent text-white font-semibold hover:bg-accent/80 transition rounded text-sm"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteStudent(student.id)}
                            className="px-3 py-1 bg-red-500 text-white font-semibold rounded text-sm hover:bg-red-600 transition"
                          >
                            Delete
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "subjects" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-secondary-dark p-6 rounded-lg shadow-lg">
              <h2 className="text-xl font-bold mb-4 text-light">
                Add New Subject
              </h2>
              <form onSubmit={handleAddSubject} className="space-y-4">
                <input
                  type="text"
                  placeholder="Subject Name"
                  value={newSubject.name}
                  onChange={(e) =>
                    setNewSubject({ ...newSubject, name: e.target.value })
                  }
                  className="w-full bg-primary-dark placeholder-light/90 text-light border border-accent/30 px-4 py-2 rounded"
                  required
                />
                <select
                  value={newSubject.semester}
                  onChange={(e) =>
                    setNewSubject({
                      ...newSubject,
                      semester: parseInt(e.target.value),
                    })
                  }
                  className="w-full px-4 bg-primary-dark text-light border border-accent/30 py-2 rounded"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                    <option key={sem} value={sem}>
                      Semester {sem}
                    </option>
                  ))}
                </select>
                <button
                  type="submit"
                  className="w-full py-2 rounded bg-accent text-white font-semibold hover:bg-accent/80 transition"
                >
                  Add Subject
                </button>
              </form>
            </div>

            <div className="bg-secondary-dark p-6 rounded-lg shadow-lg">
              <h2 className="text-xl font-bold mb-4 text-light">
                All Subjects ({filteredSubjects.length})
              </h2>
              <select
                value={filterSubjectSemester}
                onChange={(e) => setFilterSubjectSemester(e.target.value)}
                className="w-full bg-primary-dark text-light border border-accent/30 px-4 py-2  rounded mb-4"
              >
                <option value="">All Semesters</option>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                  <option key={sem} value={sem}>
                    Semester {sem}
                  </option>
                ))}
              </select>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {filteredSubjects.map((subject) => (
                  <div
                    key={subject.id}
                    className="p-3 bg-primary-dark/50 rounded border border-accent/20 flex justify-between items-center"
                  >
                    <div>
                      <p className="font-semibold text-light">{subject.name}</p>
                      <p className="text-sm text-light/70">
                        Semester {subject.semester}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDeleteSubject(subject.id)}
                      className="px-3 py-1 bg-red-500 text-white font-semibold rounded text-sm hover:bg-red-600 transition"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "assign" && (
          <div className="bg-secondary-dark p-6 rounded-lg shadow-lg max-w-2xl mx-auto">
            <h2 className="text-xl font-bold mb-4 text-light">
              Assign Teacher to Subject
            </h2>
            <form onSubmit={handleAssignment} className="space-y-4">
              <select
                value={assignment.teacherId}
                onChange={(e) =>
                  setAssignment({ ...assignment, teacherId: e.target.value })
                }
                className="w-full bg-primary-dark text-light  border-accent/30 px-4 py-2 border rounded"
                required
              >
                <option value="">Select Teacher</option>
                {teachers.map((teacher) => (
                  <option key={teacher.id} value={teacher.id}>
                    {teacher.name}
                  </option>
                ))}
              </select>
              <select
                value={assignment.subjectId}
                onChange={(e) =>
                  setAssignment({ ...assignment, subjectId: e.target.value })
                }
                className="w-full bg-primary-dark text-light border-accent/30 px-4 py-2 border rounded"
                required
              >
                <option value="">Select Subject</option>
                {subjects.map((subject) => (
                  <option key={subject.id} value={subject.id}>
                    {subject.name} (Sem {subject.semester})
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="w-full py-2 rounded bg-accent text-white font-semibold hover:bg-accent/80 transition  border-accent/30"
              >
                Assign
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
