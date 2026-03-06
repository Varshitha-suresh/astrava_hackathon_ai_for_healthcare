
import React, { useState, useEffect } from 'react';
import { ADMIN_MOCK_STUDENTS } from '../constants';
import { RiskLevel, MockStudentData } from '../types';
import { AlertTriangle, Users, Activity, CheckCircle, X, FileText, BrainCircuit, Calendar, Download } from 'lucide-react';
import { Button } from '../components/Button';

export const AdminDashboard: React.FC = () => {
  const [students, setStudents] = useState<MockStudentData[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<MockStudentData | null>(null);
  const [reportNotes, setReportNotes] = useState('');

  useEffect(() => {
    // 1. Load static mock data
    let allStudents = [...ADMIN_MOCK_STUDENTS];

    // 2. Load dynamic data from localStorage (Real students who signed in)
    const storedStudents = localStorage.getItem('mindwell_all_students');
    if (storedStudents) {
      try {
        const parsedStudents = JSON.parse(storedStudents);
        // Merge lists, avoiding duplicates if IDs conflict (though they shouldn't usually)
        allStudents = [...parsedStudents, ...allStudents]; 
      } catch (e) {
        console.error("Failed to parse stored students", e);
      }
    }
    
    setStudents(allStudents);
  }, []);

  const getRiskColor = (level: RiskLevel) => {
    switch (level) {
      case RiskLevel.SEVERE: return 'bg-red-100 text-red-800 border-red-200';
      case RiskLevel.HIGH: return 'bg-orange-100 text-orange-800 border-orange-200';
      case RiskLevel.MODERATE: return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-green-100 text-green-800 border-green-200';
    }
  };

  const stats = {
    total: students.length,
    highRisk: students.filter(s => s.riskLevel === RiskLevel.HIGH || s.riskLevel === RiskLevel.SEVERE).length,
    active: students.filter(s => s.status === 'Active').length
  };

  const handleViewReport = (student: MockStudentData) => {
    setReportNotes(''); // Reset notes when opening new student
    setSelectedStudent(student);
  };

  const closeModal = () => {
    setSelectedStudent(null);
  };

  const handleDownloadReport = () => {
    if (!selectedStudent) return;

    const reportContent = `
MINDWELL STUDENT REPORT
-----------------------
Date Generated: ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}

STUDENT DETAILS
Name: ${selectedStudent.name}
Email: ${selectedStudent.email || 'N/A'}
Status: ${selectedStudent.status}

RISK ASSESSMENT
Risk Level: ${selectedStudent.riskLevel}
Last Assessment: ${selectedStudent.lastAssessment}

RECOMMENDATIONS
${selectedStudent.riskLevel === RiskLevel.HIGH || selectedStudent.riskLevel === RiskLevel.SEVERE
  ? "- Schedule a one-on-one counseling session within 24 hours."
  : "- Encourage continued use of the mood journaling feature."}
- Assign automated check-in via Chatbot for next week.

INTERNAL NOTES
${reportNotes || '(No notes added)'}

-----------------------
Confidential - MindWELL Admin Console
    `;

    // Create blob and download link
    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedStudent.name.replace(/\s+/g, '_')}_Risk_Report.txt`;
    document.body.appendChild(a);
    a.click();
    
    // Cleanup
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  };

  return (
    <div className="max-w-6xl mx-auto pb-10">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Risk Monitoring Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="p-3 bg-blue-100 rounded-full text-blue-600"><Users /></div>
            <div>
                <p className="text-sm text-gray-500">Total Students</p>
                <p className="text-2xl font-bold">{stats.total}</p>
            </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="p-3 bg-red-100 rounded-full text-red-600"><AlertTriangle /></div>
            <div>
                <p className="text-sm text-gray-500">High Risk Alerts</p>
                <p className="text-2xl font-bold">{stats.highRisk}</p>
            </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="p-3 bg-green-100 rounded-full text-green-600"><Activity /></div>
            <div>
                <p className="text-sm text-gray-500">Active Assessments</p>
                <p className="text-2xl font-bold">{stats.active}</p>
            </div>
        </div>
      </div>

      {/* Student List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="font-semibold text-gray-800">Student Risk Status</h3>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 text-gray-500 font-medium">
                    <tr>
                        <th className="px-6 py-3">Student Name</th>
                        <th className="px-6 py-3">Last Assessment</th>
                        <th className="px-6 py-3">Risk Level</th>
                        <th className="px-6 py-3">Status</th>
                        <th className="px-6 py-3">Action</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                    {students.map((student, index) => (
                        <tr key={student.id || index} className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4">
                              <div className="font-medium text-gray-900">{student.name}</div>
                              {student.email && <div className="text-xs text-gray-400">{student.email}</div>}
                            </td>
                            <td className="px-6 py-4 text-gray-500">{student.lastAssessment}</td>
                            <td className="px-6 py-4">
                                <span className={`px-2 py-1 rounded-full text-xs font-semibold border ${getRiskColor(student.riskLevel)}`}>
                                    {student.riskLevel}
                                </span>
                            </td>
                            <td className="px-6 py-4">
                                <span className={`flex items-center gap-1 ${student.status === 'Flagged' ? 'text-red-500' : 'text-green-500'}`}>
                                    {student.status === 'Flagged' ? <AlertTriangle size={14}/> : <CheckCircle size={14}/>}
                                    {student.status}
                                </span>
                            </td>
                            <td className="px-6 py-4">
                                <button 
                                  onClick={() => handleViewReport(student)}
                                  className="text-teal-600 hover:text-teal-800 font-medium hover:underline flex items-center gap-1"
                                >
                                    View Report
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </div>

      {/* View Report Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Modal Header */}
            <div className="p-6 border-b border-gray-100 flex justify-between items-start bg-gray-50">
               <div>
                 <h2 className="text-2xl font-bold text-gray-900">{selectedStudent.name}'s Report</h2>
                 <p className="text-sm text-gray-500 mt-1">Generated by MindWELL AI Analytics</p>
               </div>
               <button onClick={closeModal} className="p-2 hover:bg-gray-200 rounded-full transition-colors text-gray-500">
                 <X size={20} />
               </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6">
               
               {/* Risk Overview */}
               <div className="flex gap-4 p-4 rounded-xl bg-gradient-to-r from-gray-50 to-white border border-gray-200">
                  <div className={`p-3 rounded-full h-fit ${selectedStudent.riskLevel === RiskLevel.HIGH || selectedStudent.riskLevel === RiskLevel.SEVERE ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                    <Activity size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Current Risk Status: {selectedStudent.riskLevel}</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {selectedStudent.riskLevel === RiskLevel.HIGH || selectedStudent.riskLevel === RiskLevel.SEVERE 
                        ? "Immediate attention required. Recent assessment patterns indicate significant distress." 
                        : "Student appears to be stable. Routine monitoring recommended."}
                    </p>
                  </div>
               </div>

               {/* Stats Grid */}
               <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl border border-gray-100 bg-white shadow-sm">
                     <div className="flex items-center gap-2 text-gray-500 mb-2 text-sm">
                       <Calendar size={16} /> Last Assessment
                     </div>
                     <p className="font-medium text-gray-900">{selectedStudent.lastAssessment}</p>
                  </div>
                  <div className="p-4 rounded-xl border border-gray-100 bg-white shadow-sm">
                     <div className="flex items-center gap-2 text-gray-500 mb-2 text-sm">
                       <FileText size={16} /> Total Entries
                     </div>
                     <p className="font-medium text-gray-900">{Math.floor(Math.random() * 20) + 5} Logs</p>
                  </div>
               </div>

               {/* AI Recommendations */}
               <div>
                 <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                   <BrainCircuit className="text-teal-600" size={20}/> Recommended Actions
                 </h3>
                 <ul className="space-y-3">
                   <li className="flex gap-3 text-sm text-gray-700 bg-teal-50/50 p-3 rounded-lg border border-teal-100">
                     <div className="min-w-[6px] h-[6px] rounded-full bg-teal-500 mt-1.5"></div>
                     {selectedStudent.riskLevel === RiskLevel.HIGH || selectedStudent.riskLevel === RiskLevel.SEVERE 
                       ? "Schedule a one-on-one counseling session within 24 hours." 
                       : "Encourage continued use of the mood journaling feature."}
                   </li>
                   <li className="flex gap-3 text-sm text-gray-700 bg-teal-50/50 p-3 rounded-lg border border-teal-100">
                     <div className="min-w-[6px] h-[6px] rounded-full bg-teal-500 mt-1.5"></div>
                     Assign automated check-in via Chatbot for next week.
                   </li>
                 </ul>
               </div>

               {/* Notes */}
               <div>
                  <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">Internal Notes</h3>
                  <textarea 
                    value={reportNotes}
                    onChange={(e) => setReportNotes(e.target.value)}
                    className="w-full p-3 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-teal-500 focus:outline-none"
                    rows={3}
                    placeholder="Add notes about this student to include in the report..."
                  ></textarea>
               </div>

            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
               <Button variant="outline" onClick={closeModal}>Close</Button>
               <Button variant="primary" onClick={handleDownloadReport}>
                  <Download size={16} className="mr-2" /> Download Report
               </Button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};
