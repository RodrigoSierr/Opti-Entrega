import { db } from './database';

export const migrateDatabase = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      console.log('🔄 Iniciando migración de la base de datos...');

      // Migrar tabla de pacientes primero
      migratePatientsTable(() => {
        // Luego migrar tabla de exámenes
        migrateExamsTable(resolve, reject);
      });
    });
  });
};

const migratePatientsTable = (callback: () => void) => {
  // Verificar si la tabla patients existe
  db.get("SELECT name FROM sqlite_master WHERE type='table' AND name='patients'", (err, row) => {
    if (err) {
      console.log('❌ Error verificando tabla patients:', err);
      callback();
      return;
    }

    if (!row) {
      console.log('ℹ️ Tabla patients no existe, se creará con la nueva estructura');
      callback();
      return;
    }

    // Verificar si ya tiene el campo ocupacion
    db.all("PRAGMA table_info(patients)", (err, columns) => {
      if (err) {
        console.log('❌ Error verificando estructura de patients:', err);
        callback();
        return;
      }

      const hasOcupacion = columns.some((col: any) => col.name === 'ocupacion');

      if (hasOcupacion) {
        console.log('✅ Tabla patients ya tiene el campo ocupacion');
        callback();
        return;
      }

      // Agregar el campo ocupacion
      console.log('🔄 Agregando campo ocupacion a tabla patients...');
      db.run("ALTER TABLE patients ADD COLUMN ocupacion TEXT", (err) => {
        if (err) {
          console.log('❌ Error agregando campo ocupacion:', err);
        } else {
          console.log('✅ Campo ocupacion agregado a tabla patients');
        }
        callback();
      });
    });
  });
};

const migrateExamsTable = (resolve: () => void, reject: (err: any) => void) => {
  // Verificar si la tabla exams existe
  db.get("SELECT name FROM sqlite_master WHERE type='table' AND name='exams'", (err, row) => {
    if (err) {
      console.log('❌ Error verificando tabla exams:', err);
      reject(err);
      return;
    }

    if (!row) {
      console.log('ℹ️ Tabla exams no existe, se creará con la nueva estructura');
      createNewTable();
      return;
    }

    // Verificar la estructura actual de la tabla
    db.all("PRAGMA table_info(exams)", (err, columns) => {
      if (err) {
        console.log('❌ Error verificando estructura de la tabla:', err);
        reject(err);
        return;
      }

      // Verificar si ya tiene la nueva estructura
      const hasNewStructure = columns.some((col: any) => col.name === 'od_lejos_esfera');
      const hasOldStructure = columns.some((col: any) => col.name === 'od_lejos');

      if (hasNewStructure) {
        console.log('✅ La tabla ya tiene la nueva estructura');
        resolve();
        return;
      }

      if (hasOldStructure) {
        console.log('🔄 Migrando desde estructura antigua...');
        migrateFromOldStructure();
      } else {
        console.log('ℹ️ Estructura desconocida, creando nueva tabla');
        createNewTable();
      }
    });
  });

  const createNewTable = () => {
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
        montura_precio REAL,
        tipo_pago TEXT,
        producto1 TEXT,
        producto2 TEXT,
        producto_precio REAL,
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
        console.log('❌ Error creando tabla:', err);
        reject(err);
        return;
      }
      console.log('✅ Tabla creada con nueva estructura');
      resolve();
    });
  };

  const migrateFromOldStructure = () => {
    console.log('🔄 Iniciando migración de datos...');
    
    // Crear tabla temporal con nueva estructura
    db.run(`
      CREATE TABLE exams_new (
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
        montura_precio REAL,
        tipo_pago TEXT,
        producto1 TEXT,
        producto2 TEXT,
        producto_precio REAL,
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
        console.log('❌ Error creando tabla temporal:', err);
        reject(err);
        return;
      }

      console.log('✅ Tabla temporal creada');

      // Verificar si hay datos para migrar
      db.get("SELECT COUNT(*) as count FROM exams", (err, row: any) => {
        if (err) {
          console.log('❌ Error contando registros:', err);
          reject(err);
          return;
        }

        if (row && row.count > 0) {
          console.log(`📊 Migrando ${row.count} registros existentes...`);
          
          // Migrar datos existentes a la nueva estructura
          db.run(`
            INSERT INTO exams_new (
              patient_id, fecha_examen, created_at,
              od_lejos_esfera, oi_lejos_esfera, dip,
              montura, laboratorio, total
            )
            SELECT 
              patient_id, fecha_examen, created_at,
              od_lejos, oi_lejos, dip_lejos,
              montura, laboratorio, monto_total
            FROM exams
          `, (err) => {
            if (err) {
              console.log('❌ Error migrando datos:', err);
              reject(err);
              return;
            }

            console.log('✅ Datos migrados exitosamente');
            completeMigration();
          });
        } else {
          console.log('ℹ️ No hay datos existentes para migrar');
          completeMigration();
        }
      });
    });

    const completeMigration = () => {
      // Eliminar tabla antigua
      db.run('DROP TABLE IF EXISTS exams', (err) => {
        if (err) {
          console.log('❌ Error eliminando tabla antigua:', err);
          reject(err);
          return;
        }

        console.log('✅ Tabla antigua eliminada');

        // Renombrar tabla nueva
        db.run('ALTER TABLE exams_new RENAME TO exams', (err) => {
          if (err) {
            console.log('❌ Error renombrando tabla:', err);
            reject(err);
            return;
          }

          console.log('✅ Migración completada exitosamente');
          resolve();
        });
      });
    };
  };
};