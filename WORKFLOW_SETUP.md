# Workflow de Setup - Sistema de 2 Pasos

## 📋 Flujo Completo

```
1. Usuario entra a una sección (ej: /youtube/likes)
   ↓
2. Ve el SetupPanel con indicador de progreso
   ↓
3. PASO 1: Selecciona dispositivos
   - DispositivosPanel muestra todos los dispositivos
   - Usuario selecciona los que quiere usar
   - Click en "Siguiente"
   ↓
4. PASO 2: Configuración (SettingsModule)
   - Renderiza formulario según la sección:
     * Likes: tipo + link + cantidad
     * Comentarios: link + cantidad + comentarios personalizados
     * Compartidas: link + cantidad
     * Suscripciones: perfil objetivo + cantidad
   - Usuario llena los campos
   - Click en "Siguiente"
   ↓
5. Modal de Confirmación
   - Muestra resumen de la configuración
   - Usuario confirma
   ↓
6. onComplete callback
   - Recibe settings completos con dispositivosIds
   - Hace llamado al API correspondiente
   - Redirige a /tareas/{tarea_id}
```

## 🏗️ Arquitectura de Componentes

### **SetupPanel** (Orquestador)
```tsx
<SetupPanel
  seccion="likes"                    // 'likes' | 'comentarios' | 'compartidas' | 'suscripciones'
  plataforma="youtube"                // 'youtube' | 'tiktok'
  onComplete={(settings) => {...}}   // Callback con settings completos
/>
```

**Responsabilidades:**
- Maneja el estado del paso actual ('dispositivos' | 'settings')
- Muestra indicador de progreso visual
- Coordina entre DispositivosPanel y SettingsModule
- Pasa dispositivosSeleccionados del context al callback final

**Estados:**
- `currentStep`: Controla qué vista mostrar
- Usa `useDispositivos()` para obtener selección

---

### **DispositivosPanel** (Paso 1)
**Características:**
- Grid de dispositivos con DispositivoCard
- Botón "Actualizar" con loading state
- Botones "Seleccionar/Deseleccionar Todo"
- Contador de seleccionados
- Estados: loading, error, empty

**No necesita props** - usa el context directamente

---

### **SettingsModule** (Paso 2)
```tsx
<SettingsModule
  seccion="likes"
  plataforma="youtube"
  onNext={(settings) => {...}}
  onBack={() => {...}}
  selectedDevicesCount={3}
/>
```

**Renderiza diferentes formularios según `seccion`:**

#### Likes
- Tipo: positivo/negativo
- Link del video
- Cantidad de likes

#### Comentarios
- Link del video
- Cantidad de comentarios
- Lista de comentarios personalizados (agregar/remover)

#### Compartidas
- Link del video
- Cantidad de compartidas

#### Suscripciones
- Perfil objetivo
- Cantidad de suscripciones/follows

**Estilos dinámicos por plataforma:**
- YouTube: rojo (`bg-red-600`, `border-red-500`)
- TikTok: rosa (`bg-pink-600`, `border-pink-500`)

---

## 💻 Implementación en Páginas

### Ejemplo: YouTube Likes

```tsx
'use client';

import SetupPanel from '@/components/SetupPanel';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';

export default function YouTubeLikes() {
  const router = useRouter();

  const handleComplete = async (settings: any) => {
    try {
      // Extraer datos
      const { dispositivosIds, tipo, linkVideo, cantidadLikes } = settings;
      
      // Llamar al API
      const response = await api.iniciarLikesYoutube(
        dispositivosIds,
        tipo,
        linkVideo,
        cantidadLikes
      );
      
      // Redirigir a la tarea
      router.push(`/tareas/${response.tarea_id}`);
    } catch (error) {
      console.error('Error:', error);
      alert('Error al iniciar la automatización');
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">YouTube - Likes</h1>
        <p className="text-gray-400">Configuración de automatización de likes</p>
      </div>

      <SetupPanel
        seccion="likes"
        plataforma="youtube"
        onComplete={handleComplete}
      />
    </div>
  );
}
```

---

## 📦 Estructura de Datos

### Settings Object (según sección)

**Likes:**
```ts
{
  dispositivosIds: string[],
  plataforma: 'youtube' | 'tiktok',
  tipo: 'positivo' | 'negativo',
  linkVideo: string,
  cantidadLikes: number
}
```

**Comentarios:**
```ts
{
  dispositivosIds: string[],
  plataforma: 'youtube' | 'tiktok',
  linkVideo: string,
  cantidadComentarios: number,
  comentariosPersonalizados: string[]
}
```

**Compartidas:**
```ts
{
  dispositivosIds: string[],
  plataforma: 'youtube' | 'tiktok',
  linkVideo: string,
  cantidadCompartidas: number
}
```

**Suscripciones:**
```ts
{
  dispositivosIds: string[],
  plataforma: 'youtube' | 'tiktok',
  perfilObjetivo: string,
  cantidadSuscripciones: number
}
```

---

## 🎨 Indicador de Progreso

```
┌─────────────────────────────────────────────┐
│  [1✓]───────────[2]                         │
│  Dispositivos   Configuración               │
└─────────────────────────────────────────────┘
```

- **Paso Activo**: Color de la plataforma (rojo/rosa)
- **Paso Completado**: Check mark con color de fondo
- **Paso Pendiente**: Gris

---

## ✅ Validaciones

### Paso 1 (Dispositivos)
- ✅ Al menos 1 dispositivo seleccionado

### Paso 2 (Settings)

**Likes:**
- ✅ Link del video no vacío

**Comentarios:**
- ✅ Link del video no vacío
- ✅ Al menos 1 comentario personalizado

**Compartidas:**
- ✅ Link del video no vacío

**Suscripciones:**
- ✅ Perfil objetivo no vacío

---

## 🔄 Navegación

### Botones

**Paso 1:**
- `Siguiente` → Va al paso 2 (solo si hay dispositivos seleccionados)

**Paso 2:**
- `Atrás` → Regresa al paso 1
- `Siguiente` → Muestra modal de confirmación

**Modal:**
- `Cancelar` → Cierra modal
- `Ejecutar` → Llama a `onComplete()` con settings

---

## 🎯 Próximos Pasos

1. ✅ Implementar SetupPanel en todas las secciones
2. ⏳ Crear página `/tareas/[id]` para ver estado de ejecución
3. ⏳ Conectar con el backend (llamadas a API)
4. ⏳ Implementar WebSocket para updates en tiempo real
5. ⏳ Agregar persistencia de selección en localStorage

---

## 📝 Ejemplo Completo de Flujo

```tsx
// Usuario en /youtube/likes
1. SetupPanel se renderiza con seccion="likes", plataforma="youtube"
2. currentStep = 'dispositivos'
3. DispositivosPanel muestra: 5 dispositivos
4. Usuario selecciona: 3 dispositivos
5. Click "Siguiente" → currentStep = 'settings'
6. SettingsModule renderiza formulario de likes
7. Usuario llena:
   - Tipo: positivo
   - Link: https://youtube.com/watch?v=abc123
   - Cantidad: 10
8. Click "Siguiente" → Modal de confirmación
9. Usuario confirma
10. onComplete recibe:
    {
      dispositivosIds: ['dev1', 'dev2', 'dev3'],
      plataforma: 'youtube',
      tipo: 'positivo',
      linkVideo: 'https://youtube.com/watch?v=abc123',
      cantidadLikes: 10
    }
11. Llamada a API: api.iniciarLikesYoutube(...)
12. Redirect a: /tareas/uuid-tarea-123
```
