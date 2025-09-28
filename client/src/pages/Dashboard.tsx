import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, FileText, DollarSign, Plus, Eye, Calendar } from 'lucide-react';
import axios from 'axios';

interface DashboardStats {
  totalPatients: number;
  totalExams: number;
  totalRevenue: number;
  recentExams: any[];
  recentPatients: any[];
}

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats>({
    totalPatients: 0,
    totalExams: 0,
    totalRevenue: 0,
    recentExams: [],
    recentPatients: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [patientsResponse, examsResponse] = await Promise.all([
        axios.get('/api/patients'),
        axios.get('/api/exams')
      ]);

      const patients = patientsResponse.data;
      const exams = examsResponse.data;

      const totalRevenue = exams.reduce((sum: number, exam: any) => sum + (exam.monto_total || 0), 0);

      setStats({
        totalPatients: patients.length,
        totalExams: exams.length,
        totalRevenue,
        recentExams: exams.slice(0, 5),
        recentPatients: patients.slice(0, 5)
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Resumen del sistema de gestión óptica</p>
        </div>
        <div className="flex space-x-2">
          <Link
            to="/patients/new"
            className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors flex items-center space-x-2"
          >
            <Plus className="h-4 w-4" />
            <span>Nuevo Paciente</span>
          </Link>
          <Link
            to="/exams/new"
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
          >
            <FileText className="h-4 w-4" />
            <span>Nuevo Examen</span>
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white shadow-md rounded-lg p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-blue-100 text-blue-600">
              <Users className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Pacientes</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalPatients}</p>
            </div>
          </div>
        </div>

        <div className="bg-white shadow-md rounded-lg p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-green-100 text-green-600">
              <FileText className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Exámenes</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalExams}</p>
            </div>
          </div>
        </div>

        <div className="bg-white shadow-md rounded-lg p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-yellow-100 text-yellow-600">
              <DollarSign className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Ingresos Totales</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(stats.totalRevenue)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Exams */}
        <div className="bg-white shadow-md rounded-lg">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Exámenes Recientes</h3>
          </div>
          <div className="p-6">
            {stats.recentExams.length > 0 ? (
              <div className="space-y-4">
                {stats.recentExams.map((exam) => (
                  <div key={exam.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{exam.paciente_nombre}</p>
                      <p className="text-sm text-gray-600">
                        {new Date(exam.fecha_examen).toLocaleDateString('es-ES')}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium text-gray-900">
                        {formatCurrency(exam.monto_total)}
                      </span>
                      <Link
                        to={`/exams/${exam.id}`}
                        className="text-blue-600 hover:text-blue-700"
                      >
                        <Eye className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-4">No hay exámenes recientes</p>
            )}
            <div className="mt-4">
              <Link
                to="/exams"
                className="text-primary-600 hover:text-primary-700 text-sm font-medium"
              >
                Ver todos los exámenes →
              </Link>
            </div>
          </div>
        </div>

        {/* Recent Patients */}
        <div className="bg-white shadow-md rounded-lg">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Pacientes Recientes</h3>
          </div>
          <div className="p-6">
            {stats.recentPatients.length > 0 ? (
              <div className="space-y-4">
                {stats.recentPatients.map((patient) => (
                  <div key={patient.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{patient.nombre}</p>
                      <p className="text-sm text-gray-600">{patient.telefono}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-600">{patient.edad} años</span>
                      <Link
                        to={`/patients/${patient.id}/prescription`}
                        className="text-blue-600 hover:text-blue-700"
                      >
                        <Eye className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-4">No hay pacientes recientes</p>
            )}
            <div className="mt-4">
              <Link
                to="/patients"
                className="text-primary-600 hover:text-primary-700 text-sm font-medium"
              >
                Ver todos los pacientes →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white shadow-md rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Acciones Rápidas</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Link
            to="/patients/new"
            className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Users className="h-5 w-5 text-primary-600 mr-3" />
            <span className="font-medium">Nuevo Paciente</span>
          </Link>
          <Link
            to="/exams/new"
            className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <FileText className="h-5 w-5 text-green-600 mr-3" />
            <span className="font-medium">Nuevo Examen</span>
          </Link>
          <Link
            to="/patients"
            className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Eye className="h-5 w-5 text-blue-600 mr-3" />
            <span className="font-medium">Ver Pacientes</span>
          </Link>
          <Link
            to="/exams"
            className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Calendar className="h-5 w-5 text-purple-600 mr-3" />
            <span className="font-medium">Ver Exámenes</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard; 