export interface Dispositivo {
  id: string;
  nombre: string;
  estado: 'inactivo' | 'en_tarea' | 'trabajando' | 'error';
  adb_id: string | null;
  ultima_actualizacion: string | null;
}

export type SeccionType = 'likes' | 'comentarios' | 'compartidas' | 'suscripciones';

export interface LikesSettings {
  tipo: 'positivo' | 'negativo';
  linkVideo: string;
  plataforma: 'youtube' | 'tiktok';
}

export interface LikesConfig {
  tipo: 'positivo' | 'negativo';
  link_video: string;
  plataforma: 'youtube' | 'tiktok';
}

export interface LikesResponse {
  success: boolean;
  message: string;
  dispositivos_activados: string[];
  tarea_id: string;
}

export interface ComentariosResponse {
  success: boolean;
  message: string;
  tarea_id: string;
  exitosos: number;
  fallidos: number;
  total_comentarios: number;
  detalles: any[];
}

export interface CompartidaResponse {
  success: boolean;
  total: number;
  exitosos: number;
  fallidos: number;
  detalles: any[];
  tarea_id: string;
}

export interface SuscripcionesResponse {
  success: boolean;
  total: number;
  exitosos: number;
  fallidos: number;
  detalles: any[];
  tarea_id: string;
}

export interface LogEntry {
  timestamp: string;
  message: string;
  type: 'info' | 'success' | 'error';
}

export interface Metricas {
  total_esperado: number;
  exitosos: number;
  fallidos: number;
  en_proceso: number;
}

export interface TareaActiva {
  id: string;
  tipo: 'comentarios' | 'compartidas' | 'likes' | 'suscripciones';
  estado: 'iniciando' | 'ejecutando' | 'deteniendo' | 'completada' | 'fallida';
  dispositivos_ids: string[];
  metricas: Metricas;
  config: LikesConfig | any;  // LikesConfig para likes, any para otros tipos
  fecha_inicio: string;
  fecha_fin?: string;
}
