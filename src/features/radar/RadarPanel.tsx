import type { City } from '../../domain/types';

type RadarPanelProps = {
  city: City;
};

function getRadarEmbedUrl(city: City) {
  const latitude = city.latitude.toFixed(4);
  const longitude = city.longitude.toFixed(4);

  return `https://embed.windy.com/embed2.html?lat=${latitude}&lon=${longitude}&detailLat=${latitude}&detailLon=${longitude}&width=650&height=450&zoom=6&level=surface&overlay=radar&product=radar&menu=false&message=true&marker=true&calendar=now&pressure=true&type=map&location=coordinates&detail=true&metricWind=km%2Fh&metricTemp=%C2%B0C`;
}

export function RadarPanel({ city }: RadarPanelProps) {
  return (
    <section className="radar" aria-labelledby="radar-title">
      <div className="section-heading">
        <h2 id="radar-title">Radar en tiempo real</h2>
      </div>
      <p className="radar__hint">Centrado en {city.name}. Actualiza automaticamente desde el proveedor del mapa.</p>
      <div className="radar__frame-wrap">
        <iframe
          title={`Radar meteorologico para ${city.name}`}
          src={getRadarEmbedUrl(city)}
          className="radar__frame"
          loading="lazy"
        />
      </div>
    </section>
  );
}
