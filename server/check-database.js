const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'opti.db');
const db = new sqlite3.Database(dbPath);

console.log('🔍 Verificando estructura de la base de datos...\n');

// Verificar si la base de datos existe
db.get("SELECT name FROM sqlite_master WHERE type='table'", (err, row) => {
  if (err) {
    console.error('❌ Error accediendo a la base de datos:', err.message);
    return;
  }

  if (!row) {
    console.log('❌ No se encontraron tablas en la base de datos');
    return;
  }

  console.log('✅ Base de datos encontrada\n');

  // Verificar estructura de la tabla patients
  console.log('📋 Verificando tabla patients...');
  db.all("PRAGMA table_info(patients)", (err, rows) => {
    if (err) {
      console.error('❌ Error verificando tabla patients:', err.message);
    } else {
      console.log('✅ Tabla patients:');
      rows.forEach(row => {
        console.log(`   - ${row.name} (${row.type})`);
      });
    }

    // Verificar estructura de la tabla exams
    console.log('\n📋 Verificando tabla exams...');
    db.all("PRAGMA table_info(exams)", (err, rows) => {
      if (err) {
        console.error('❌ Error verificando tabla exams:', err.message);
      } else {
        console.log('✅ Tabla exams:');
        rows.forEach(row => {
          console.log(`   - ${row.name} (${row.type})`);
        });
      }

      // Verificar datos en las tablas
      console.log('\n📊 Verificando datos...');
      db.get("SELECT COUNT(*) as count FROM patients", (err, row) => {
        if (err) {
          console.error('❌ Error contando pacientes:', err.message);
        } else {
          console.log(`✅ Pacientes: ${row.count}`);
        }

        db.get("SELECT COUNT(*) as count FROM exams", (err, row) => {
          if (err) {
            console.error('❌ Error contando exámenes:', err.message);
          } else {
            console.log(`✅ Exámenes: ${row.count}`);
          }

          // Mostrar algunos datos de ejemplo
          if (row.count > 0) {
            console.log('\n📝 Datos de ejemplo en exams:');
            db.get("SELECT * FROM exams LIMIT 1", (err, exam) => {
              if (err) {
                console.error('❌ Error obteniendo ejemplo:', err.message);
              } else {
                console.log('✅ Ejemplo de examen:', exam);
              }
              db.close();
            });
          } else {
            console.log('\n💡 No hay exámenes en la base de datos');
            db.close();
          }
        });
      });
    });
  });
});
