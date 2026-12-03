export type WeatherData = {
  location: {
    name: string;
    region: string | null;
    country: string | null;
  };
  current: {
    temperatureC: number;
    apparentTemperatureC: number;
    humidityPercent: number;
    precipitationMm: number;
    windSpeedKmh: number;
    weatherCode: number;
    isDay: boolean;
    observedAt: string;
    timezone: string;
  };
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

export function isWeatherData(value: unknown): value is WeatherData {
  if (!isRecord(value) || !isRecord(value.location) || !isRecord(value.current)) {
    return false;
  }

  const { location, current } = value;

  return (
    typeof location.name === "string" &&
    (typeof location.region === "string" || location.region === null) &&
    (typeof location.country === "string" || location.country === null) &&
    isFiniteNumber(current.temperatureC) &&
    isFiniteNumber(current.apparentTemperatureC) &&
    isFiniteNumber(current.humidityPercent) &&
    isFiniteNumber(current.precipitationMm) &&
    isFiniteNumber(current.windSpeedKmh) &&
    isFiniteNumber(current.weatherCode) &&
    typeof current.isDay === "boolean" &&
    typeof current.observedAt === "string" &&
    typeof current.timezone === "string"
  );
}
