import React, { useState, useEffect } from 'react';
import { ArrowLeft, Save, Settings as SettingsIcon, Eye, Download, Upload } from 'lucide-react';
import axios from 'axios';

interface SystemConfig {
  opticaName: string;
  opticaAddress: string;
  opticaPhone: string;
  opticaEmail: string;
  logoUrl: string;
  primaryColor: string;
  backupFrequency: 'daily' | 'weekly' | 'monthly';
  autoBackup: boolean;
}

const Settings: React.FC = () => {
  const [config, setConfig] = useState<SystemConfig>({
    opticaName: 'Óptica Central',
    opticaAddress: 'Av. Principal 123, Ciudad',
    opticaPhone: '555-123-4567',
    opticaEmail: 'info@optica-central.com',
    logoUrl: '',
    primaryColor: '#3B82F6',
    backupFrequency: 'weekly',
    autoBackup: true
  });
  const [saving, setSaving] = useState(false);
  const [backups, setBackups] = useState<string[]>([]);

  useEffect(() => {
    fetchBackups();
  }, []);

  const fetchBackups = async () => {
    try {
      const response = await axios.get('/api/backup');
      setBackups(response.data);
    } catch (error) {
      console.error('Error fetching backups:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      // Guardar configuración en localStorage por ahora
      localStorage.setItem('optiConfig', JSON.stringify(config));
      
      // Aplicar cambios visuales
      document.documentElement.style.setProperty('--primary-color', config.primaryColor);
      
      alert('Configuración guardada exitosamente');
    } catch (error) {
      console.error('Error saving config:', error);
      alert('Error al guardar la configuración');
    } finally {
      setSaving(false);
    }
  };

  const handleCreateBackup = async () => {
    try {
      await axios.post('/api/backup');
      alert('Backup creado exitosamente');
      fetchBackups();
    } catch (error) {
      console.error('Error creating backup:', error);
      alert('Error al crear backup');
    }
  };

  const handleRestoreBackup = async (backupPath: string) => {
    if (window.confirm('¿Estás seguro de que quieres restaurar este backup? Se perderán los datos actuales.')) {
      try {
        await axios.post('/api/backup/restore', { backupPath });
        alert('Backup restaurado exitosamente. El sistema se reiniciará.');
        window.location.reload();
      } catch (error) {
        console.error('Error restoring backup:', error);
        alert('Error al restaurar backup');
      }
    }
  };

  const handleDeleteBackup = async (backupPath: string) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este backup?')) {
      try {
        await axios.delete(`/api/backup/${encodeURIComponent(backupPath)}`);
        alert('Backup eliminado exitosamente');
        fetchBackups();
      } catch (error) {
        console.error('Error deleting backup:', error);
        alert('Error al eliminar backup');
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={() => window.history.back()}
          className="text-gray-600 hover:text-gray-900 p-2 rounded-lg hover:bg-gray-100"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Configuración del Sistema</h1>
          <p className="text-gray-600">Personaliza tu sistema de óptica</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Configuración General */}
        <div className="bg-white shadow-md rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
            <SettingsIcon className="h-5 w-5 mr-2" />
            Información de la Óptica
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nombre de la Óptica *
              </label>
              <input
                type="text"
                value={config.opticaName}
                onChange={(e) => setConfig({...config, opticaName: e.target.value})}
                required
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Dirección
              </label>
              <input
                type="text"
                value={config.opticaAddress}
                onChange={(e) => setConfig({...config, opticaAddress: e.target.value})}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Teléfono
                </label>
                <input
                  type="tel"
                  value={config.opticaPhone}
                  onChange={(e) => setConfig({...config, opticaPhone: e.target.value})}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={config.opticaEmail}
                  onChange={(e) => setConfig({...config, opticaEmail: e.target.value})}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Color Principal
              </label>
              <input
                type="color"
                value={config.primaryColor}
                onChange={(e) => setConfig({...config, primaryColor: e.target.value})}
                className="block w-full h-10 border border-gray-300 rounded-md shadow-sm"
              />
            </div>

            <div className="flex items-center space-x-4">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={config.autoBackup}
                  onChange={(e) => setConfig({...config, autoBackup: e.target.checked})}
                  className="rounded border-gray-300 text-primary-600 shadow-sm focus:border-primary-300 focus:ring focus:ring-primary-200 focus:ring-opacity-50"
                />
                <span className="ml-2 text-sm text-gray-700">Backup automático</span>
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Frecuencia de Backup
              </label>
              <select
                value={config.backupFrequency}
                onChange={(e) => setConfig({...config, backupFrequency: e.target.value as any})}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="daily">Diario</option>
                <option value="weekly">Semanal</option>
                <option value="monthly">Mensual</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              <Save className="h-4 w-4" />
              <span>{saving ? 'Guardando...' : 'Guardar Configuración'}</span>
            </button>
          </form>
        </div>

        {/* Gestión de Backups */}
        <div className="bg-white shadow-md rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
            <Download className="h-5 w-5 mr-2" />
            Gestión de Backups
          </h2>

          <div className="space-y-4">
            <button
              onClick={handleCreateBackup}
              className="w-full px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
            >
              <Download className="h-4 w-4" />
              <span>Crear Backup Manual</span>
            </button>

            <div className="border-t pt-4">
              <h3 className="text-lg font-medium text-gray-900 mb-3">Backups Disponibles</h3>
              {backups.length > 0 ? (
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {backups.map((backup, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                      <div className="flex-1">
                        <div className="text-sm font-medium text-gray-900">
                          {backup.split('/').pop()?.replace('.db', '')}
                        </div>
                        <div className="text-xs text-gray-500">
                          {backup}
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleRestoreBackup(backup)}
                          className="text-blue-600 hover:text-blue-900 p-1"
                          title="Restaurar"
                        >
                          <Upload className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteBackup(backup)}
                          className="text-red-600 hover:text-red-900 p-1"
                          title="Eliminar"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  No hay backups disponibles
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings; 