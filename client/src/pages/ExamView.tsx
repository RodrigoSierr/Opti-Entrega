import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Printer, Edit, Trash2 } from 'lucide-react';
import axios from 'axios';

interface Exam {
  id: number;
  patient_id: number;
  paciente_nombre: string;
  telefono: string;
  edad: number;
  // LEJOS - Ojo Derecho (OD)
  od_lejos_esfera: string;
  od_lejos_cilindro: string;
  od_lejos_eje: string;
  od_lejos_prisma: string;
  od_lejos_av: string;
  // LEJOS - Ojo Izquierdo (OI)
  oi_lejos_esfera: string;
  oi_lejos_cilindro: string;
  oi_lejos_eje: string;
  oi_lejos_prisma: string;
  oi_lejos_av: string;
  // ADD (Addition)
  add_inter: string;
  add_cerca: string;
  // DIP y Altura
  dip: string;
  altura: string;
  // Observaciones
  observaciones: string;
  // Datos administrativos
  ot: string;
  montura: string;
  montura_precio: number;
  tipo_pago: string;
  producto1: string;
  producto2: string;
  producto_precio: number;
  laboratorio: string;
  especialista: string;
  total: number;
  // Medida anterior
  medida_anterior_od: string;
  medida_anterior_oi: string;
  fecha_examen: string;
  created_at: string;
}

