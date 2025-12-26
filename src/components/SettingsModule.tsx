'use client';

import { useState } from 'react';

type Seccion =
  | 'likes'
  | 'comentarios'
  | 'compartidas'
  | 'suscripciones'
  | 'calentamiento'
  | 'views'
  | 'playlist'
  | 'live'
  | 'maxPerfil';
type Plataforma = 'youtube' | 'tiktok';

interface SettingsModuleProps {
  seccion: Seccion;
  plataforma: Plataforma;
  onNext: (settings: any) => void;
  onBack: () => void;
  selectedDevicesCount?: number;
}

export default function SettingsModule({
  seccion,
  plataforma,
  onNext,
  onBack,
  selectedDevicesCount = 0,
}: SettingsModuleProps) {
  // Estados comunes
  const [linkVideo, setLinkVideo] = useState('');
  const [linkLive, setLinkLive] = useState('');
  const [linkPerfilMax, setLinkPerfilMax] = useState('');
  const [showModal, setShowModal] = useState(false);

  const trimmedLinkVideo = linkVideo.trim();
  const parsedLinkVideos = trimmedLinkVideo
    ? trimmedLinkVideo
        .split(',')
        .map((link) => link.trim())
        .filter(Boolean)
    : [];
  const linkVideosPayload = parsedLinkVideos.length
    ? parsedLinkVideos
    : trimmedLinkVideo
      ? [trimmedLinkVideo]
      : [];
  const primaryLink = parsedLinkVideos[0] || trimmedLinkVideo;

  // Estados para Comentarios
  const [contextoComentarios, setContextoComentarios] = useState('');
  const [comentariosPorDispositivo, setComentariosPorDispositivo] = useState('1');
  const [comentariosPersonalizados, setComentariosPersonalizados] = useState<string[]>(['']);
  const comentariosPorDispositivoNumber = Math.max(0, parseInt(comentariosPorDispositivo, 10) || 0);
  const comentariosPersonalizadosActivos = comentariosPersonalizados.filter((c) => c.trim());
  const totalComentariosEstimados = comentariosPorDispositivoNumber * selectedDevicesCount;

  // Estados para Compartidas
  const [cantidadCompartidas, setCantidadCompartidas] = useState('3');

  // Estados para Suscripciones
  const [perfilObjetivo, setPerfilObjetivo] = useState('');
  const [cantidadSuscripciones, setCantidadSuscripciones] = useState('1');

  // Estados para Views (YouTube)
  const [viewFullVideo, setViewFullVideo] = useState(true);
  const [viewMinSeconds, setViewMinSeconds] = useState('60');
  const [viewMaxSeconds, setViewMaxSeconds] = useState('120');
  const [playlistViewFullVideo, setPlaylistViewFullVideo] = useState(true);
  const [playlistViewMinSeconds, setPlaylistViewMinSeconds] = useState('15');
  const [playlistViewMaxSeconds, setPlaylistViewMaxSeconds] = useState('30');


  const handleNext = () => {
    // Validaciones según sección
    if (seccion === 'likes' && !linkVideosPayload.length) {
      alert('Por favor ingresa el link del video');
      return;
    }

    if (seccion === 'comentarios') {
      if (!linkVideo.trim()) {
        alert('Por favor ingresa el link del video');
        return;
      }
      if (!contextoComentarios.trim()) {
        alert('Por favor ingresa el contexto para los comentarios');
        return;
      }
      if (comentariosPorDispositivoNumber <= 0) {
        alert('El número de comentarios por dispositivo debe ser mayor a cero');
        return;
      }
    }

    if (seccion === 'compartidas' && !linkVideo.trim()) {
      alert('Por favor ingresa el link del video');
      return;
    }

    if (seccion === 'views' && !linkVideosPayload.length) {
      alert('Por favor ingresa el link del video');
      return;
    }

    if (seccion === 'playlist' && !linkVideosPayload.length) {
      alert('Por favor ingresa el link de la playlist');
      return;
    }

    if (seccion === 'views' && plataforma === 'youtube' && !viewFullVideo) {
      const minSeconds = Number.parseInt(viewMinSeconds, 10);
      const maxSeconds = Number.parseInt(viewMaxSeconds, 10);
      if (Number.isNaN(minSeconds) || Number.isNaN(maxSeconds)) {
        alert('Ingresa un rango válido de segundos para la vista personalizada');
        return;
      }
      if (minSeconds <= 0 || maxSeconds <= 0) {
        alert('El rango de segundos debe ser mayor a cero');
        return;
      }
      if (maxSeconds < minSeconds) {
        alert('El rango máximo debe ser mayor o igual al mínimo');
        return;
      }
    }

    if (seccion === 'playlist' && plataforma === 'youtube' && !playlistViewFullVideo) {
      const minSeconds = Number.parseInt(playlistViewMinSeconds, 10);
      const maxSeconds = Number.parseInt(playlistViewMaxSeconds, 10);
      if (Number.isNaN(minSeconds) || Number.isNaN(maxSeconds)) {
        alert('Ingresa un rango válido de segundos para la vista personalizada en playlist');
        return;
      }
      if (minSeconds <= 0 || maxSeconds <= 0) {
        alert('El rango de segundos debe ser mayor a cero');
        return;
      }
      if (maxSeconds < minSeconds) {
        alert('El rango máximo debe ser mayor o igual al mínimo');
        return;
      }
    }

    if (seccion === 'live' && !linkLive.trim()) {
      alert('Por favor ingresa el link del live de TikTok');
      return;
    }

    if (seccion === 'maxPerfil' && !linkPerfilMax.trim()) {
      alert('Por favor ingresa el link del perfil');
      return;
    }

    if (seccion === 'suscripciones' && !perfilObjetivo.trim()) {
      alert('Por favor ingresa el perfil objetivo');
      return;
    }

    setShowModal(true);
  };

  const handleConfirmExecution = () => {
    setShowModal(false);

    if (seccion === 'likes') {
      onNext({
        linkVideo: primaryLink,
        linkVideos: linkVideosPayload,
        plataforma,
      });
    } else if (seccion === 'comentarios') {
      onNext({
        linkVideo: primaryLink,
        linkVideos: linkVideosPayload,
        contexto: contextoComentarios.trim(),
        comentariosPorDispositivo: comentariosPorDispositivoNumber || 1,
        comentariosPersonalizados: comentariosPersonalizadosActivos,
        plataforma,
      });
    } else if (seccion === 'compartidas') {
      const payload: Record<string, unknown> = {
        linkVideo: primaryLink,
        linkVideos: linkVideosPayload,
        plataforma,
      };

      if (plataforma === 'youtube') {
        const parsedCompartidas = Number.parseInt(cantidadCompartidas, 10);
        payload.cantidadCompartidas = Math.max(
          1,
          Number.isNaN(parsedCompartidas) ? 1 : parsedCompartidas
        );
      } else {
        payload.cantidadCompartidas = 1;
      }

      onNext(payload);
    } else if (seccion === 'views') {
      const payload: Record<string, unknown> = {
        linkVideo: primaryLink,
        linkVideos: linkVideosPayload,
      };
      if (plataforma === 'youtube') {
        payload.viewFullVideo = viewFullVideo;
        if (!viewFullVideo) {
          const minSeconds = Math.max(5, Number.parseInt(viewMinSeconds, 10) || 60);
          const maxSeconds = Math.max(minSeconds, Number.parseInt(viewMaxSeconds, 10) || minSeconds);
          payload.viewRange = { minSeconds, maxSeconds };
        }
      }
      onNext(payload);
    } else if (seccion === 'playlist') {
      const payload: Record<string, unknown> = {
        linkVideo: primaryLink,
        linkVideos: linkVideosPayload,
        plataforma,
      };
      if (plataforma === 'youtube') {
        payload.viewFullVideo = playlistViewFullVideo;
        if (!playlistViewFullVideo) {
          const minSeconds = Math.max(5, Number.parseInt(playlistViewMinSeconds, 10) || 5);
          const maxSeconds = Math.max(
            minSeconds,
            Number.parseInt(playlistViewMaxSeconds, 10) || minSeconds
          );
          payload.viewRange = { minSeconds, maxSeconds };
        }
      }
      onNext(payload);
    } else if (seccion === 'calentamiento') {
      onNext({});
    } else if (seccion === 'live') {
      onNext({ linkLive });
    } else if (seccion === 'maxPerfil') {
      onNext({ linkPerfil: linkPerfilMax, plataforma });
    } else if (seccion === 'suscripciones') {
      const parsedSuscripciones = Number.parseInt(cantidadSuscripciones, 10);
      onNext({
        perfilObjetivo,
        cantidadSuscripciones:
          plataforma === 'youtube'
            ? Math.max(1, Number.isNaN(parsedSuscripciones) ? 1 : parsedSuscripciones)
            : 1,
        plataforma,
      });
    }
  };

  const addComentarioField = () => {
    setComentariosPersonalizados([...comentariosPersonalizados, '']);
  };

  const removeComentarioField = (index: number) => {
    if (comentariosPersonalizados.length > 1) {
      setComentariosPersonalizados(comentariosPersonalizados.filter((_, i) => i !== index));
    }
  };

  const updateComentario = (index: number, value: string) => {
    const updated = [...comentariosPersonalizados];
    updated[index] = value;
    setComentariosPersonalizados(updated);
  };

  const colorClasses =
    plataforma === 'youtube'
      ? {
        primary: 'bg-red-600 hover:bg-red-700',
        border: 'border-red-500',
        focus: 'focus:border-red-500',
        text: 'text-red-400',
        bg: 'bg-red-600/10',
      }
      : {
        primary: 'bg-pink-600 hover:bg-pink-700',
        border: 'border-pink-500',
        focus: 'focus:border-pink-500',
        text: 'text-pink-400',
        bg: 'bg-pink-600/10',
      };

  const renderLinkInputField = (label: string, placeholder: string) => (
    <div className="bg-[#1a1a1a] border border-gray-800 p-4 md:p-6">
      <label className="block text-lg font-semibold text-white mb-4">{label}</label>
      <input
        type="text"
        value={linkVideo}
        onChange={(e) => setLinkVideo(e.target.value)}
        placeholder={placeholder}
        className={`w-full bg-[#232323] border border-gray-700 text-white px-4 py-3 ${colorClasses.focus} transition-colors`}
      />
      {plataforma === 'youtube' && (
        <p className="text-sm text-gray-400 mt-3">
          Puedes pegar múltiples links separados por coma y se procesarán uno a uno en orden.
        </p>
      )}
    </div>
  );

  const isYouTubeCompartidas = plataforma === 'youtube' && seccion === 'compartidas';
  const isYouTubeSuscripciones = plataforma === 'youtube' && seccion === 'suscripciones';
  const isYouTubeViews = plataforma === 'youtube' && seccion === 'views';

  const renderLikesSettings = () => (
    <div className="space-y-6">
      {renderLinkInputField(
        'Link del video',
        plataforma === 'youtube'
          ? 'https://youtube.com/watch?v=...'
          : 'https://tiktok.com/@user/video/...'
      )}

      <div className="bg-[#1a1a1a] border border-gray-800 p-4 md:p-6 text-gray-300 text-sm">
        {plataforma === 'youtube'
          ? 'Este proceso aplicará automáticamente 1 like positivo por cada dispositivo seleccionado.'
          : 'Se aplicará automáticamente 1 like positivo por cada cuenta TikTok en la rotación.'}
      </div>
    </div>
  );

  const renderComentariosSettings = () => (
    <div className="space-y-6">
      {/* Link del Video */}
      {renderLinkInputField(
        'Link del video',
        plataforma === 'youtube'
          ? 'https://youtube.com/watch?v=...'
          : 'https://tiktok.com/@user/video/...'
      )}

      {/* Contexto */}
      <div className="bg-[#1a1a1a] border border-gray-800 p-4 md:p-6 space-y-3">
        <label className="block text-lg font-semibold text-white">Contexto de los comentarios</label>
        <p className="text-sm text-gray-400">
          Explica el tono, objetivo o datos clave que deben mencionar los comentarios. Este texto se usa para la IA.
        </p>
        <textarea
          value={contextoComentarios}
          onChange={(e) => setContextoComentarios(e.target.value)}
          rows={4}
          placeholder="Ej: Hablar de que el artista esta rompiendo en Colombia, invitar a dejar like y usar emojis de fuego"
          className={`w-full bg-[#232323] border border-gray-700 text-white px-4 py-3 ${colorClasses.focus} transition-colors`}
        />
      </div>

      {/* Cantidad de Comentarios */}
      <div className="bg-[#1a1a1a] border border-gray-800 p-4 md:p-6">
        <label className="block text-lg font-semibold text-white mb-4">
          Comentarios por dispositivo
        </label>
        <input
          type="number"
          value={comentariosPorDispositivo}
          onChange={(e) => setComentariosPorDispositivo(e.target.value)}
          min={1}
          className={`w-full bg-[#232323] border border-gray-700 text-white px-4 py-3 ${colorClasses.focus} transition-colors`}
        />
      </div>

      {/* Comentarios Personalizados */}
      <div className="bg-[#1a1a1a] border border-gray-800 p-4 md:p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <label className="block text-lg font-semibold text-white">Comentarios fijos (opcional)</label>
            <p className="text-sm text-gray-400">
              Si agregas textos aqui se alternaran entre dispositivos. Si lo dejas vacio todo se genera con la IA.
            </p>
          </div>
          <button
            onClick={addComentarioField}
            className={`px-4 py-2 ${colorClasses.bg} border ${colorClasses.border} ${colorClasses.text} font-semibold transition-colors`}
          >
            + Agregar
          </button>
        </div>
        <div className="space-y-3">
          {comentariosPersonalizados.map((comentario, index) => (
            <div key={index} className="flex gap-2">
              <input
                type="text"
                value={comentario}
                onChange={(e) => updateComentario(index, e.target.value)}
                placeholder={`Comentario ${index + 1}`}
                className={`flex-1 bg-[#232323] border border-gray-700 text-white px-4 py-3 ${colorClasses.focus} transition-colors`}
              />
              {comentariosPersonalizados.length > 1 && (
                <button
                  onClick={() => removeComentarioField(index)}
                  className="px-4 py-3 bg-red-900/30 hover:bg-red-900/50 text-red-400 border border-red-900 transition-colors"
                >
                  X
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderCompartidasSettings = () => (
    <div className="space-y-6">
      {/* Link del Video */}
      {renderLinkInputField(
        'Link del video',
        plataforma === 'youtube'
          ? 'https://youtube.com/watch?v=...'
          : 'https://tiktok.com/@user/video/...'
      )}

      {isYouTubeCompartidas ? (
        <div className="bg-[#1a1a1a] border border-gray-800 p-4 md:p-6">
          <label className="block text-lg font-semibold text-white mb-4">
            Cantidad de Compartidas por Dispositivo
          </label>
          <input
            type="number"
            value={cantidadCompartidas}
            onChange={(e) => setCantidadCompartidas(e.target.value)}
            min={1}
            className={`w-full bg-[#232323] border border-gray-700 text-white px-4 py-3 ${colorClasses.focus} transition-colors`}
          />
        </div>
      ) : (
        <div className="bg-[#1a1a1a] border border-gray-800 p-4 md:p-6 text-gray-300 text-sm">
          Se realizará automáticamente una única compartida por cada cuenta TikTok en rotación.
        </div>
      )}
    </div>
  );

  const renderSuscripcionesSettings = () => (
    <div className="space-y-6">
      {/* Perfil Objetivo */}
      <div className="bg-[#1a1a1a] border border-gray-800 p-4 md:p-6">
        <label className="block text-lg font-semibold text-white mb-4">
          {plataforma === 'youtube' ? 'Canal a Suscribirse' : 'Perfil a Seguir'}
        </label>
        <input
          type="text"
          value={perfilObjetivo}
          onChange={(e) => setPerfilObjetivo(e.target.value)}
          placeholder={
            plataforma === 'youtube'
              ? 'https://youtube.com/@usuario o URL del canal'
              : 'https://tiktok.com/@usuario'
          }
          className={`w-full bg-[#232323] border border-gray-700 text-white px-4 py-3 ${colorClasses.focus} transition-colors`}
        />
      </div>

      {isYouTubeSuscripciones ? (
        <div className="bg-[#1a1a1a] border border-gray-800 p-4 md:p-6">
          <label className="block text-lg font-semibold text-white mb-4">
            Cantidad por Dispositivo
          </label>
          <input
            type="number"
            value={cantidadSuscripciones}
            onChange={(e) => setCantidadSuscripciones(e.target.value)}
            min={1}
            className={`w-full bg-[#232323] border border-gray-700 text-white px-4 py-3 ${colorClasses.focus} transition-colors`}
          />
        </div>
      ) : (
        <div className="bg-[#1a1a1a] border border-gray-800 p-4 md:p-6 text-gray-300 text-sm">
          Cada dispositivo recorrerá automáticamente todas sus cuentas para seguir el perfil indicado.
        </div>
      )}
    </div>
  );

  const renderViewsSettings = () => {
    const placeholder =
      plataforma === 'youtube'
        ? 'https://youtube.com/watch?v=...'
        : 'https://tiktok.com/@user/video/...';

    const description = isYouTubeViews
      ? 'Cada dispositivo reproducirá el video durante intervalos variables mezclando acciones orgánicas (likes, comentarios, compartidas) antes de rotar de cuenta.'
      : 'Cada dispositivo verá el video durante un intervalo aleatorio y luego rotará de cuenta automáticamente.';

    return (
      <div className="space-y-6">
        {renderLinkInputField('Link del video', placeholder)}
        <div className="bg-[#1a1a1a] border border-gray-800 p-4 md:p-6 text-gray-300 text-sm">
          {description}
        </div>
        {isYouTubeViews && (
          <div className="bg-[#1a1a1a] border border-gray-800 p-4 md:p-6 space-y-4">
            <label className="flex items-center gap-2 text-white font-semibold">
              <input
                type="checkbox"
                checked={viewFullVideo}
                onChange={(e) => setViewFullVideo(e.target.checked)}
                className="w-4 h-4"
              />
              Ver video completo
            </label>
            {!viewFullVideo && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Tiempo mínimo (segundos)</label>
                  <input
                    type="number"
                    min={5}
                    value={viewMinSeconds}
                    onChange={(e) => setViewMinSeconds(e.target.value)}
                    className={`w-full bg-[#232323] border border-gray-700 text-white px-4 py-3 ${colorClasses.focus} transition-colors`}
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Tiempo máximo (segundos)</label>
                  <input
                    type="number"
                    min={5}
                    value={viewMaxSeconds}
                    onChange={(e) => setViewMaxSeconds(e.target.value)}
                    className={`w-full bg-[#232323] border border-gray-700 text-white px-4 py-3 ${colorClasses.focus} transition-colors`}
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  const renderPlaylistSettings = () => {
    const placeholder =
      plataforma === 'youtube'
        ? 'https://www.youtube.com/playlist?list=...'
        : 'https://tiktok.com/@user/video/...';

    return (
      <div className="space-y-6">
        {renderLinkInputField('Link de la playlist', placeholder)}
        {plataforma === 'youtube' && (
          <div className="bg-[#1a1a1a] border border-gray-800 p-4 md:p-6 space-y-4">
            <label className="flex items-center gap-2 text-white font-semibold">
              <input
                type="checkbox"
                checked={playlistViewFullVideo}
                onChange={(e) => setPlaylistViewFullVideo(e.target.checked)}
                className="w-4 h-4"
              />
              Ver video completo
            </label>
            {!playlistViewFullVideo && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Tiempo mínimo (segundos)</label>
                  <input
                    type="number"
                    min={5}
                    value={playlistViewMinSeconds}
                    onChange={(e) => setPlaylistViewMinSeconds(e.target.value)}
                    className={`w-full bg-[#232323] border border-gray-700 text-white px-4 py-3 ${colorClasses.focus} transition-colors`}
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Tiempo máximo (segundos)</label>
                  <input
                    type="number"
                    min={5}
                    value={playlistViewMaxSeconds}
                    onChange={(e) => setPlaylistViewMaxSeconds(e.target.value)}
                    className={`w-full bg-[#232323] border border-gray-700 text-white px-4 py-3 ${colorClasses.focus} transition-colors`}
                  />
                </div>
              </div>
            )}
            <p className="text-sm text-gray-400">
              Puedes definir rangos personalizados para saltar videos en la playlist sin reproducirlos por completo.
            </p>
          </div>
        )}
        <div className="bg-[#1a1a1a] border border-gray-800 p-4 md:p-6 text-gray-300 text-sm">
          Se reproducirá la playlist completa por cada cuenta, saltando anuncios y rotando automáticamente cuando termine.
        </div>
      </div>
    );
  };

  const renderCalentamientoSettings = () => (
    <div className="space-y-6">
      <div className="bg-[#1a1a1a] border border-gray-800 p-4 md:p-6 text-gray-300 text-sm leading-relaxed">
        <p>
          {plataforma === 'tiktok'
            ? <>El proceso de calentamiento simula navegación humana en la pestaña <b>For You</b>, mezclando interacciones aleatorias (likes, comentarios, follows, favoritos) y descansos entre sesiones antes de rotar cuentas.</>
            : <>El proceso de calentamiento recrea sesiones naturales dentro de YouTube (Inicio, Shorts y recomendaciones), intercalando likes, comentarios o pausas para evitar patrones repetitivos.</>}
        </p>
        <p className="mt-4">
          Selecciona los dispositivos que formarán parte de esta sesión y confirma para comenzar.
        </p>
      </div>
    </div>
  );

  const renderLiveSettings = () => (
    <div className="space-y-6">
      <div className="bg-[#1a1a1a] border border-gray-800 p-4 md:p-6">
        <label className="block text-lg font-semibold text-white mb-4">
          Link del Live
        </label>
        <input
          type="text"
          value={linkLive}
          onChange={(e) => setLinkLive(e.target.value)}
          placeholder="https://tiktok.com/live/..."
          className={`w-full bg-[#232323] border border-gray-700 text-white px-4 py-3 ${colorClasses.focus} transition-colors`}
        />
      </div>
      <div className="bg-[#1a1a1a] border border-gray-800 p-4 md:p-6 text-gray-300 text-sm">
        Durante el live, los dispositivos ejecutarán acciones aleatorias (likes, comentarios y compartidas) para simular
        interacción orgánica y luego tomarán descansos configurados automáticamente.
      </div>
    </div>
  );

  const renderMaxPerfilSettings = () => (
    <div className="space-y-6">
      <div className="bg-[#1a1a1a] border border-gray-800 p-4 md:p-6">
        <label className="block text-lg font-semibold text-white mb-4">
          {plataforma === 'youtube' ? 'Canal objetivo' : 'Link del perfil'}
        </label>
        <input
          type="text"
          value={linkPerfilMax}
          onChange={(e) => setLinkPerfilMax(e.target.value)}
          placeholder={
            plataforma === 'youtube'
              ? 'https://youtube.com/@canal'
              : 'https://tiktok.com/@usuario'
          }
          className={`w-full bg-[#232323] border border-gray-700 text-white px-4 py-3 ${colorClasses.focus} transition-colors`}
        />
      </div>
      <div className="bg-[#1a1a1a] border border-gray-800 p-4 md:p-6 text-gray-300 text-sm">
        {plataforma === 'youtube'
          ? 'Se navegará por la pestaña de Shorts del canal, aplicando interacciones orgánicas antes de rotar la cuenta.'
          : 'Se reproducirán los Shorts/Reels del perfil y se aplicarán interacciones aleatorias para incrementar su alcance.'}
      </div>
    </div>
  );

  const renderModalContent = () => {
    return (
      <div className="space-y-4">
        <div className="bg-[#232323] border border-gray-700 p-4 rounded">
          <h4 className="text-white font-semibold mb-2">
            {seccion === 'likes' && 'Likes'}
            {seccion === 'comentarios' && 'Comentarios'}
            {seccion === 'compartidas' && 'Compartidas'}
            {seccion === 'views' && 'Views'}
            {seccion === 'playlist' && 'Playlist'}
            {seccion === 'calentamiento' && 'Calentamiento'}
            {seccion === 'live' && 'Live'}
            {seccion === 'maxPerfil' && 'Max Perfil'}
            {seccion === 'suscripciones' && (plataforma === 'youtube' ? 'Suscripciones' : 'Follows')}
          </h4>
          <p className="text-gray-300 text-sm">
            {selectedDevicesCount} dispositivo(s) seleccionado(s)
          </p>
        </div>

        {(seccion === 'likes' || seccion === 'comentarios' || seccion === 'compartidas' || seccion === 'views' || seccion === 'playlist') && (
          <div className="bg-[#232323] border border-gray-700 p-4 rounded">
            <h4 className="text-white font-semibold mb-2">Link</h4>
            <p className="text-gray-300 text-sm break-all">{linkVideo}</p>
          </div>
        )}

        {seccion === 'live' && (
          <div className="bg-[#232323] border border-gray-700 p-4 rounded">
            <h4 className="text-white font-semibold mb-2">Live</h4>
            <p className="text-gray-300 text-sm break-all">{linkLive}</p>
          </div>
        )}

        {seccion === 'maxPerfil' && (
          <div className="bg-[#232323] border border-gray-700 p-4 rounded">
            <h4 className="text-white font-semibold mb-2">Perfil</h4>
            <p className="text-gray-300 text-sm break-all">{linkPerfilMax}</p>
          </div>
        )}

        {seccion === 'views' && plataforma === 'youtube' && (
          <div className="bg-[#232323] border border-gray-700 p-4 rounded text-sm text-gray-300 space-y-1">
            <p>
              Modo: {viewFullVideo ? 'Ver video completo' : 'Ver por rango personalizado'}
            </p>
            {!viewFullVideo && (
              <p>
                Rango definido: {Math.max(5, Number.parseInt(viewMinSeconds, 10) || 60)}s -{' '}
                {Math.max(
                  Math.max(5, Number.parseInt(viewMinSeconds, 10) || 60),
                  Number.parseInt(viewMaxSeconds, 10) || Number.parseInt(viewMinSeconds, 10) || 60
                )}s
              </p>
            )}
          </div>
        )}
        {seccion === 'playlist' && plataforma === 'youtube' && (
          <div className="bg-[#232323] border border-gray-700 p-4 rounded text-sm text-gray-300 space-y-1">
            <p>
              Modo: {playlistViewFullVideo ? 'Ver video completo' : 'Ver por rango personalizado'}
            </p>
            {!playlistViewFullVideo && (
              <p>
                Rango definido: {Math.max(5, Number.parseInt(playlistViewMinSeconds, 10) || 5)}s -{' '}
                {Math.max(
                  Math.max(5, Number.parseInt(playlistViewMinSeconds, 10) || 5),
                  Number.parseInt(playlistViewMaxSeconds, 10) || Number.parseInt(playlistViewMinSeconds, 10) || 5
                )}s
              </p>
            )}
          </div>
        )}

        {seccion === 'comentarios' && (
          <div className="bg-[#232323] border border-gray-700 p-4 rounded space-y-2">
            <h4 className="text-white font-semibold">Contexto</h4>
            <p className="text-gray-300 text-sm whitespace-pre-wrap">{contextoComentarios || 'Sin contexto definido'}</p>
            <div className="text-gray-400 text-sm flex flex-col gap-1">
              <span>Comentarios por dispositivo: {comentariosPorDispositivoNumber || 1}</span>
              <span>Total estimado: {totalComentariosEstimados || 0}</span>
            </div>
          </div>
        )}

        {seccion === 'comentarios' && comentariosPersonalizadosActivos.length > 0 && (
          <div className="bg-[#232323] border border-gray-700 p-4 rounded">
            <h4 className="text-white font-semibold mb-2">Comentarios fijos</h4>
            <ul className="text-gray-300 text-sm space-y-1 list-disc list-inside">
              {comentariosPersonalizadosActivos.map((comentario, index) => (
                <li key={index}>{comentario}</li>
              ))}
            </ul>
          </div>
        )}

        {seccion === 'suscripciones' && (
          <div className="bg-[#232323] border border-gray-700 p-4 rounded">
            <h4 className="text-white font-semibold mb-2">Perfil</h4>
            <p className="text-gray-300 text-sm break-all">{perfilObjetivo}</p>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-0">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Configuración</h2>
          <p className="text-gray-400">Ajusta los parámetros de la automatización</p>
        </div>
        <div className="flex items-center gap-4 w-full md:w-auto">
          <button
            onClick={onBack}
            className="flex-1 md:flex-none px-6 py-3 bg-[#1a1a1a] border border-gray-700 hover:border-gray-600 text-white font-semibold transition-all flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11 17l-5-5m0 0l5-5m-5 5h12"
              />
            </svg>
            Atrás
          </button>
          <button
            onClick={handleNext}
            className={`flex-1 md:flex-none px-6 py-3 ${colorClasses.primary} text-white font-semibold transition-all flex items-center justify-center gap-2`}
          >
            Siguiente
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Settings Content */}
      {seccion === 'likes' && renderLikesSettings()}
      {seccion === 'comentarios' && renderComentariosSettings()}
      {seccion === 'compartidas' && renderCompartidasSettings()}
      {seccion === 'suscripciones' && renderSuscripcionesSettings()}
      {seccion === 'views' && renderViewsSettings()}
      {seccion === 'playlist' && renderPlaylistSettings()}
      {seccion === 'calentamiento' && renderCalentamientoSettings()}
      {seccion === 'live' && renderLiveSettings()}
      {seccion === 'maxPerfil' && renderMaxPerfilSettings()}

      {/* Modal de Confirmación */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setShowModal(false)}></div>

          <div className="relative bg-[#1a1a1a] border-2 border-gray-800 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-4 md:p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Confirmar Operación</h3>
                  <p className="text-gray-400 text-sm md:text-base">Revisa los datos antes de iniciar</p>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-white transition-colors p-2"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              {renderModalContent()}

              <div className="flex flex-col md:flex-row items-center justify-end gap-4 mt-8 pt-6 border-t border-gray-800">
                <button
                  onClick={() => setShowModal(false)}
                  className="w-full md:w-auto px-6 py-3 bg-[#232323] border border-gray-700 hover:border-gray-600 text-white font-semibold transition-all"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleConfirmExecution}
                  className={`w-full md:w-auto px-6 py-3 ${colorClasses.primary} text-white font-semibold transition-all flex items-center justify-center gap-2`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                  Ejecutar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
