import { Router, Request, Response } from 'express';
import { db, Patient } from '../database';

const router = Router();

// GET - Obtener todos los pacientes
router.get('/', (req: Request, res: Response) => {
  const query = `
    SELECT * FROM patients 
    ORDER BY created_at DESC
  `;
  
  db.all(query, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Error obteniendo pacientes' });
    }
    res.json(rows);
  });
});

// GET - Obtener paciente por ID
router.get('/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  
  db.get('SELECT * FROM patients WHERE id = ?', [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: 'Error obteniendo paciente' });
    }
    if (!row) {
      return res.status(404).json({ error: 'Paciente no encontrado' });
    }
    res.json(row);
  });
});

// POST - Crear nuevo paciente
router.post('/', (req: Request, res: Response) => {
  const { nombre, telefono, edad, ocupacion, fecha }: Patient = req.body;
  
  if (!nombre || !telefono || !edad || !fecha) {
    return res.status(400).json({ 
      error: 'Todos los campos son requeridos: nombre, telefono, edad, fecha' 
    });
  }
  
  const query = `
    INSERT INTO patients (nombre, telefono, edad, ocupacion, fecha)
    VALUES (?, ?, ?, ?, ?)
  `;
  
  db.run(query, [nombre, telefono, edad, ocupacion || '', fecha], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Error creando paciente' });
    }
    
    res.status(201).json({
      id: this.lastID,
      nombre,
      telefono,
      edad,
      ocupacion: ocupacion || '',
      fecha,
      message: 'Paciente creado exitosamente'
    });
  });
});

// PUT - Actualizar paciente
router.put('/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const { nombre, telefono, edad, ocupacion, fecha }: Patient = req.body;
  
  if (!nombre || !telefono || !edad || !fecha) {
    return res.status(400).json({ 
      error: 'Todos los campos son requeridos: nombre, telefono, edad, fecha' 
    });
  }
  
  const query = `
    UPDATE patients 
    SET nombre = ?, telefono = ?, edad = ?, ocupacion = ?, fecha = ?
    WHERE id = ?
  `;
  
  db.run(query, [nombre, telefono, edad, ocupacion || '', fecha, id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Error actualizando paciente' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Paciente no encontrado' });
    }
    
    res.json({
      id: parseInt(id),
      nombre,
      telefono,
      edad,
      ocupacion: ocupacion || '',
      fecha,
      message: 'Paciente actualizado exitosamente'
    });
  });
});

// DELETE - Eliminar paciente
router.delete('/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  
  db.run('DELETE FROM patients WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Error eliminando paciente' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Paciente no encontrado' });
    }
    
    res.json({ message: 'Paciente eliminado exitosamente' });
  });
});

// GET - Buscar pacientes por nombre
router.get('/search/:nombre', (req: Request, res: Response) => {
  const { nombre } = req.params;
  
  const query = `
    SELECT * FROM patients 
    WHERE nombre LIKE ?
    ORDER BY created_at DESC
  `;
  
  db.all(query, [`%${nombre}%`], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Error buscando pacientes' });
    }
    res.json(rows);
  });
});

export default router; 