const ExamView: React.FC = () => {
  const { examId } = useParams();
  const [exam, setExam] = useState<Exam | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchExam = useCallback(async () => {
    try {
      const response = await axios.get(`/api/exams/${examId}`);
      setExam(response.data);
    } catch (error) {
      console.error('Error fetching exam:', error);
    } finally {
      setLoading(false);
    }
  }, [examId]);

  useEffect(() => {
    if (examId) {
      fetchExam();
    }
  }, [examId, fetchExam]);

  const handlePrint = () => {
    window.print();
  };

  const handleDelete = async () => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este examen?')) {
      try {
        await axios.delete(`/api/exams/${examId}`);
        alert('Examen eliminado exitosamente');
        window.history.back();
      } catch (error) {
        console.error('Error deleting exam:', error);
        alert('Error al eliminar el examen');
      }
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

  if (!exam) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Examen no encontrado</h2>
        <Link
          to="/exams"
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Volver a Exámenes
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link
            to="/exams"
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">EXAMEN REFRACTIVO</h1>
            <p className="text-gray-600">Paciente: {exam.paciente_nombre}</p>
          </div>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={handlePrint}
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
            title="Imprimir"
          >
            <Printer className="h-5 w-5" />
          </button>
          <Link
            to={`/exams/${examId}/edit`}
            className="p-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
            title="Editar"
          >
            <Edit className="h-5 w-5" />
          </Link>
          <button
            onClick={handleDelete}
            className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
            title="Eliminar"
          >
            <Trash2 className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Información del Paciente */}
      <div className="bg-white shadow-md rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Información del Paciente</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Nombre</label>
            <p className="text-lg text-gray-900">{exam.paciente_nombre}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Teléfono</label>
            <p className="text-lg text-gray-900">{exam.telefono}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Edad</label>
            <p className="text-lg text-gray-900">{exam.edad} años</p>
          </div>
        </div>
        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700">Fecha del Examen</label>
          <p className="text-lg text-gray-900">{new Date(exam.fecha_examen).toLocaleDateString('es-ES')}</p>
        </div>
      </div>

      {/* Tabla Principal - LEJOS */}
      <div className="bg-white shadow-md rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4 text-center">LEJOS</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-50">
                <th className="border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700">Esfera</th>
                <th className="border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700">Cilindro</th>
                <th className="border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700">Eje</th>
                <th className="border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700">Prisma</th>
                <th className="border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700">AV</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 px-3 py-2 text-center">
                  <span className="text-sm font-medium text-gray-700">OD</span>
                  <p className="text-lg text-gray-900">{exam.od_lejos_esfera || '-'}</p>
                </td>
                <td className="border border-gray-300 px-3 py-2 text-center">
                  <p className="text-lg text-gray-900">{exam.od_lejos_cilindro || '-'}</p>
                </td>
                <td className="border border-gray-300 px-3 py-2 text-center">
                  <p className="text-lg text-gray-900">{exam.od_lejos_eje || '-'}</p>
                </td>
                <td className="border border-gray-300 px-3 py-2 text-center">
                  <p className="text-lg text-gray-900">{exam.od_lejos_prisma || '-'}</p>
                </td>
                <td className="border border-gray-300 px-3 py-2 text-center">
                  <p className="text-lg text-gray-900">{exam.od_lejos_av || '-'}</p>
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-3 py-2 text-center">
                  <span className="text-sm font-medium text-gray-700">OI</span>
                  <p className="text-lg text-gray-900">{exam.oi_lejos_esfera || '-'}</p>
                </td>
                <td className="border border-gray-300 px-3 py-2 text-center">
                  <p className="text-lg text-gray-900">{exam.oi_lejos_cilindro || '-'}</p>
                </td>
                <td className="border border-gray-300 px-3 py-2 text-center">
                  <p className="text-lg text-gray-900">{exam.oi_lejos_eje || '-'}</p>
                </td>
                <td className="border border-gray-300 px-3 py-2 text-center">
                  <p className="text-lg text-gray-900">{exam.oi_lejos_prisma || '-'}</p>
                </td>
                <td className="border border-gray-300 px-3 py-2 text-center">
                  <p className="text-lg text-gray-900">{exam.oi_lejos_av || '-'}</p>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* ADD, DIP y Altura */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white shadow-md rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">ADD</h3>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">INTER:</label>
              <p className="text-lg text-gray-900">{exam.add_inter || '-'}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">CERCA:</label>
              <p className="text-lg text-gray-900">{exam.add_cerca || '-'}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white shadow-md rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">DIP</h3>
          <p className="text-lg text-gray-900">{exam.dip || '-'}</p>
        </div>
        
        <div className="bg-white shadow-md rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">ALTURA:</h3>
          <p className="text-lg text-gray-900">{exam.altura || '-'}</p>
        </div>
      </div>

      {/* Observaciones */}
      {exam.observaciones && (
        <div className="bg-white shadow-md rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">OBSERVACIONES:</h3>
          <p className="text-gray-900 whitespace-pre-wrap">{exam.observaciones}</p>
        </div>
      )}

      {/* Datos Administrativos y Medida Anterior */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Columna Izquierda - Datos Administrativos */}
        <div className="bg-white shadow-md rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Datos Administrativos</h3>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">O.T:</label>
              <p className="text-lg text-gray-900">{exam.ot || '-'}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">MONTURA:</label>
              <p className="text-lg text-gray-900">{exam.montura || '-'}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">PRECIO MONTURA:</label>
              <p className="text-lg text-gray-900">{exam.montura_precio ? formatCurrency(exam.montura_precio) : '-'}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">TIPO DE PAGO:</label>
              <p className="text-lg text-gray-900">{exam.tipo_pago || '-'}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">PRODUCTO 1:</label>
              <p className="text-lg text-gray-900">{exam.producto1 || '-'}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">PRODUCTO 2:</label>
              <p className="text-lg text-gray-900">{exam.producto2 || '-'}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">PRECIO PRODUCTO:</label>
              <p className="text-lg text-gray-900">{exam.producto_precio ? formatCurrency(exam.producto_precio) : '-'}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">LABORATORIO:</label>
              <p className="text-lg text-gray-900">{exam.laboratorio || '-'}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">ESPECIALISTA:</label>
              <p className="text-lg text-gray-900">{exam.especialista || '-'}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">TOTAL:</label>
              <p className="text-lg font-semibold text-primary-600">{formatCurrency(exam.total)}</p>
            </div>
          </div>
        </div>

        {/* Columna Derecha - Medida Anterior */}
        <div className="bg-white shadow-md rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">MEDIDA ANTERIOR</h3>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">OD:</label>
              <p className="text-lg text-gray-900">{exam.medida_anterior_od || '-'}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">OI:</label>
              <p className="text-lg text-gray-900">{exam.medida_anterior_oi || '-'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExamView; 