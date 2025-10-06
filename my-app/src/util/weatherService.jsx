const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

export async function fetchWeatherData(zip, country) {
  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?zip=${zip},${country}&units=metric&appid=${apiKey}`
    );
    const data = await res.json();

    if (data.cod !== 200) {
      alert(data.message || 'Error fetching weather!');
      return null;
    }

    return data;
  } catch (err) {
    console.error(err);
    alert('Failed to fetch weather');
    return null;
  }
}
