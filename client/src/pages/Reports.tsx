import React, { useState, useEffect } from 'react';
import { ArrowLeft, Download, BarChart3, TrendingUp, Users, FileText, Calendar, DollarSign } from 'lucide-react';
import axios from 'axios';

interface ReportData {
  totalPatients: number;
  totalExams: number;
  totalRevenue: number;
  monthlyStats: {
    month: string;
    patients: number;
    exams: number;
    revenue: number;
  }[];
  topSpecialists: {
    especialista: string;
    exams: number;
    revenue: number;
  }[];
}

const Reports: React.FC = () => {
  const [reportData, setReportData] = useState<ReportData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dateRange] = useState('month');

  useEffect(() => {
    fetchReportData();
  }, [dateRange]);

  const fetchReportData = async () => {
    try {
      setError(null);
      
      // Usar los nuevos endpoints de reportes para mejor rendimiento
      const [statsRes, monthlyRes, specialistsRes] = await Promise.all([
        axios.get('/api/reports/stats'),
        axios.get('/api/reports/monthly'),
        axios.get('/api/reports/top-specialists')
      ]);

      const stats = statsRes.data;
      const monthlyStats = monthlyRes.data || [];
      const topSpecialists = specialistsRes.data || [];

      // Obtener datos de pacientes para estadísticas mensuales
      const patientsRes = await axios.get('/api/patients');
      const patients = patientsRes.data || [];

      // Agregar conteo de pacientes a las estadísticas mensuales
      const monthlyStatsWithPatients = monthlyStats.map((stat: any) => {
        try {
          const monthDate = new Date(stat.month.split(' ')[0] + ' 1, ' + stat.month.split(' ')[1]);
          const patientsCount = patients.filter((patient: any) => {
            const patientDate = new Date(patient.fecha);
            return patientDate.getMonth() === monthDate.getMonth() && 
                   patientDate.getFullYear() === monthDate.getFullYear();
          }).length;

          return {
            ...stat,
            patients: patientsCount
          };
        } catch (error) {
          console.error('Error processing month:', stat.month, error);
          return {
            ...stat,
            patients: 0
          };
        }
      });

      setReportData({
        totalPatients: stats.totalPatients || 0,
        totalExams: stats.totalExams || 0,
        totalRevenue: stats.totalRevenue || 0,
        monthlyStats: monthlyStatsWithPatients,
        topSpecialists: topSpecialists.map((specialist: any) => ({
          especialista: specialist.especialista || 'Sin especialista',
          exams: specialist.exams || 0,
          revenue: specialist.revenue || 0
        }))
      });
    } catch (error) {
      console.error('Error fetching report data:', error);
      setError('Error al cargar los datos del reporte. Verifica que el servidor esté funcionando.');
    } finally {
      setLoading(false);
    }
  };

  const exportToCSV = () => {
    if (!reportData) return;

    const csvContent = [
      ['Reporte de Óptica', ''],
      ['Fecha', new Date().toLocaleDateString('es-ES')],
      [''],
      ['Estadísticas Generales'],
      ['Total Pacientes', reportData.totalPatients],
      ['Total Exámenes', reportData.totalExams],
      ['Ingresos Totales', `$${reportData.totalRevenue.toFixed(2)}`],
      [''],
      ['Estadísticas Mensuales'],
      ['Mes', 'Pacientes', 'Exámenes', 'Ingresos'],
      ...reportData.monthlyStats.map(stat => [
        stat.month,
        stat.patients,
        stat.exams,
        `$${stat.revenue.toFixed(2)}`
      ]),
      [''],
      ['Top Especialistas'],
      ['Especialista', 'Exámenes', 'Ingresos'],
      ...reportData.topSpecialists.map(specialist => [
        specialist.especialista,
        specialist.exams,
        `$${specialist.revenue.toFixed(2)}`
      ]),
      
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `reporte-optica-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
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

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-500 mb-4">{error}</div>
        <button
          onClick={fetchReportData}
          className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
        >
          Reintentar
        </button>
      </div>
    );
  }

  if (!reportData) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500">No hay datos disponibles para mostrar</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => window.history.back()}
            className="text-gray-600 hover:text-gray-900 p-2 rounded-lg hover:bg-gray-100"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Reportes y Estadísticas</h1>
            <p className="text-gray-600">Análisis completo del negocio</p>
          </div>
        </div>
        <button
          onClick={exportToCSV}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
        >
          <Download className="h-4 w-4" />
          <span>Exportar CSV</span>
        </button>
      </div>

      {/* Estadísticas Generales */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white shadow-md rounded-lg p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-blue-100 text-blue-600">
              <Users className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Pacientes</p>
              <p className="text-2xl font-bold text-gray-900">{reportData.totalPatients}</p>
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
              <p className="text-2xl font-bold text-gray-900">{reportData.totalExams}</p>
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
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(reportData.totalRevenue)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white shadow-md rounded-lg p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-purple-100 text-purple-600">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Promedio por Examen</p>
              <p className="text-2xl font-bold text-gray-900">
                {reportData.totalExams > 0 ? formatCurrency(reportData.totalRevenue / reportData.totalExams) : formatCurrency(0)}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Estadísticas Mensuales */}
        <div className="bg-white shadow-md rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
            <Calendar className="h-5 w-5 mr-2" />
            Estadísticas Mensuales
          </h2>
          <div className="space-y-3">
            {reportData.monthlyStats.map((stat, index) => (
              <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-md">
                <div>
                  <div className="font-medium text-gray-900">{stat.month}</div>
                  <div className="text-sm text-gray-500">
                    {stat.patients} pacientes, {stat.exams} exámenes
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-gray-900">{formatCurrency(stat.revenue)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Especialistas */}
        <div className="bg-white shadow-md rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
            <BarChart3 className="h-5 w-5 mr-2" />
            Top Especialistas
          </h2>
          <div className="space-y-3">
            {reportData.topSpecialists.map((specialist, index) => (
              <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-md">
                <div>
                  <div className="font-medium text-gray-900">{specialist.especialista}</div>
                  <div className="text-sm text-gray-500">{specialist.exams} exámenes</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-gray-900">{formatCurrency(specialist.revenue)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      
    </div>
  );
};

export default Reports; 