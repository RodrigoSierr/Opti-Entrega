# 🥽 Sistema de Óptica - Guía Visual Paso a Paso

## 📸 **Instalación Visual**

### **PASO 1: Descargar Node.js**

**1.1 - Abrir navegador y ir a nodejs.org:**
```
┌─────────────────────────────────────────┐
│ 🌐 https://nodejs.org/                  │
│                                         │
│    [Node.js Logo]                       │
│                                         │
│    [Botón Verde: Download Node.js] ←─── │ ← HACER CLIC AQUÍ
│                                         │
└─────────────────────────────────────────┘
```

**1.2 - Descargar el archivo:**
```
┌─────────────────────────────────────────┐
│ 📁 Descargas                            │
│                                         │
│ 📄 node-v18.17.0-x64.msi ←──────────── │ ← Este archivo
│                                         │
└─────────────────────────────────────────┘
```

**1.3 - Instalar Node.js:**
```
┌─────────────────────────────────────────┐
│ 🛠️ Node.js Setup                       │
│                                         │
│    [Next] [Next] [Install] [Finish]     │
│         ↑      ↑      ↑        ↑        │
│    Hacer clic en este orden             │
└─────────────────────────────────────────┘
```

---

### **PASO 2: Usar el Sistema**

**2.1 - Buscar la carpeta del sistema:**
```
📁 C:\Opti-Entrega\
├── 📄 INICIAR_RAPIDO.bat ←─────────────── │ ← HACER DOBLE CLIC AQUÍ
├── 📁 client\
├── 📁 server\
└── 📄 README.md
```

**2.2 - Ventana que aparece:**
```
┌─────────────────────────────────────────┐
│ 🖥️ Sistema Optica - Modo Rapido        │
│                                         │
│  ██████╗ ██████╗ ████████╗██╗          │
│  ██╔══██╗██╔═══██╗╚══██╔══╝██║          │
│  ██████╔╝██████╔╝   ██║   ██║          │
│  ██╔═══╝ ██╔═══╝    ██║   ██║          │
│  ██║     ██║        ██║   ██║          │
│  ╚═╝     ╚═╝        ╚═╝   ╚═╝          │
│                                         │
│  ✅ Node.js detectado                   │
│  📦 Instalando dependencias...          │
│  🌐 INICIANDO SERVICIOS                 │
│                                         │
│  📡 Servidor: http://localhost:5000     │
│  🖥️ Cliente: http://localhost:3000      │
│                                         │
│  💡 Presiona Ctrl+C para detener       │
└─────────────────────────────────────────┘
```

**2.3 - Navegador que se abre automáticamente:**
```
┌─────────────────────────────────────────┐
│ 🌐 http://localhost:3000                │
│                                         │
│  🥽 Opti Sistema Óptica                 │
│                                         │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐    │
│  │👥       │ │📋       │ │📊       │    │
│  │Pacientes│ │Exámenes │ │Reportes │    │
│  └─────────┘ └─────────┘ └─────────┘    │
│                                         │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐    │
│  │⚙️       │ │📈       │ │📄       │    │
│  │Config   │ │Dashboard│ │Ayuda    │    │
│  └─────────┘ └─────────┘ └─────────┘    │
└─────────────────────────────────────────┘
```

---

## 🎯 **Uso del Sistema - Pantallas Principales**

### **Pantalla de Pacientes:**
```
┌─────────────────────────────────────────┐
│ 👥 Pacientes                            │
│                                         │
│ 🔍 [Buscar pacientes...]                │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ Nombre    │ Teléfono │ Edad │ Acciones│ │
│ ├─────────────────────────────────────┤ │
│ │ Juan Pérez│ 555-1234 │ 45   │👁️✏️🗑️ │ │
│ │ María López│ 555-5678│ 32   │👁️✏️🗑️ │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ [+ Nuevo Paciente]                      │
└─────────────────────────────────────────┘
```

### **Formulario de Nuevo Paciente:**
```
┌─────────────────────────────────────────┐
│ 👤 Nuevo Paciente                       │
│                                         │
│ Nombre: [________________]              │
│ Teléfono: [______________]              │
│ Edad: [____]                            │
│ Fecha: [📅 15/01/2024]                 │
│                                         │
│ [💾 Guardar] [❌ Cancelar]              │
└─────────────────────────────────────────┘
```

### **Pantalla de Exámenes:**
```
┌─────────────────────────────────────────┐
│ 📋 Exámenes                             │
│                                         │
│ 🔍 [Buscar exámenes...]                 │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ Paciente   │ Fecha    │ Doctor │ Total│ │
│ ├─────────────────────────────────────┤ │
│ │ Juan Pérez │15/01/24  │ Dr. A  │$500 │ │
│ │ María López│14/01/24  │ Dr. B  │$750 │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ [+ Nuevo Examen]                        │
└─────────────────────────────────────────┘
```

---

## ⚠️ **Señales de que Todo Está Bien**

### **✅ Ventana negra funcionando:**
```
┌─────────────────────────────────────────┐
│ 🖥️ Sistema Optica - Modo Rapido        │
│                                         │
│ ✅ Node.js detectado                    │
│ ✅ Dependencias instaladas              │
│ ✅ Servidor iniciado                    │
│ ✅ Cliente iniciado                     │
│ ✅ Backup automático activado           │
│                                         │
│ 📡 Servidor: http://localhost:5000      │
│ 🖥️ Cliente: http://localhost:3000       │
│                                         │
│ 💡 Presiona Ctrl+C para detener        │
└─────────────────────────────────────────┘
```

### **✅ Navegador funcionando:**
- Se abre automáticamente
- Muestra el menú del sistema
- Puedes hacer clic en las opciones
- Las páginas cargan correctamente

---

## ❌ **Señales de Problemas**

### **❌ Error en ventana negra:**
```
┌─────────────────────────────────────────┐
│ ❌ ERROR: Node.js no está instalado     │
│                                         │
│ Por favor instala Node.js desde:        │
│ https://nodejs.org/                     │
│                                         │
│ [Presiona cualquier tecla para cerrar]  │
└─────────────────────────────────────────┘
```

### **❌ Navegador no se abre:**
- La ventana negra aparece pero el navegador no se abre
- **Solución**: Esperar 2-3 minutos, luego abrir navegador y escribir `localhost:3000`

### **❌ Página no carga:**
- El navegador se abre pero muestra error
- **Solución**: Refrescar la página (F5) o cerrar todo y volver a empezar

---

## 📞 **Cuándo Llamar al Soporte**

### **Llamar si:**
- ❌ No puedes instalar Node.js
- ❌ El sistema no inicia después de 3 intentos
- ❌ Aparecen mensajes de error que no entiendes
- ❌ El sistema se cierra solo constantemente

### **NO llamar si:**
- ✅ El sistema tarda en cargar (es normal)
- ✅ Aparecen mensajes en la ventana negra (es normal)
- ✅ El navegador no se abre inmediatamente (esperar 2-3 minutos)

---

**¡Recuerda: El sistema está diseñado para ser fácil!** 🎉

*Si sigues estos pasos visuales, todo funcionará perfectamente.*
