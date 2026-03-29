import { useSuspenseQuery } from "@tanstack/react-query";
import { openWeatherApiKey } from "./secret";

const sleep = (delay: number) =>
  new Promise((resolve) => setTimeout(resolve, delay));

const fetchWeather = async () => {
  await sleep(2000);

  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=Seoul&lang=kr&appid=${openWeatherApiKey}`,
  );

  if (res.ok) {
    return await res.json();
  }

  throw new Error(res.statusText);
};

export default function QuerySuspense() {
  const { data, isLoading, isError, error } = useSuspenseQuery({
    queryKey: ["weather"],
    queryFn: fetchWeather,
  });

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (isError) {
    return <p>Error: {error.message}</p>;
  }

  return (
    <figure>
      <img
        src={`https://openweathermap.org/img/wn/${data?.weather?.[0]?.icon}.png`}
        alt={`${data.weather?.[0]?.main}`}
      />
      <figcaption>{data.weather?.[0]?.description}</figcaption>
    </figure>
  );
}
