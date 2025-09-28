const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

async function testReports() {
  console.log('🧪 Probando endpoints de reportes...\n');

  try {
    // Test 1: Estadísticas generales
    console.log('1. Probando /reports/stats...');
    const stats = await axios.get(`${BASE_URL}/reports/stats`);
    console.log('✅ Stats:', stats.data);

    // Test 2: Estadísticas mensuales
    console.log('\n2. Probando /reports/monthly...');
    const monthly = await axios.get(`${BASE_URL}/reports/monthly`);
    console.log('✅ Monthly:', monthly.data);

    // Test 3: Top especialistas
    console.log('\n3. Probando /reports/top-specialists...');
    const specialists = await axios.get(`${BASE_URL}/reports/top-specialists`);
    console.log('✅ Specialists:', specialists.data);

    // Test 4: Exámenes recientes
    console.log('\n4. Probando /reports/recent-exams...');
    const recent = await axios.get(`${BASE_URL}/reports/recent-exams`);
    console.log('✅ Recent exams:', recent.data);

    // Test 5: Reporte completo
    console.log('\n5. Probando /reports/complete...');
    const complete = await axios.get(`${BASE_URL}/reports/complete`);
    console.log('✅ Complete report:', complete.data.length, 'registros');

    console.log('\n🎉 Todos los endpoints funcionan correctamente!');

  } catch (error) {
    console.error('❌ Error en las pruebas:', error.response?.data || error.message);
    
    if (error.code === 'ECONNREFUSED') {
      console.log('\n💡 El servidor no está corriendo. Ejecuta: npm start');
    }
  }
}

// Ejecutar las pruebas
testReports();
