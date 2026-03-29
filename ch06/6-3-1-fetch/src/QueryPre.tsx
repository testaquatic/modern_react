import { useEffect, useState } from "react";
import { openWeatherApiKey } from "./secret";

const sleep = (delay: number) => new Promise((res) => setTimeout(res, delay));

export type WeatherData = {
  weather?: {
    id?: number;
    main?: string;
    description?: string;
    icon?: string;
  }[];
};

const fetchWeather = async () => {
  await sleep(2000);

  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=Seoul&lang=kr&appid=${openWeatherApiKey}`,
  );

  if (res.ok) {
    return (await res.json()) as WeatherData;
  }

  throw new Error(res.statusText);
};

export default function QueryPre() {
  const [data, setData] = useState<WeatherData | null>(null);
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchWeather()
      .then((result) => setData(() => result))
      .catch((err) => setError(() => err.message))
      .finally(() => setLoading(() => false));
  });

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <figure>
      <img
        src={`https://openweathermap.org/img/wn/${data?.weather?.[0]?.icon}.png`}
        alt={`${data?.weather?.[0]?.main}`}
      />
      <figcaption>{data?.weather?.[0]?.description}</figcaption>
    </figure>
  );
}
