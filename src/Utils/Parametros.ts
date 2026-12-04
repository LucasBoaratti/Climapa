// Parâmetros de clima do dia
export const daily = [
    "weather_code", "temperature_2m_max", "temperature_2m_min", "sunrise", "sunset", "sunshine_duration", "daylight_duration", "precipitation_probability_max", "precipitation_sum", "precipitation_hours", "uv_index_max", "wind_speed_10m_max", "wind_gusts_10m_max", "moon_phase", "moonrise", "moonset", 
];

// Parâmetros de clima da hora
export const hourly = [
    "temperature_2m", "apparent_temperature", "weather_code", "precipitation_probability", "precipitation", "wind_speed_10m", "wind_gusts_10m", "relative_humidity_2m", "cloud_cover", "visibility", "dew_point_2m", "pressure_msl",
];

// Parâmetros de clima do momento
export const current = [
    "temperature_2m", "apparent_temperature", "relative_humidity_2m", "is_day", "weather_code", "precipitation", "cloud_cover", "wind_speed_10m", "wind_gusts_10m", "pressure_msl",
];