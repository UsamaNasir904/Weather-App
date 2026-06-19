const searchBtn = document.getElementById('searchBtn');
const cityInput = document.getElementById('searchInput');


async function getWeather(cityName) {
    const apiKey = await fetch(`http://api.weatherapi.com/v1/current.json?key=6ac6791e730845328c3112538260804&q=${cityName}&aqi=yes`);
    return await promise.json(); 
}
searchBtn.addEventListener('click', async() => {
    const cityValue = cityInput.value;
    const result = await getWeather(cityValue);
});
