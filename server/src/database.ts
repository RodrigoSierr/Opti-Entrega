import { Database } from 'sqlite3';

export const db = new Database('./opti.db');

export interface Patient {
  id?: number;
  nombre: string;
  telefono: string;
  edad: number;
  fecha: string;
  created_at?: string;
}

export interface Exam {
  id?: number;
  patient_id: number;
  // Datos del paciente
  paciente_nombre?: string;
  telefono?: string;
  edad?: number;
  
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
  luna: string;
  laboratorio: string;
  especialista: string;
  total: number;
  
  // Medida anterior
  medida_anterior_od: string;
  medida_anterior_oi: string;
  
  fecha_examen: string;
  created_at?: string;
}

export const initDatabase = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      // Tabla de pacientes
      db.run(`
        CREATE TABLE IF NOT EXISTS patients (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          nombre TEXT NOT NULL,
          telefono TEXT NOT NULL,
          edad INTEGER NOT NULL,
          fecha TEXT NOT NULL,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `);

      // Tabla de exámenes
      db.run(`
        CREATE TABLE IF NOT EXISTS exams (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          patient_id INTEGER NOT NULL,
          od_lejos_esfera TEXT,
          od_lejos_cilindro TEXT,
          od_lejos_eje TEXT,
          od_lejos_prisma TEXT,
          od_lejos_av TEXT,
          oi_lejos_esfera TEXT,
          oi_lejos_cilindro TEXT,
          oi_lejos_eje TEXT,
          oi_lejos_prisma TEXT,
          oi_lejos_av TEXT,
          add_inter TEXT,
          add_cerca TEXT,
          dip TEXT,
          altura TEXT,
          observaciones TEXT,
          ot TEXT,
          montura TEXT,
          luna TEXT,
          laboratorio TEXT,
          especialista TEXT,
          total REAL,
          medida_anterior_od TEXT,
          medida_anterior_oi TEXT,
          fecha_examen TEXT NOT NULL,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (patient_id) REFERENCES patients (id)
        )
      `, (err) => {
        if (err) {
          console.error('Error creando tablas:', err);
          reject(err);
        } else {
          console.log('✅ Base de datos inicializada correctamente');
          resolve();
        }
      });
    });
  });
}; 