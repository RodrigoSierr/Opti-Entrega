import { db } from './database';
import * as fs from 'fs';
import * as path from 'path';

const createBackupFile = (sourcePath: string, backupPath: string, resolve: (value: string) => void, reject: (reason: any) => void) => {
  try {
    fs.copyFileSync(sourcePath, backupPath);
    console.log(`✅ Backup creado: ${backupPath}`);
    resolve(backupPath);
  } catch (error) {
    console.error('❌ Error creando backup:', error);
    reject(error);
  }
};

export const createBackup = (): Promise<string> => {
  return new Promise((resolve, reject) => {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const backupPath = path.join(__dirname, '..', '..', 'backups', `opti-backup-${timestamp}.db`);
    
    // Crear directorio de backups si no existe
    const backupDir = path.dirname(backupPath);
    if (!fs.existsSync(backupDir)) {
      fs.mkdirSync(backupDir, { recursive: true });
    }

    // Crear backup
    const sourcePath = path.join(__dirname, '..', '..', 'opti.db');
    
    // Esperar a que la base de datos se cree si no existe
    if (!fs.existsSync(sourcePath)) {
      console.log('⏳ Esperando a que se cree la base de datos...');
      setTimeout(() => {
        if (fs.existsSync(sourcePath)) {
          createBackupFile(sourcePath, backupPath, resolve, reject);
        } else {
          // En lugar de rechazar con error, simplemente logear y resolver
          console.log('ℹ️ Base de datos aún no disponible para backup, se intentará en la próxima ejecución');
          resolve('backup-skipped');
        }
      }, 2000);
      return;
    }
    
    createBackupFile(sourcePath, backupPath, resolve, reject);
  });
};

export const restoreBackup = (backupPath: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    const targetPath = path.join(__dirname, '..', '..', 'opti.db');
    
    if (!fs.existsSync(backupPath)) {
      reject(new Error('Archivo de backup no encontrado'));
      return;
    }

    try {
      fs.copyFileSync(backupPath, targetPath);
      console.log(`✅ Backup restaurado desde: ${backupPath}`);
      resolve();
    } catch (error) {
      console.error('❌ Error restaurando backup:', error);
      reject(error);
    }
  });
};

export const listBackups = (): string[] => {
  const backupDir = path.join(__dirname, '..', '..', 'backups');
  
  if (!fs.existsSync(backupDir)) {
    return [];
  }

  return fs.readdirSync(backupDir)
    .filter(file => file.endsWith('.db'))
    .map(file => path.join(backupDir, file))
    .sort()
    .reverse();
};

export const deleteBackup = (backupPath: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (!fs.existsSync(backupPath)) {
      reject(new Error('Archivo de backup no encontrado'));
      return;
    }

    try {
      fs.unlinkSync(backupPath);
      console.log(`✅ Backup eliminado: ${backupPath}`);
      resolve();
    } catch (error) {
      console.error('❌ Error eliminando backup:', error);
      reject(error);
    }
  });
}; 