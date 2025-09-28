import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Patients from './pages/Patients';
import Exams from './pages/Exams';
import NewPatient from './pages/NewPatient';
import NewExam from './pages/NewExam';
import PatientPrescription from './pages/PatientPrescription';
import ExamView from './pages/ExamView';
import EditExam from './pages/EditExam';
import EditPatient from './pages/EditPatient';
import Reports from './pages/Reports';
import Settings from './pages/Settings';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/patients" element={<Patients />} />
            <Route path="/exams" element={<Exams />} />
            <Route path="/patients/new" element={<NewPatient />} />
            <Route path="/patients/:id/edit" element={<EditPatient />} />
            <Route path="/exams/new" element={<NewExam />} />
            <Route path="/patients/:patientId/prescription" element={<PatientPrescription />} />
            <Route path="/exams/:examId" element={<ExamView />} />
            <Route path="/exams/:examId/edit" element={<EditExam />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App; 