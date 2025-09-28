import { createBackup } from './backup';

class BackupScheduler {
  private intervals: NodeJS.Timeout[] = [];

  startAutoBackup(frequency: 'daily' | 'weekly' | 'monthly' = 'weekly') {
    // Limpiar intervalos existentes
    this.stopAutoBackup();

    const intervalMs = this.getIntervalMs(frequency);
    
    // Crear backup inicial
    this.createBackup();
    
    // Programar backups automáticos
    const interval = setInterval(() => {
      this.createBackup();
    }, intervalMs);

    this.intervals.push(interval);
    
    console.log(`✅ Backup automático programado: ${frequency}`);
  }

  stopAutoBackup() {
    this.intervals.forEach(interval => clearInterval(interval));
    this.intervals = [];
    console.log('🛑 Backup automático detenido');
  }

  private getIntervalMs(frequency: 'daily' | 'weekly' | 'monthly'): number {
    switch (frequency) {
      case 'daily':
        return 24 * 60 * 60 * 1000; // 24 horas
      case 'weekly':
        return 7 * 24 * 60 * 60 * 1000; // 7 días
      case 'monthly':
        return 30 * 24 * 60 * 60 * 1000; // 30 días
      default:
        return 7 * 24 * 60 * 60 * 1000; // Semanal por defecto
    }
  }

  private async createBackup() {
    try {
      const backupPath = await createBackup();
      if (backupPath === 'backup-skipped') {
        console.log('ℹ️ Backup automático omitido - base de datos aún no disponible');
      } else {
        console.log(`✅ Backup automático creado: ${backupPath}`);
      }
    } catch (error) {
      console.error('❌ Error en backup automático:', error);
    }
  }
}

export const backupScheduler = new BackupScheduler(); 