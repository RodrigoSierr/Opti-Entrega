import express from 'express';
import cors from 'cors';
import { Database } from 'sqlite3';
import { initDatabase } from './database';
import { migrateDatabase } from './migration';
import patientRoutes from './routes/patients';
import examRoutes from './routes/exams';
import backupRoutes from './routes/backup';
import reportsRoutes from './routes/reports';
import { backupScheduler } from './scheduler';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/patients', patientRoutes);
app.use('/api/exams', examRoutes);
app.use('/api/backup', backupRoutes);
app.use('/api/reports', reportsRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Sistema de Óptica funcionando correctamente' });
});

// Initialize database, run migration and start server
initDatabase().then(() => {
  return migrateDatabase();
}).then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
    console.log(`📊 API disponible en http://localhost:${PORT}/api`);
    
    // Iniciar backup automático
    backupScheduler.startAutoBackup('weekly');
  });
}).catch(err => {
  console.error('Error inicializando la base de datos:', err);
  process.exit(1);
}); 