import { 
  Dispositivo, 
  LikesResponse, 
  ComentariosResponse, 
  CompartidaResponse, 
  SuscripcionesResponse,
  TareaActiva 
} from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

export const api = {
  // ==================== DISPOSITIVOS ====================
  
  /**
   * Obtiene la lista de todos los dispositivos conectados
   */
  async getDispositivos(): Promise<Dispositivo[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/dispositivos`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Error al obtener dispositivos: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error en getDispositivos:', error);
      throw error;
    }
  },

  async getTareasActivas(): Promise<TareaActiva[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/tareas/activas`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Error al obtener tareas: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error en getTareasActivas:', error);
      throw error;
    }
  },

  async detenerTarea(tareaId: string): Promise<{ message: string; dispositivos_notificados?: number }> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/tareas/${tareaId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || `Error al detener tarea: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error en detenerTarea:', error);
      throw error;
    }
  },

  // ==================== LIKES YOUTUBE ====================
  
  /**
   * Inicia el proceso de likes en YouTube
   */
  async iniciarLikesYoutube(
    dispositivosIds: string[],
    tipo: 'positivo' | 'negativo',
    linkVideo: string,
    config: {
      cantidadLikes?: number;
      delayEntreDispositivos?: number;
      intentosMaximos?: number;
      tiempoEsperaEntreCiclos?: number;
      tiempoReintentoCaducado?: number;
      tiempoLimiteCiclo?: number;
      plataforma?: 'youtube';
      linkVideos?: string[];
    } = {}
  ): Promise<LikesResponse> {
    const {
      cantidadLikes = 5,
      delayEntreDispositivos = 10,
      intentosMaximos = 5,
      tiempoEsperaEntreCiclos = 30,
      tiempoReintentoCaducado = 5,
      tiempoLimiteCiclo = 300,
      plataforma = 'youtube',
      linkVideos = [],
    } = config;

    try {
      const response = await fetch(`${API_BASE_URL}/api/likes/youtube/iniciar`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          dispositivos_ids: dispositivosIds,
          tipo,
          link_video: linkVideo,
          cantidad_likes: cantidadLikes,
          delay_entre_dispositivos: delayEntreDispositivos,
          intentos_maximos: intentosMaximos,
          tiempo_espera_entre_ciclos: tiempoEsperaEntreCiclos,
          tiempo_reintento_caducado: tiempoReintentoCaducado,
          tiempo_limite_ciclo: tiempoLimiteCiclo,
          plataforma,
          ...(linkVideos.length ? { link_videos: linkVideos } : {}),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || `Error al iniciar likes en YouTube: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error en iniciarLikesYoutube:', error);
      throw error;
    }
  },

  /**
   * Detiene el proceso de likes en YouTube
   */
  async detenerLikesYoutube(): Promise<{ success: boolean; message: string }> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/likes/youtube/detener`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Error al detener likes en YouTube: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error en detenerLikesYoutube:', error);
      throw error;
    }
  },

  // ==================== LIKES TIKTOK ====================
  
  /**
   * Inicia el proceso de likes en TikTok
   */
  async iniciarLikesTiktok(
    dispositivosIds: string[],
    linkVideo: string,
    delayEntreDispositivos: number = 10,
    intentosMaximos: number = 5,
    tiempoEsperaEntreCiclos: number = 30,
    tiempoReintentoCaducado: number = 5,
    tiempoLimiteCiclo: number = 300,
    plataforma: 'tiktok' = 'tiktok'
  ): Promise<LikesResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/likes/tiktok/iniciar`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          dispositivos_ids: dispositivosIds,
          tipo: 'positivo',
          link_video: linkVideo,
          cantidad_likes: 1,
          delay_entre_dispositivos: delayEntreDispositivos,
          intentos_maximos: intentosMaximos,
          tiempo_espera_entre_ciclos: tiempoEsperaEntreCiclos,
          tiempo_reintento_caducado: tiempoReintentoCaducado,
          tiempo_limite_ciclo: tiempoLimiteCiclo,
          plataforma,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || `Error al iniciar likes en TikTok: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error en iniciarLikesTiktok:', error);
      throw error;
    }
  },

  /**
   * Detiene el proceso de likes en TikTok
   */
  async detenerLikesTiktok(): Promise<{ success: boolean; message: string }> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/likes/tiktok/detener`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Error al detener likes en TikTok: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error en detenerLikesTiktok:', error);
      throw error;
    }
  },

  // ==================== COMENTARIOS YOUTUBE ====================
  
  /**
   * Ejecuta comentarios en YouTube
   */
  async ejecutarComentariosYoutube(
    dispositivosIds: string[],
    linkVideo: string,
    contexto: string,
    comentariosPorDispositivo: number = 1,
    comentariosPersonalizados: string[] = [],
    aiConfig?: Record<string, unknown>,
    options: {
      linkVideos?: string[];
      plataforma?: 'youtube';
    } = {}
  ): Promise<ComentariosResponse> {
    const {
      linkVideos = [],
      plataforma = 'youtube',
    } = options;
    try {
      const response = await fetch(`${API_BASE_URL}/api/comentarios/youtube/ejecutar`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          dispositivos_ids: dispositivosIds,
          link_video: linkVideo,
          contexto,
          comentarios_por_dispositivo: comentariosPorDispositivo,
          comentarios_personalizados: comentariosPersonalizados,
          ...(aiConfig ? { ai_config: aiConfig } : {}),
          plataforma,
          ...(linkVideos.length ? { link_videos: linkVideos } : {}),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || `Error al ejecutar comentarios en YouTube: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error en ejecutarComentariosYoutube:', error);
      throw error;
    }
  },

  // ==================== COMENTARIOS TIKTOK ====================
  
  /**
   * Ejecuta comentarios en TikTok
   */
  async ejecutarComentariosTiktok(
    dispositivosIds: string[],
    linkVideo: string,
    contexto: string,
    comentariosPorDispositivo: number = 1,
    comentariosPersonalizados: string[] = [],
    aiConfig?: Record<string, unknown>
  ): Promise<ComentariosResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/comentarios/tiktok/ejecutar`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          dispositivos_ids: dispositivosIds,
          link_video: linkVideo,
          contexto,
          comentarios_por_dispositivo: comentariosPorDispositivo,
          comentarios_personalizados: comentariosPersonalizados,
          ...(aiConfig ? { ai_config: aiConfig } : {}),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || `Error al ejecutar comentarios en TikTok: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error en ejecutarComentariosTiktok:', error);
      throw error;
    }
  },

  // ==================== COMPARTIDAS YOUTUBE ====================
  
  /**
   * Ejecuta compartidas en YouTube
   */
  async ejecutarCompartidasYoutube(
    dispositivosIds: string[],
    linkVideo: string,
    cantidadCompartidas: number = 3,
    delayEntreCompartidas: number = 15,
    intentosMaximos: number = 5,
    options: {
      plataforma?: 'youtube';
      linkVideos?: string[];
    } = {}
  ): Promise<CompartidaResponse> {
    const {
      plataforma = 'youtube',
      linkVideos = [],
    } = options;
    try {
      const response = await fetch(`${API_BASE_URL}/api/compartidas/youtube/ejecutar`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          dispositivos_ids: dispositivosIds,
          link_video: linkVideo,
          cantidad_compartidas: cantidadCompartidas,
          delay_entre_compartidas: delayEntreCompartidas,
          intentos_maximos: intentosMaximos,
          plataforma,
          ...(linkVideos.length ? { link_videos: linkVideos } : {}),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || `Error al ejecutar compartidas en YouTube: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error en ejecutarCompartidasYoutube:', error);
      throw error;
    }
  },

  // ==================== COMPARTIDAS TIKTOK ====================
  
  /**
   * Ejecuta compartidas en TikTok
   */
  async ejecutarCompartidasTiktok(
    dispositivosIds: string[],
    linkVideo: string,
    delayEntreCompartidas: number = 15,
    intentosMaximos: number = 5
  ): Promise<CompartidaResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/compartidas/tiktok/ejecutar`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          dispositivos_ids: dispositivosIds,
          link_video: linkVideo,
          delay_entre_compartidas: delayEntreCompartidas,
          intentos_maximos: intentosMaximos,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || `Error al ejecutar compartidas en TikTok: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error en ejecutarCompartidasTiktok:', error);
      throw error;
    }
  },

  // ==================== SUSCRIPCIONES YOUTUBE ====================
  
  /**
   * Ejecuta suscripciones en YouTube
   */
  async ejecutarSuscripcionesYoutube(
    dispositivosIds: string[],
    perfilObjetivo: string,
    cantidadSuscripciones: number = 1,
    delayEntreSuscripciones: number = 10,
    intentosMaximos: number = 5,
    plataforma: 'youtube' = 'youtube'
  ): Promise<SuscripcionesResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/suscripciones/youtube/ejecutar`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          dispositivos_ids: dispositivosIds,
          perfil_objetivo: perfilObjetivo,
          cantidad_suscripciones: cantidadSuscripciones,
          delay_entre_suscripciones: delayEntreSuscripciones,
          intentos_maximos: intentosMaximos,
          plataforma,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || `Error al ejecutar suscripciones en YouTube: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error en ejecutarSuscripcionesYoutube:', error);
      throw error;
    }
  },

  // ==================== SUSCRIPCIONES TIKTOK ====================
  
  /**
   * Ejecuta follows en TikTok
   */
  async ejecutarSuscripcionesTiktok(
    dispositivosIds: string[],
    perfilObjetivo: string,
    delayEntreSuscripciones: number = 10,
    intentosMaximos: number = 5
  ): Promise<SuscripcionesResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/suscripciones/tiktok/ejecutar`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          dispositivos_ids: dispositivosIds,
          perfil_objetivo: perfilObjetivo,
          delay_entre_suscripciones: delayEntreSuscripciones,
          intentos_maximos: intentosMaximos,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || `Error al ejecutar follows en TikTok: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error en ejecutarSuscripcionesTiktok:', error);
      throw error;
    }
  },

  // ==================== CALENTAMIENTO / VIEWS YOUTUBE ====================

  async ejecutarCalentamientoYoutube(
    dispositivosIds: string[]
  ): Promise<{ success: boolean; message: string; tarea_id: string }> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/calentamiento/youtube/ejecutar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dispositivos_ids: dispositivosIds }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || `Error al ejecutar calentamiento en YouTube: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error en ejecutarCalentamientoYoutube:', error);
      throw error;
    }
  },

  async ejecutarViewsYoutube(
    dispositivosIds: string[],
    linkVideo: string,
    viewFullVideo: boolean = true,
    viewRange?: { minSeconds: number; maxSeconds: number },
    options: {
      linkVideos?: string[];
    } = {}
  ): Promise<{ success: boolean; message: string; tarea_id: string }> {
    const { linkVideos = [] } = options;
    try {
      const response = await fetch(`${API_BASE_URL}/api/views/youtube/ejecutar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dispositivos_ids: dispositivosIds,
          link_video: linkVideo,
          view_full_video: viewFullVideo,
          ...(viewRange ? { view_range: viewRange } : {}),
          ...(linkVideos.length ? { link_videos: linkVideos } : {}),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || `Error al ejecutar views en YouTube: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error en ejecutarViewsYoutube:', error);
      throw error;
    }
  },

  async ejecutarPlaylistYoutube(
    dispositivosIds: string[],
    linkPlaylist: string,
    viewFullVideo: boolean = true,
    viewRange?: { minSeconds: number; maxSeconds: number },
    options: {
      linkVideos?: string[];
    } = {}
  ): Promise<{ success: boolean; message: string; tarea_id: string }> {
    const { linkVideos = [] } = options;
    try {
      const response = await fetch(`${API_BASE_URL}/api/playlist/youtube/ejecutar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            dispositivos_ids: dispositivosIds,
            link_playlist: linkPlaylist,
            plataforma: 'youtube',
            view_full_video: viewFullVideo,
            ...(viewRange ? { view_range: viewRange } : {}),
            ...(linkVideos.length ? { link_videos: linkVideos } : {}),
          }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || `Error al reproducir playlist en YouTube: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error en ejecutarPlaylistYoutube:', error);
      throw error;
    }
  },

  async ejecutarMaxPerfilYoutube(
    dispositivosIds: string[],
    linkPerfil: string
  ): Promise<{ success: boolean; message: string; tarea_id: string }> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/max-perfil/youtube/ejecutar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dispositivos_ids: dispositivosIds,
          link_perfil: linkPerfil,
          plataforma: 'youtube',
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || `Error al maximizar perfil en YouTube: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error en ejecutarMaxPerfilYoutube:', error);
      throw error;
    }
  },

  // ==================== CALENTAMIENTO / VIEWS / LIVE / MAX PERFIL (TIKTOK) ====================

  async ejecutarCalentamientoTiktok(dispositivosIds: string[]): Promise<{ success: boolean; message: string; tarea_id: string }> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/calentamiento/tiktok/ejecutar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dispositivos_ids: dispositivosIds }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || `Error al ejecutar calentamiento en TikTok: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error en ejecutarCalentamientoTiktok:', error);
      throw error;
    }
  },

  async ejecutarViewsTiktok(
    dispositivosIds: string[],
    linkVideo: string
  ): Promise<{ success: boolean; message: string; tarea_id: string }> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/views/tiktok/ejecutar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dispositivos_ids: dispositivosIds,
          link_video: linkVideo,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || `Error al ejecutar views en TikTok: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error en ejecutarViewsTiktok:', error);
      throw error;
    }
  },

  async ejecutarMaxPerfilTiktok(
    dispositivosIds: string[],
    linkPerfil: string
  ): Promise<{ success: boolean; message: string; tarea_id: string }> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/max-perfil/tiktok/ejecutar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dispositivos_ids: dispositivosIds,
          link_perfil: linkPerfil,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || `Error al maximizar perfil en TikTok: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error en ejecutarMaxPerfilTiktok:', error);
      throw error;
    }
  },

  async ejecutarLiveTiktok(
    dispositivosIds: string[],
    linkLive: string
  ): Promise<{ success: boolean; message: string; tarea_id: string }> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/live/tiktok/ejecutar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dispositivos_ids: dispositivosIds,
          link_live: linkLive,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || `Error al ejecutar interacción en live: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error en ejecutarLiveTiktok:', error);
      throw error;
    }
  },

  // ==================== TAREAS ====================
  
  /**
   * Obtiene todas las tareas activas
   */
  async obtenerTareasActivas(): Promise<TareaActiva[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/tareas/activas`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Error al obtener tareas activas: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error en obtenerTareasActivas:', error);
      throw error;
    }
  },

  /**
   * Obtiene una tarea específica por ID
   */
  async obtenerTarea(tareaId: string): Promise<TareaActiva> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/tareas/${tareaId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Error al obtener tarea: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error en obtenerTarea:', error);
      throw error;
    }
  },

  /**
   * Cancela una tarea específica
   */
  async cancelarTarea(tareaId: string): Promise<{ success: boolean; message: string }> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/tareas/${tareaId}/cancelar`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Error al cancelar tarea: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error en cancelarTarea:', error);
      throw error;
    }
  },
};
