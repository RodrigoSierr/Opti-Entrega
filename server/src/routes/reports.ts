import { Router, Request, Response } from 'express';
import { db } from '../database';

const router = Router();

// GET - Obtener estadísticas generales
router.get('/stats', (req: Request, res: Response) => {
  const query = `
    SELECT 
      COALESCE((SELECT COUNT(*) FROM patients), 0) as totalPatients,
      COALESCE((SELECT COUNT(*) FROM exams), 0) as totalExams,
      COALESCE((SELECT SUM(total) FROM exams), 0) as totalRevenue
  `;
  
  db.get(query, [], (err, row) => {
    if (err) {
      console.error('Error en stats query:', err);
      return res.status(500).json({ error: 'Error obteniendo estadísticas' });
    }
    res.json(row);
  });
});

// GET - Obtener estadísticas mensuales
router.get('/monthly', (req: Request, res: Response) => {
  const query = `
    SELECT 
      strftime('%Y-%m', fecha_examen) as month,
      COUNT(*) as exams,
      COALESCE(SUM(total), 0) as revenue
    FROM exams 
    WHERE fecha_examen IS NOT NULL AND fecha_examen >= date('now', '-6 months')
    GROUP BY strftime('%Y-%m', fecha_examen)
    ORDER BY month DESC
  `;
  
  db.all(query, [], (err, rows) => {
    if (err) {
      console.error('Error en monthly query:', err);
      return res.status(500).json({ error: 'Error obteniendo estadísticas mensuales' });
    }
    
    // Si no hay datos, devolver array vacío
    if (!rows || rows.length === 0) {
      return res.json([]);
    }
    
    // Formatear los meses para mostrar en español
    const formattedRows = rows.map((row: any) => ({
      month: new Date(row.month + '-01').toLocaleDateString('es-ES', { 
        month: 'long', 
        year: 'numeric' 
      }),
      exams: row.exams,
      revenue: row.revenue
    }));
    
    res.json(formattedRows);
  });
});

// GET - Obtener top especialistas
router.get('/top-specialists', (req: Request, res: Response) => {
  const query = `
    SELECT 
      COALESCE(especialista, 'Sin especialista') as especialista,
      COUNT(*) as exams,
      COALESCE(SUM(total), 0) as revenue
    FROM exams 
    GROUP BY COALESCE(especialista, 'Sin especialista')
    ORDER BY exams DESC, revenue DESC
    LIMIT 5
  `;
  
  db.all(query, [], (err, rows) => {
    if (err) {
      console.error('Error en top-specialists query:', err);
      return res.status(500).json({ error: 'Error obteniendo top especialistas' });
    }
    
    // Si no hay datos, devolver array vacío
    if (!rows || rows.length === 0) {
      return res.json([]);
    }
    
    res.json(rows);
  });
});

// GET - Obtener exámenes recientes
router.get('/recent-exams', (req: Request, res: Response) => {
  const query = `
    SELECT 
      e.id,
      COALESCE(p.nombre, 'Sin nombre') as paciente_nombre,
      COALESCE(e.especialista, 'Sin especialista') as especialista,
      e.fecha_examen,
      COALESCE(e.total, 0) as total
    FROM exams e
    LEFT JOIN patients p ON e.patient_id = p.id
    ORDER BY e.fecha_examen DESC
    LIMIT 10
  `;
  
  db.all(query, [], (err, rows) => {
    if (err) {
      console.error('Error en recent-exams query:', err);
      return res.status(500).json({ error: 'Error obteniendo exámenes recientes' });
    }
    
    // Si no hay datos, devolver array vacío
    if (!rows || rows.length === 0) {
      return res.json([]);
    }
    
    res.json(rows);
  });
});

// GET - Obtener reporte completo
router.get('/complete', (req: Request, res: Response) => {
  const { startDate, endDate } = req.query;
  
  let dateFilter = '';
  let params: string[] = [];
  
  if (startDate && endDate) {
    dateFilter = 'WHERE e.fecha_examen BETWEEN ? AND ?';
    params = [startDate as string, endDate as string];
  }
  
  const query = `
    SELECT 
      e.*,
      COALESCE(p.nombre, 'Sin nombre') as paciente_nombre,
      p.telefono,
      p.edad
    FROM exams e
    LEFT JOIN patients p ON e.patient_id = p.id
    ${dateFilter}
    ORDER BY e.fecha_examen DESC
  `;
  
  db.all(query, params, (err, rows) => {
    if (err) {
      console.error('Error en complete query:', err);
      return res.status(500).json({ error: 'Error obteniendo reporte completo' });
    }
    
    // Si no hay datos, devolver array vacío
    if (!rows || rows.length === 0) {
      return res.json([]);
    }
    
    res.json(rows);
  });
});

// GET - Obtener estadísticas por especialista
router.get('/by-specialist', (req: Request, res: Response) => {
  const query = `
    SELECT 
      COALESCE(especialista, 'Sin especialista') as especialista,
      COUNT(*) as totalExams,
      COALESCE(SUM(total), 0) as totalRevenue,
      COALESCE(AVG(total), 0) as averageRevenue,
      MIN(fecha_examen) as firstExam,
      MAX(fecha_examen) as lastExam
    FROM exams 
    GROUP BY COALESCE(especialista, 'Sin especialista')
    ORDER BY totalRevenue DESC
  `;
  
  db.all(query, [], (err, rows) => {
    if (err) {
      console.error('Error en by-specialist query:', err);
      return res.status(500).json({ error: 'Error obteniendo estadísticas por especialista' });
    }
    
    // Si no hay datos, devolver array vacío
    if (!rows || rows.length === 0) {
      return res.json([]);
    }
    
    res.json(rows);
  });
});

// GET - Obtener estadísticas por paciente
router.get('/by-patient', (req: Request, res: Response) => {
  const query = `
    SELECT 
      COALESCE(p.nombre, 'Sin nombre') as paciente_nombre,
      p.telefono,
      p.edad,
      COUNT(e.id) as totalExams,
      COALESCE(SUM(e.total), 0) as totalSpent,
      COALESCE(AVG(e.total), 0) as averageSpent,
      MIN(e.fecha_examen) as firstExam,
      MAX(e.fecha_examen) as lastExam
    FROM patients p
    LEFT JOIN exams e ON p.id = e.patient_id
    GROUP BY p.id, p.nombre, p.telefono, p.edad
    ORDER BY totalSpent DESC
  `;
  
  db.all(query, [], (err, rows) => {
    if (err) {
      console.error('Error en by-patient query:', err);
      return res.status(500).json({ error: 'Error obteniendo estadísticas por paciente' });
    }
    
    // Si no hay datos, devolver array vacío
    if (!rows || rows.length === 0) {
      return res.json([]);
    }
    
    res.json(rows);
  });
});

export default router;
