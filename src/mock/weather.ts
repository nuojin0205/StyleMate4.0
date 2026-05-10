/** Mock weather — replace with API when available */
export interface MockWeather {
  city: string;
  tempCurrent: number;
  tempHigh: number;
  tempLow: number;
  condition: string;
  rainChance: number;
  wind: string;
  humidity: number;
  uv: string;
}

export function getMockWeather(): MockWeather {
  return {
    city: "上海",
    tempCurrent: 18,
    tempHigh: 22,
    tempLow: 15,
    condition: "阴天",
    rainChance: 20,
    wind: "微风",
    humidity: 65,
    uv: "中等",
  };
}
