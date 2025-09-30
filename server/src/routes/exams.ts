import { Router, Request, Response } from 'express';
import { db, Exam } from '../database';

const router = Router();

// GET - Obtener todos los exámenes con datos del paciente
router.get('/', (req: Request, res: Response) => {
  const query = `
    SELECT e.*, p.nombre as paciente_nombre, p.telefono, p.edad
    FROM exams e
    JOIN patients p ON e.patient_id = p.id
    ORDER BY e.created_at DESC
  `;
  
  db.all(query, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Error obteniendo exámenes' });
    }
    res.json(rows);
  });
});

// GET - Obtener examen por ID
router.get('/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  
  const query = `
    SELECT e.*, p.nombre as paciente_nombre, p.telefono, p.edad
    FROM exams e
    JOIN patients p ON e.patient_id = p.id
    WHERE e.id = ?
  `;
  
  db.get(query, [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: 'Error obteniendo examen' });
    }
    if (!row) {
      return res.status(404).json({ error: 'Examen no encontrado' });
    }
    res.json(row);
  });
});

// GET - Obtener exámenes por paciente
router.get('/patient/:patientId', (req: Request, res: Response) => {
  const { patientId } = req.params;
  
  const query = `
    SELECT e.*, p.nombre as paciente_nombre, p.telefono, p.edad
    FROM exams e
    JOIN patients p ON e.patient_id = p.id
    WHERE e.patient_id = ?
    ORDER BY e.created_at DESC
  `;
  
  db.all(query, [patientId], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Error obteniendo exámenes del paciente' });
    }
    res.json(rows);
  });
});

// POST - Crear nuevo examen
router.post('/', (req: Request, res: Response) => {
  const {
    patient_id,
    od_lejos_esfera,
    od_lejos_cilindro,
    od_lejos_eje,
    od_lejos_prisma,
    od_lejos_av,
    oi_lejos_esfera,
    oi_lejos_cilindro,
    oi_lejos_eje,
    oi_lejos_prisma,
    oi_lejos_av,
    add_inter,
    add_cerca,
    dip,
    altura,
    observaciones,
    ot,
    montura,
    montura_precio,
    tipo_pago,
    producto1,
    producto2,
    producto_precio,
    laboratorio,
    especialista,
    total,
    medida_anterior_od,
    medida_anterior_oi,
    fecha_examen
  }: Exam = req.body;
  
  if (!patient_id || !fecha_examen) {
    return res.status(400).json({ 
      error: 'patient_id y fecha_examen son campos requeridos' 
    });
  }
  
  const query = `
    INSERT INTO exams (
      patient_id, od_lejos_esfera, od_lejos_cilindro, od_lejos_eje, od_lejos_prisma, od_lejos_av,
      oi_lejos_esfera, oi_lejos_cilindro, oi_lejos_eje, oi_lejos_prisma, oi_lejos_av,
      add_inter, add_cerca, dip, altura, observaciones, ot, montura, montura_precio, tipo_pago, producto1, producto2, producto_precio, laboratorio,
      especialista, total, medida_anterior_od, medida_anterior_oi, fecha_examen
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;
  
  const values = [
    patient_id, od_lejos_esfera, od_lejos_cilindro, od_lejos_eje, od_lejos_prisma, od_lejos_av,
    oi_lejos_esfera, oi_lejos_cilindro, oi_lejos_eje, oi_lejos_prisma, oi_lejos_av,
    add_inter, add_cerca, dip, altura, observaciones, ot, montura, montura_precio, tipo_pago, producto1, producto2, producto_precio, laboratorio,
    especialista, total, medida_anterior_od, medida_anterior_oi, fecha_examen
  ];
  
  db.run(query, values, function(err) {
    if (err) {
      return res.status(500).json({ error: 'Error creando examen' });
    }
    
    res.status(201).json({
      id: this.lastID,
      patient_id,
      fecha_examen,
      message: 'Examen creado exitosamente'
    });
  });
});

// PUT - Actualizar examen
router.put('/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const {
    patient_id,
    od_lejos_esfera,
    od_lejos_cilindro,
    od_lejos_eje,
    od_lejos_prisma,
    od_lejos_av,
    oi_lejos_esfera,
    oi_lejos_cilindro,
    oi_lejos_eje,
    oi_lejos_prisma,
    oi_lejos_av,
    add_inter,
    add_cerca,
    dip,
    altura,
    observaciones,
    ot,
    montura,
    montura_precio,
    tipo_pago,
    producto1,
    producto2,
    producto_precio,
    laboratorio,
    especialista,
    total,
    medida_anterior_od,
    medida_anterior_oi,
    fecha_examen
  }: Exam = req.body;
  
  if (!patient_id || !fecha_examen) {
    return res.status(400).json({ 
      error: 'patient_id y fecha_examen son campos requeridos' 
    });
  }
  
  const query = `
    UPDATE exams 
    SET patient_id = ?, od_lejos_esfera = ?, od_lejos_cilindro = ?, od_lejos_eje = ?, od_lejos_prisma = ?, od_lejos_av = ?,
        oi_lejos_esfera = ?, oi_lejos_cilindro = ?, oi_lejos_eje = ?, oi_lejos_prisma = ?, oi_lejos_av = ?,
        add_inter = ?, add_cerca = ?, dip = ?, altura = ?, observaciones = ?, ot = ?, montura = ?, montura_precio = ?, tipo_pago = ?, producto1 = ?, producto2 = ?, producto_precio = ?, laboratorio = ?,
        especialista = ?, total = ?, medida_anterior_od = ?, medida_anterior_oi = ?, fecha_examen = ?
    WHERE id = ?
  `;
  
  const values = [
    patient_id, od_lejos_esfera, od_lejos_cilindro, od_lejos_eje, od_lejos_prisma, od_lejos_av,
    oi_lejos_esfera, oi_lejos_cilindro, oi_lejos_eje, oi_lejos_prisma, oi_lejos_av,
    add_inter, add_cerca, dip, altura, observaciones, ot, montura, montura_precio, tipo_pago, producto1, producto2, producto_precio, laboratorio,
    especialista, total, medida_anterior_od, medida_anterior_oi, fecha_examen, id
  ];
  
  db.run(query, values, function(err) {
    if (err) {
      return res.status(500).json({ error: 'Error actualizando examen' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Examen no encontrado' });
    }
    
    res.json({
      id: parseInt(id),
      message: 'Examen actualizado exitosamente'
    });
  });
});

// DELETE - Eliminar examen
router.delete('/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  
  db.run('DELETE FROM exams WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Error eliminando examen' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Examen no encontrado' });
    }
    
    res.json({ message: 'Examen eliminado exitosamente' });
  });
});

export default router; 