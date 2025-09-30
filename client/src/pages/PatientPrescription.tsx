import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Printer, Eye } from 'lucide-react';
import axios from 'axios';

interface Patient {
  id: number;
  nombre: string;
  telefono: string;
  edad: number;
  ocupacion: string;
  fecha: string;
  created_at: string;
}

interface Prescription {
  id: number;
  patient_id: number;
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

const PatientPrescription: React.FC = () => {
  const { patientId } = useParams<{ patientId: string }>();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);

  const fetchPatientData = useCallback(async () => {
    try {
      const [patientResponse, prescriptionsResponse] = await Promise.all([
        axios.get(`/api/patients/${patientId}`),
        axios.get(`/api/exams/patient/${patientId}`)
      ]);
      
      setPatient(patientResponse.data);
      setPrescriptions(prescriptionsResponse.data);
    } catch (error) {
      console.error('Error fetching patient data:', error);
    } finally {
      setLoading(false);
    }
  }, [patientId]);

  useEffect(() => {
    if (patientId) {
      fetchPatientData();
    }
  }, [patientId, fetchPatientData]);

  const handlePrint = () => {
    window.print();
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

  if (!patient) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Paciente no encontrado</h2>
        <Link
          to="/patients"
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Volver a Pacientes
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <Link
            to="/patients"
            className="text-gray-600 hover:text-gray-900 p-2 rounded-lg hover:bg-gray-100 no-print"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Receta del Paciente</h1>
            <p className="text-gray-600">{patient.nombre}</p>
          </div>
        </div>
        <div className="flex space-x-2 no-print">
          <button
            onClick={handlePrint}
            className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors flex items-center space-x-2"
          >
            <Printer className="h-4 w-4" />
            <span>Imprimir</span>
          </button>
        </div>
      </div>

      {/* Patient Info */}
      <div className="bg-white shadow-md rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Información del Paciente</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Nombre</label>
            <p className="text-lg text-gray-900">{patient.nombre}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Teléfono</label>
            <p className="text-lg text-gray-900">{patient.telefono}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Edad</label>
            <p className="text-lg text-gray-900">{patient.edad} años</p>
          </div>
        </div>
      </div>

      {/* Prescriptions List */}
      <div className="bg-white shadow-md rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            Recetas ({prescriptions.length})
          </h3>
        </div>
        
        {prescriptions.length > 0 ? (
          <div className="divide-y divide-gray-200">
            {prescriptions.map((prescription) => (
              <div key={prescription.id} className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-lg font-medium text-gray-900">
                      Receta #{prescription.id}
                    </h4>
                    <p className="text-sm text-gray-600">
                      Fecha: {new Date(prescription.fecha_examen).toLocaleDateString('es-ES')}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedPrescription(selectedPrescription?.id === prescription.id ? null : prescription)}
                    className="text-primary-600 hover:text-primary-700 p-2 rounded-lg hover:bg-primary-50"
                  >
                    <Eye className="h-5 w-5" />
                  </button>
                </div>

                {selectedPrescription?.id === prescription.id && (
                  <div className="bg-gray-50 rounded-lg p-6 space-y-6 prescription-item">
                    {/* Medidas Lejos */}
                    <div>
                      <h5 className="text-md font-semibold text-gray-900 mb-3">Medidas Lejos</h5>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700">OD Lejos</label>
                          <p className="text-lg text-gray-900">{prescription.od_lejos_esfera || 'N/A'}</p>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700">OI Lejos</label>
                          <p className="text-lg text-gray-900">{prescription.oi_lejos_esfera || 'N/A'}</p>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700">DIP Lejos</label>
                          <p className="text-lg text-gray-900">{prescription.dip || 'N/A'}</p>
                        </div>
                      </div>
                    </div>

                    {/* Medidas Cerca */}
                    <div>
                      <h5 className="text-md font-semibold text-gray-900 mb-3">Medidas Cerca</h5>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700">OD Cerca</label>
                          <p className="text-lg text-gray-900">{prescription.add_cerca || 'N/A'}</p>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700">OI Cerca</label>
                          <p className="text-lg text-gray-900">{prescription.oi_lejos_av || 'N/A'}</p>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700">Otros Cerca</label>
                          <p className="text-lg text-gray-900">{prescription.observaciones || 'N/A'}</p>
                        </div>
                      </div>
                    </div>

                    {/* Agudeza Visual */}
                    <div>
                      <h5 className="text-md font-semibold text-gray-900 mb-3">Agudeza Visual</h5>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700">AV OD</label>
                          <p className="text-lg text-gray-900">{prescription.od_lejos_av || 'N/A'}</p>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700">AV OI</label>
                          <p className="text-lg text-gray-900">{prescription.oi_lejos_av || 'N/A'}</p>
                        </div>
                      </div>
                    </div>

                    {/* Profesional y Producto */}
                    <div>
                      <h5 className="text-md font-semibold text-gray-900 mb-3">Profesional y Producto</h5>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700">Doctor</label>
                          <p className="text-lg text-gray-900">{prescription.especialista || 'N/A'}</p>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700">Material</label>
                          <p className="text-lg text-gray-900">{prescription.laboratorio || 'N/A'}</p>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700">Montura</label>
                          <p className="text-lg text-gray-900">{prescription.montura || 'N/A'}</p>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700">Laboratorio</label>
                          <p className="text-lg text-gray-900">{prescription.laboratorio || 'N/A'}</p>
                        </div>
                      </div>
                    </div>

                    {/* Montos */}
                    <div>
                      <h5 className="text-md font-semibold text-gray-900 mb-3">Montos</h5>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700">Precio Montura</label>
                          <p className="text-lg text-gray-900">{prescription.montura_precio ? formatCurrency(prescription.montura_precio) : 'N/A'}</p>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700">Precio Producto</label>
                          <p className="text-lg text-gray-900">{prescription.producto_precio ? formatCurrency(prescription.producto_precio) : 'N/A'}</p>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700">Monto Total</label>
                          <p className="text-lg font-semibold text-primary-600">{formatCurrency(prescription.total)}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-500 mb-4">
              No hay recetas registradas para este paciente
            </div>
            <Link
              to={`/exams/new?patientId=${patientId}`}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700"
            >
              Crear Nueva Receta
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientPrescription; 