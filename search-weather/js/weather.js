// API 키를 여기에 입력하세요
const API_KEY = '9987eef2d6c9d579693a542bf42f86f3';
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

// DOM 요소
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherResult = document.getElementById('weatherResult');
const errorMessage = document.getElementById('errorMessage');
const cityName = document.getElementById('cityName');
const temperature = document.getElementById('temperature');
const description = document.getElementById('description');
const weatherIcon = document.getElementById('weatherIcon');

// 날씨 검색 함수
async function searchWeather() {
    const city = cityInput.value.trim();

    if (!city) {
        showError('도시 이름을 입력해주세요.');
        return;
    }

    try {
        const url = `${API_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=kr`;
        const response = await fetch(url);

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('도시를 찾을 수 없습니다.');
            } else if (response.status === 401) {
                throw new Error('API 키가 유효하지 않습니다.');
            } else {
                throw new Error('날씨 정보를 가져오는데 실패했습니다.');
            }
        }

        const data = await response.json();
        displayWeather(data);
    } catch (error) {
        showError(error.message);
    }
}

// 날씨 정보 표시 함수
function displayWeather(data) {
    hideError();

    cityName.textContent = data.name;
    temperature.textContent = `${Math.round(data.main.temp)}°C`;
    description.textContent = data.weather[0].description;

    const iconCode = data.weather[0].icon;
    weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    weatherIcon.alt = data.weather[0].description;

    weatherResult.classList.remove('hidden');
}

// 에러 메시지 표시 함수
function showError(message) {
    weatherResult.classList.add('hidden');
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
}

// 에러 메시지 숨기기 함수
function hideError() {
    errorMessage.classList.add('hidden');
}

// 이벤트 리스너
searchBtn.addEventListener('click', searchWeather);

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchWeather();
    }
});
