import { Router, Request, Response } from 'express';
import { createBackup, restoreBackup, listBackups, deleteBackup } from '../backup';

const router = Router();

// GET - Listar backups
router.get('/', (req: Request, res: Response) => {
  try {
    const backups = listBackups();
    res.json(backups);
  } catch (error) {
    res.status(500).json({ error: 'Error listando backups' });
  }
});

// POST - Crear backup
router.post('/', async (req: Request, res: Response) => {
  try {
    const backupPath = await createBackup();
    res.json({ 
      message: 'Backup creado exitosamente',
      path: backupPath 
    });
  } catch (error) {
    res.status(500).json({ error: 'Error creando backup' });
  }
});

// POST - Restaurar backup
router.post('/restore', async (req: Request, res: Response) => {
  const { backupPath } = req.body;
  
  if (!backupPath) {
    return res.status(400).json({ error: 'Ruta del backup requerida' });
  }

  try {
    await restoreBackup(backupPath);
    res.json({ message: 'Backup restaurado exitosamente' });
  } catch (error) {
    res.status(500).json({ error: 'Error restaurando backup' });
  }
});

// DELETE - Eliminar backup
router.delete('/:backupPath', async (req: Request, res: Response) => {
  const { backupPath } = req.params;
  
  try {
    await deleteBackup(decodeURIComponent(backupPath));
    res.json({ message: 'Backup eliminado exitosamente' });
  } catch (error) {
    res.status(500).json({ error: 'Error eliminando backup' });
  }
});

export default router; 