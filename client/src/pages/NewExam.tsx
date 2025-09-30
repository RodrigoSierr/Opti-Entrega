import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, ArrowLeft } from 'lucide-react';
import axios from 'axios';

interface Patient {
  id: number;
  nombre: string;
  telefono: string;
  edad: number;
  ocupacion: string;
}

const NewExam: React.FC = () => {
  const navigate = useNavigate();
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    patient_id: '',
    // LEJOS - Ojo Derecho (OD)
    od_lejos_esfera: '',
    od_lejos_cilindro: '',
    od_lejos_eje: '',
    od_lejos_prisma: '',
    od_lejos_av: '',
    // LEJOS - Ojo Izquierdo (OI)
    oi_lejos_esfera: '',
    oi_lejos_cilindro: '',
    oi_lejos_eje: '',
    oi_lejos_prisma: '',
    oi_lejos_av: '',
    // ADD (Addition)
    add_inter: '',
    add_cerca: '',
    // DIP y Altura
    dip: '',
    altura: '',
    // Observaciones
    observaciones: '',
    // Datos administrativos
    ot: '',
    montura: '',
    montura_precio: 0,
    tipo_pago: '',
    producto1: '',
    producto2: '',
    producto_precio: 0,
    laboratorio: '',
    especialista: '',
    total: 0,
    // Medida anterior
    medida_anterior_od: '',
    medida_anterior_oi: '',
    fecha_examen: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const response = await axios.get('/api/patients');
        setPatients(response.data);
      } catch (error) {
        console.error('Error fetching patients:', error);
      }
    };
    fetchPatients();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'montura_precio' || name === 'producto_precio' || name === 'total' 
        ? parseFloat(value) || 0 
        : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await axios.post('/api/exams', {
        ...formData,
        patient_id: parseInt(formData.patient_id),
        total: parseFloat(formData.total.toString()) || 0
      });
      
      navigate('/exams');
    } catch (error: any) {
      setError(error.response?.data?.error || 'Error al crear el examen');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-6">
        <button
          onClick={() => navigate(-1)}
          className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">EXAMEN REFRACTIVO</h1>
          <p className="text-gray-600">Registra el examen oftalmológico completo</p>
        </div>
      </div>

      {/* Form */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
              {error}
            </div>
          )}

          {/* Paciente y Fecha */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="patient_id" className="block text-sm font-medium text-gray-700 mb-2">
              Paciente *
            </label>
            <select
              id="patient_id"
              name="patient_id"
              value={formData.patient_id}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="">Seleccionar paciente</option>
              {patients.map(patient => (
                <option key={patient.id} value={patient.id}>
                  {patient.nombre} - {patient.telefono}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="fecha_examen" className="block text-sm font-medium text-gray-700 mb-2">
              Fecha del Examen *
            </label>
            <input
              type="date"
              id="fecha_examen"
              name="fecha_examen"
              value={formData.fecha_examen}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            </div>
          </div>

          {/* Tabla Principal - LEJOS */}
          <div className="border border-gray-200 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">LEJOS</h3>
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
                    <td className="border border-gray-300 px-3 py-2">
                      <input
                        type="text"
                        name="od_lejos_esfera"
                        value={formData.od_lejos_esfera}
                        onChange={handleChange}
                        className="w-full px-2 py-1 border-0 focus:outline-none focus:ring-0"
                        placeholder="OD"
                      />
                    </td>
                    <td className="border border-gray-300 px-3 py-2">
                      <input
                        type="text"
                        name="od_lejos_cilindro"
                        value={formData.od_lejos_cilindro}
                        onChange={handleChange}
                        className="w-full px-2 py-1 border-0 focus:outline-none focus:ring-0"
                        placeholder=""
                      />
                    </td>
                    <td className="border border-gray-300 px-3 py-2">
                      <input
                        type="text"
                        name="od_lejos_eje"
                        value={formData.od_lejos_eje}
                        onChange={handleChange}
                        className="w-full px-2 py-1 border-0 focus:outline-none focus:ring-0"
                        placeholder=""
                      />
                    </td>
                    <td className="border border-gray-300 px-3 py-2">
                      <input
                        type="text"
                        name="od_lejos_prisma"
                        value={formData.od_lejos_prisma}
                        onChange={handleChange}
                        className="w-full px-2 py-1 border-0 focus:outline-none focus:ring-0"
                        placeholder=""
                      />
                    </td>
                    <td className="border border-gray-300 px-3 py-2">
                      <input
                        type="text"
                        name="od_lejos_av"
                        value={formData.od_lejos_av}
                        onChange={handleChange}
                        className="w-full px-2 py-1 border-0 focus:outline-none focus:ring-0"
                        placeholder=""
                      />
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-3 py-2">
                      <input
                        type="text"
                        name="oi_lejos_esfera"
                        value={formData.oi_lejos_esfera}
                        onChange={handleChange}
                        className="w-full px-2 py-1 border-0 focus:outline-none focus:ring-0"
                        placeholder="OI"
                      />
                    </td>
                    <td className="border border-gray-300 px-3 py-2">
                      <input
                        type="text"
                        name="oi_lejos_cilindro"
                        value={formData.oi_lejos_cilindro}
                        onChange={handleChange}
                        className="w-full px-2 py-1 border-0 focus:outline-none focus:ring-0"
                        placeholder=""
                      />
                    </td>
                    <td className="border border-gray-300 px-3 py-2">
                <input
                  type="text"
                        name="oi_lejos_eje"
                        value={formData.oi_lejos_eje}
                  onChange={handleChange}
                        className="w-full px-2 py-1 border-0 focus:outline-none focus:ring-0"
                        placeholder=""
                      />
                    </td>
                    <td className="border border-gray-300 px-3 py-2">
                <input
                  type="text"
                        name="oi_lejos_prisma"
                        value={formData.oi_lejos_prisma}
                  onChange={handleChange}
                        className="w-full px-2 py-1 border-0 focus:outline-none focus:ring-0"
                        placeholder=""
                      />
                    </td>
                    <td className="border border-gray-300 px-3 py-2">
                <input
                  type="text"
                        name="oi_lejos_av"
                        value={formData.oi_lejos_av}
                  onChange={handleChange}
                        className="w-full px-2 py-1 border-0 focus:outline-none focus:ring-0"
                        placeholder=""
                />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* ADD y DIP */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="border border-gray-200 rounded-lg p-4">
              <h4 className="text-md font-semibold text-gray-900 mb-3">ADD</h4>
              <div className="space-y-3">
              <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">INTER:</label>
                <input
                  type="text"
                    name="add_inter"
                    value={formData.add_inter}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder=""
                />
              </div>
              <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">CERCA:</label>
                <input
                  type="text"
                    name="add_cerca"
                    value={formData.add_cerca}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder=""
                />
              </div>
            </div>
          </div>

          <div className="border border-gray-200 rounded-lg p-4">
              <h4 className="text-md font-semibold text-gray-900 mb-3">DIP</h4>
                <input
                  type="text"
                name="dip"
                value={formData.dip}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="__ / __"
                />
              </div>
            
            <div className="border border-gray-200 rounded-lg p-4">
              <h4 className="text-md font-semibold text-gray-900 mb-3">ALTURA:</h4>
                <input
                  type="text"
                name="altura"
                value={formData.altura}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder=""
                />
              </div>
            </div>

          {/* Observaciones */}
          <div className="border border-gray-200 rounded-lg p-4">
            <h4 className="text-md font-semibold text-gray-900 mb-3">OBSERVACIONES:</h4>
            <textarea
              name="observaciones"
              value={formData.observaciones}
              onChange={handleChange}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Observaciones del examen..."
            />
          </div>

          {/* Datos Administrativos y Medida Anterior */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Columna Izquierda - Datos Administrativos */}
            <div className="space-y-4">
              <h4 className="text-md font-semibold text-gray-900">Datos Administrativos</h4>
              <div className="space-y-3">
              <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">O.T:</label>
                <input
                  type="text"
                    name="ot"
                    value={formData.ot}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder=""
                />
              </div>
              <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">MONTURA:</label>
                <input
                  type="text"
                    name="montura"
                    value={formData.montura}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder=""
                />
              </div>
              <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">PRECIO MONTURA:</label>
                <input
                  type="number"
                    name="montura_precio"
                    value={formData.montura_precio}
                  onChange={handleChange}
                  step="0.01"
                  min="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="0.00"
                />
              </div>
              <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">TIPO DE PAGO:</label>
                <select
                    name="tipo_pago"
                    value={formData.tipo_pago}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">Seleccionar tipo de pago</option>
                  <option value="Efectivo">Efectivo</option>
                  <option value="Tarjeta">Tarjeta</option>
                  <option value="Transferencia">Transferencia</option>
                  <option value="Cheque">Cheque</option>
                </select>
              </div>
              <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">PRODUCTO 1:</label>
                <input
                  type="text"
                    name="producto1"
                    value={formData.producto1}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder=""
                />
              </div>
              <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">PRODUCTO 2:</label>
                <input
                  type="text"
                    name="producto2"
                    value={formData.producto2}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder=""
                />
              </div>
              <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">PRECIO PRODUCTO:</label>
                <input
                  type="number"
                    name="producto_precio"
                    value={formData.producto_precio}
                  onChange={handleChange}
                  step="0.01"
                  min="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="0.00"
                />
              </div>
              <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">LABORATORIO:</label>
                <input
                  type="text"
                  name="laboratorio"
                  value={formData.laboratorio}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder=""
                />
              </div>
              <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">ESPECIALISTA:</label>
                <input
                    type="text"
                    name="especialista"
                    value={formData.especialista}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder=""
                />
              </div>
              <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">TOTAL:</label>
                <input
                  type="number"
                    name="total"
                    value={formData.total}
                  onChange={handleChange}
                  step="0.01"
                  min="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="0.00"
                />
              </div>
              </div>
            </div>

            {/* Columna Derecha - Medida Anterior */}
            <div className="space-y-4">
              <h4 className="text-md font-semibold text-gray-900">MEDIDA ANTERIOR</h4>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">OD:</label>
                  <input
                    type="text"
                    name="medida_anterior_od"
                    value={formData.medida_anterior_od}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder=""
                  />
                </div>
              <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">OI:</label>
                <input
                    type="text"
                    name="medida_anterior_oi"
                    value={formData.medida_anterior_oi}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder=""
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-end space-x-3 pt-6">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
            >
              {loading ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              ) : (
                <Save className="h-4 w-4" />
              )}
              <span>{loading ? 'Guardando...' : 'Guardar Examen'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewExam; 