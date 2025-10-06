export async function fetchWeatherData(zip, country) {
  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?zip=${zip},${country}&appid=6832db79259b3be7ddc7349a2ca01f29&units=metric`
    );
    const data = await res.json();

    if (data.cod !== 200) {
      alert(data.message || 'Error in fetching weather!');
      return null;
    }
    return data;
  } catch (err) {
    console.error(err);
    alert('Failed to fetch weather');
    return null;
  }
}
