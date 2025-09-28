# 🥽 Opti Sistema Óptica - Guía de Instalación para Cliente

## 📋 Información del Sistema

- **Versión**: 1.2
- **Fecha**: 2024
- **Desarrollador**: Tu Nombre/Empresa
- **Soporte**: soporte@tu-empresa.com

## 🚀 Instalación Súper Rápida (2 pasos)

### **Requisitos del Sistema**
- Windows 10/11, macOS, o Linux
- Node.js 18.0 o superior
- 2GB RAM mínimo
- 1GB espacio en disco

### **Paso 1: Instalar Node.js**
1. Ve a: **https://nodejs.org/**
2. Descarga la versión **LTS** (recomendada)
3. Instala siguiendo las instrucciones del instalador
4. Reinicia la computadora después de instalar

### **Paso 2: Iniciar el Sistema**
1. Descomprime el archivo del sistema
2. **Doble clic** en `INICIAR_RAPIDO.bat`
3. ¡Listo! El sistema se abrirá automáticamente en: **http://localhost:3000**

## 🎯 **¡ESO ES TODO!** 

El script `INICIAR_RAPIDO.bat` hace automáticamente:
- ✅ Verifica que Node.js esté instalado
- ✅ Instala todas las dependencias necesarias
- ✅ Inicia el servidor y cliente
- ✅ Abre el navegador automáticamente

## 📱 Uso del Sistema

### **Primera Vez**
1. **Crear Pacientes**: Ve a "Pacientes" → "Nuevo Paciente"
2. **Crear Exámenes**: Ve a "Exámenes" → "Nuevo Examen"
3. **Ver Recetas**: Haz clic en el ícono de ojo (👁️) junto a cualquier paciente

### **Funcionalidades Principales**
- ✅ **Gestión de Pacientes**: Registro, búsqueda, edición
- ✅ **Exámenes Oftalmológicos**: Medidas completas, prescripciones
- ✅ **Visualización de Recetas**: Vista detallada e impresión
- ✅ **Dashboard**: Estadísticas y resumen financiero
- ✅ **Búsqueda Avanzada**: Por nombre, teléfono, doctor

## 🖨️ Impresión de Recetas

1. Ve a "Pacientes"
2. Haz clic en el ícono de ojo (👁️) junto al paciente
3. Selecciona la receta que quieres imprimir
4. Haz clic en "Imprimir"
5. El documento se abrirá optimizado para impresión

## 🛠️ Métodos Alternativos de Instalación

### **Método Manual (Solo si INICIAR_RAPIDO.bat no funciona)**

Si por alguna razón `INICIAR_RAPIDO.bat` no funciona, puedes usar:

#### **Opción A: Instalación Completa**
1. Ejecutar `INSTALAR_SISTEMA.bat`
2. Luego ejecutar `INICIAR_SISTEMA.bat`

#### **Opción B: Comandos Manuales**
```bash
# Instalar dependencias
npm run install-all

# Iniciar sistema
npm run dev
```

## 🔧 Configuración Avanzada

### **Cambiar Puerto del Sistema**
Editar archivo `server/src/index.ts`:
```typescript
const PORT = process.env.PORT || 5000; // Cambiar 5000 por el puerto deseado
```

### **Configurar para Producción**
```bash
# Construir para producción
npm run build

# Iniciar solo servidor
npm run server
```

### **Backup de Base de Datos**
```bash
# Copiar el archivo de base de datos
cp opti.db backup-$(date +%Y%m%d).db
```

## 📞 Soporte Técnico

### **Problemas Comunes**

**1. Error "Node.js no está instalado"**
- Instala Node.js desde: https://nodejs.org/
- Reinicia la computadora después de instalar
- Vuelve a ejecutar `INICIAR_RAPIDO.bat`

**2. Error "Port already in use"**
```bash
# Cerrar aplicación que use el puerto
netstat -ano | findstr :3000
taskkill /PID [número_del_proceso]
```

**3. Error de dependencias**
```bash
# Reinstalar dependencias
Remove-Item -Recurse -Force node_modules
npm run install-all
```

**4. El sistema no inicia**
1. Cierra todas las ventanas del sistema
2. Ejecuta `INICIAR_RAPIDO.bat` de nuevo
3. Si persiste el problema, contacta al soporte técnico

**5. Base de datos corrupta**
```bash
# Restaurar desde backup
cp backup-20240101.db opti.db
```

### **Contacto de Soporte**
- 📧 **Email**: soporte@tu-empresa.com
- 📱 **WhatsApp**: +52 1 234 567 8900
- 🌐 **Sitio web**: https://tu-empresa.com/soporte

## 📊 Características del Sistema

### **Gestión de Pacientes**
- ✅ Registro completo con nombre, teléfono, edad
- ✅ Búsqueda por nombre o teléfono
- ✅ Edición y eliminación de registros
- ✅ Historial completo de recetas

### **Sistema de Exámenes**
- ✅ Medidas de lejos (OD, OI, DIP)
- ✅ Medidas de cerca (OD, OI, otros)
- ✅ Agudeza visual (AV OD, AV OI)
- ✅ Información del profesional y laboratorio
- ✅ Cálculo automático de montos

### **Visualización y Reportes**
- ✅ Vista detallada de exámenes
- ✅ Lista de recetas por paciente
- ✅ Impresión profesional optimizada
- ✅ Dashboard con estadísticas
- ✅ Reportes financieros

## 🔒 Seguridad y Mantenimiento

### **Recomendaciones de Seguridad**
- ✅ Mantener el sistema actualizado
- ✅ Hacer backups regulares de la base de datos
- ✅ No compartir credenciales de acceso
- ✅ Usar antivirus actualizado

### **Mantenimiento Regular**
- ✅ Backup semanal de la base de datos
- ✅ Verificar funcionamiento del sistema
- ✅ Limpiar archivos temporales
- ✅ Actualizar Node.js cuando sea necesario

## 🎯 **Resumen de Instalación**

### **Para Usuarios Nuevos:**
1. ✅ Instalar Node.js desde https://nodejs.org/
2. ✅ Descomprimir el sistema
3. ✅ Doble clic en `INICIAR_RAPIDO.bat`
4. ✅ ¡Listo! El sistema se abre en http://localhost:3000

### **Para Uso Diario:**
- ✅ Solo ejecutar `INICIAR_RAPIDO.bat`
- ✅ El sistema se inicia automáticamente

## 📈 Próximas Actualizaciones

### **Versión 1.1 (Próximamente)**
- 🔐 Sistema de usuarios y contraseñas
- 📊 Reportes avanzados
- 📱 Mejoras en la interfaz móvil
- 🖨️ Más opciones de impresión

### **Versión 2.0 (Futuro)**
- ☁️ Sincronización en la nube
- 📱 Aplicación móvil nativa
- 🤖 Inteligencia artificial
- 🔗 Integración con otros sistemas

## 📄 Licencia y Términos

Este software está bajo licencia MIT. El uso comercial está permitido.

**Términos de Soporte:**
- Soporte técnico incluido por 6 meses
- Actualizaciones menores gratuitas
- Capacitación inicial incluida

---

**¡Gracias por elegir Opti Sistema Óptica!**

*Para cualquier duda o problema, no dudes en contactarnos.* 