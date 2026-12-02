import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { WeatherData } from "../types/weather";
import { WeatherCard } from "./WeatherCard";

const weather: WeatherData = {
  location: {
    id: 1,
    name: "São Paulo",
    latitude: -23.55,
    longitude: -46.63,
    country: "Brasil",
    country_code: "BR",
    admin1: "São Paulo",
  },
  current: {
    temperature_2m: 24,
    apparent_temperature: 25,
    weather_code: 1,
    wind_speed_10m: 10,
    relative_humidity_2m: 62,
  },
  daily: {
    time: [
      "2026-12-03",
      "2026-12-04",
      "2026-12-05",
      "2026-12-06",
      "2026-12-07",
      "2026-12-08",
      "2026-12-09",
    ],
    temperature_2m_max: [27, 28, 26, 25, 24, 23, 22],
    temperature_2m_min: [18, 19, 17, 16, 15, 14, 13],
    weather_code: [0, 1, 2, 61, 63, 95, 3],
  },
};

describe("WeatherCard", () => {
  it("CA2.1-CA2.4: apresenta os dados observáveis do clima atual", () => {
    render(<WeatherCard data={weather} />);

    const card = screen.getByRole("region", {
      name: "Clima atual para São Paulo",
    });
    expect(card).toHaveTextContent("24°C");
    expect(card).toHaveTextContent("Sensação: 25°C");
    expect(card).toHaveTextContent("Principalmente limpo");
    expect(card).toHaveTextContent("Vento: 10 km/h");
    expect(card).toHaveTextContent("Umidade: 62%");
  });

  it("CA5.1-CA5.3: apresenta sete dias com data, temperaturas e condição WMO", () => {
    render(<WeatherCard data={weather} />);

    const forecast = screen.getByRole("region", {
      name: "Previsão de 7 dias para São Paulo",
    });
    const days = screen.getAllByRole("listitem");
    const expectedDays = [
      ["03/12/2026", "Céu limpo", "Máx. 27°C", "Mín. 18°C"],
      ["04/12/2026", "Principalmente limpo", "Máx. 28°C", "Mín. 19°C"],
      ["05/12/2026", "Parcialmente nublado", "Máx. 26°C", "Mín. 17°C"],
      ["06/12/2026", "Chuva fraca", "Máx. 25°C", "Mín. 16°C"],
      ["07/12/2026", "Chuva moderada", "Máx. 24°C", "Mín. 15°C"],
      ["08/12/2026", "Tempestade", "Máx. 23°C", "Mín. 14°C"],
      ["09/12/2026", "Encoberto", "Máx. 22°C", "Mín. 13°C"],
    ];

    expect(days).toHaveLength(7);
    for (const [index, day] of days.entries()) {
      expect(forecast).toContainElement(day);
      for (const value of expectedDays[index]) {
        expect(day).toHaveTextContent(value);
      }
    }
  });
});
