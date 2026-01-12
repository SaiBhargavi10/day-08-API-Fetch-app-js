const API_URL = "https://restcountries.com/v3.1/all?fields=name,capital,region,population,flags";
const container = document.getElementById("countries");
const statusDiv = document.getElementById("status");

function showLoading() {
  statusDiv.textContent = "Loading countries...";
  statusDiv.style.color = "#000";
}

function showError(message) {
  statusDiv.textContent = message;
  statusDiv.style.color = "red";
}

function renderCountries(countries) {
  statusDiv.textContent = "";

  countries.slice(0, 20).forEach(country => {
    const div = document.createElement("div");
    div.className = "country";

    div.innerHTML = `
      <img src="${country.flags.png}" alt="Flag">
      <div class="country-info">
        <h3>${country.name.common}</h3>
        <p><strong>Capital:</strong> ${country.capital ? country.capital[0] : "N/A"}</p>
        <p><strong>Region:</strong> ${country.region}</p>
        <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
      </div>
    `;

    container.appendChild(div);
  });
}

async function fetchCountries() {
  try {
    showLoading();
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("API failed");
    }

    const data = await response.json();
    renderCountries(data);
  } catch (error) {
    showError("Failed to load country data ❌");
  }
}

fetchCountries();
