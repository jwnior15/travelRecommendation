const inputSearch = document.getElementById("input-search");
const recommendation = document.getElementById("recommendation");
const clear = document.getElementById("clear");

async function getRecommendation() {
  const inputValue = inputSearch.value.toLowerCase();

  const response = await fetch("./travel_recommendation_api.json");
  const data = await response.json();

  const recommendationContent = document.createElement("div");
  recommendationContent.classList.add("recommendation-content");

  let results = [];

  if (data[inputValue]) {
    results = data[inputValue];
  } else {
    const country = data.countries.find(
      (country) => country.name.toLowerCase() === inputValue
    );

    if (country) {
      results = country.cities;
    }
  }

  recommendation.innerHTML = "";

  if (results.length === 0) {
    recommendation.innerHTML = "<p>No results found</p>";
    return;
  }

  results.forEach((item) => {
    const recommendationItem = document.createElement("div");

    recommendationItem.classList.add("recommendation-item");

    recommendationItem.innerHTML = `
        <img src="${item.imageUrl}" alt="${item.name}">
        <h2>${item.name}</h2>
        <p class="description-item">${item.description}</p>
        <button>Book Now</button>
      `;

    recommendationContent.appendChild(recommendationItem);
  });

  recommendation.appendChild(recommendationContent);
}

function clearRecommendation() {
  inputSearch.value = "";
  recommendation.innerHTML = "";
}
