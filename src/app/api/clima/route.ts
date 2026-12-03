import type { WeatherData } from "../../types/weather";

type GeocodingLocation = {
  name: string;
  latitude: number;
  longitude: number;
  admin1?: string;
  country?: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function isGeocodingLocation(value: unknown): value is GeocodingLocation {
  return (
    isRecord(value) &&
    typeof value.name === "string" &&
    isFiniteNumber(value.latitude) &&
    isFiniteNumber(value.longitude) &&
    (value.admin1 === undefined || typeof value.admin1 === "string") &&
    (value.country === undefined || typeof value.country === "string")
  );
}

function isGeocodingResponse(
  value: unknown,
): value is { results?: GeocodingLocation[] } {
  return (
    isRecord(value) &&
    value.error !== true &&
    (value.results === undefined ||
      (Array.isArray(value.results) && value.results.every(isGeocodingLocation)))
  );
}

function isForecastResponse(
  value: unknown,
): value is { timezone: string; current: Record<string, unknown> } {
  return (
    isRecord(value) &&
    typeof value.timezone === "string" &&
    isRecord(value.current)
  );
}

export async function GET(request: Request) {
  const city = new URL(request.url).searchParams.get("ciudad")?.trim();

  if (!city) {
    return Response.json(
      { error: "Indica el nombre de una ciudad para consultar el clima." },
      { status: 400 },
    );
  }

  try {
    const geocodingUrl = new URL(
      "https://geocoding-api.open-meteo.com/v1/search",
    );
    geocodingUrl.searchParams.set("name", city);
    geocodingUrl.searchParams.set("count", "1");
    geocodingUrl.searchParams.set("language", "es");
    geocodingUrl.searchParams.set("format", "json");

    const geocodingResponse = await fetch(geocodingUrl, {
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });

    if (!geocodingResponse.ok) {
      console.error("Open-Meteo geocoding failed:", geocodingResponse.status);
      return Response.json(
        { error: "No pudimos buscar esa ciudad. Inténtalo de nuevo." },
        { status: 502 },
      );
    }

    const geocodingPayload: unknown = await geocodingResponse.json();
    if (!isGeocodingResponse(geocodingPayload)) {
      console.error("Open-Meteo returned an invalid geocoding response.");
      return Response.json(
        { error: "El servicio de búsqueda devolvió una respuesta inválida." },
        { status: 502 },
      );
    }

    const location = geocodingPayload.results?.[0];
    if (!location) {
      return Response.json(
        { error: "No encontramos esa ciudad. Revisa el nombre e inténtalo otra vez." },
        { status: 404 },
      );
    }

    const forecastUrl = new URL("https://api.open-meteo.com/v1/forecast");
    forecastUrl.searchParams.set("latitude", String(location.latitude));
    forecastUrl.searchParams.set("longitude", String(location.longitude));
    forecastUrl.searchParams.set(
      "current",
      [
        "temperature_2m",
        "relative_humidity_2m",
        "apparent_temperature",
        "is_day",
        "precipitation",
        "weather_code",
        "wind_speed_10m",
      ].join(","),
    );
    forecastUrl.searchParams.set("timezone", "auto");
    forecastUrl.searchParams.set("temperature_unit", "celsius");
    forecastUrl.searchParams.set("wind_speed_unit", "kmh");

    const forecastResponse = await fetch(forecastUrl, {
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });

    if (!forecastResponse.ok) {
      console.error("Open-Meteo forecast failed:", forecastResponse.status);
      return Response.json(
        { error: "No pudimos consultar el clima en este momento." },
        { status: 502 },
      );
    }

    const forecastPayload: unknown = await forecastResponse.json();
    if (!isForecastResponse(forecastPayload)) {
      console.error("Open-Meteo returned an invalid forecast response.");
      return Response.json(
        { error: "El servicio meteorológico devolvió una respuesta inválida." },
        { status: 502 },
      );
    }

    const current = forecastPayload.current;
    const temperatureC = current.temperature_2m;
    const apparentTemperatureC = current.apparent_temperature;
    const humidityPercent = current.relative_humidity_2m;
    const precipitationMm = current.precipitation;
    const windSpeedKmh = current.wind_speed_10m;
    const weatherCode = current.weather_code;
    const isDay = current.is_day;
    const observedAt = current.time;

    if (
      !isFiniteNumber(temperatureC) ||
      !isFiniteNumber(apparentTemperatureC) ||
      !isFiniteNumber(humidityPercent) ||
      !isFiniteNumber(precipitationMm) ||
      !isFiniteNumber(windSpeedKmh) ||
      !isFiniteNumber(weatherCode) ||
      (isDay !== 0 && isDay !== 1) ||
      typeof observedAt !== "string"
    ) {
      console.error("Open-Meteo returned incomplete current weather data.");
      return Response.json(
        { error: "La respuesta del servicio meteorológico está incompleta." },
        { status: 502 },
      );
    }

    const weather: WeatherData = {
      location: {
        name: location.name,
        region: location.admin1 ?? null,
        country: location.country ?? null,
      },
      current: {
        temperatureC,
        apparentTemperatureC,
        humidityPercent,
        precipitationMm,
        windSpeedKmh,
        weatherCode,
        isDay: isDay === 1,
        observedAt,
        timezone: forecastPayload.timezone,
      },
    };

    return Response.json(weather);
  } catch (error) {
    console.error("Open-Meteo request failed:", error);
    return Response.json(
      { error: "No se pudo conectar con el servicio del clima. Inténtalo de nuevo." },
      { status: 502 },
    );
  }
}
