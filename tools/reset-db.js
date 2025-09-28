const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'server', 'opti.db');

if (fs.existsSync(dbPath)) {
  fs.rmSync(dbPath);
  console.log('✅ Base de datos eliminada:', dbPath);
} else {
  console.log('ℹ️ No existe base de datos para eliminar');
}

console.log('💡 Al iniciar el servidor se recreará automáticamente con la nueva estructura');


