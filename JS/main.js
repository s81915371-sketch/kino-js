const getApiKey = "rc_live_a559ad9a0a334bebb031a4184873fcb3";

const main = document.querySelector(".main");
const searchInput = document.querySelector(".input");
const filterSelect = document.querySelector("#filter-select");
const sortButton = document.querySelector(".sort");
const loader = document.querySelector('.loader')

let countries = [];
let currentPage = 1;

const itemsPerPage = 10;

async function restCountries() {
  try {
    const response = await fetch(
      "https://api.restcountries.com//countries/v5?limit=100",
      {
        headers: {
          Authorization: `Bearer ${getApiKey}`,
        },
      },
    );

    const data = await response.json();
    countries = data.data.objects;

    renderCountries();
    renderPegineshin();
  } catch (error) {
    console.log(error.message);
  } finally {
    loader.classList.add("hidden");
  }
}

restCountries();

function renderCountries(country) {
  main.innerHTML = "";
  const start = (currentPage - 1) * itemsPerPage;

  const end = (start = itemsPerPage);

  const currentCounties = countries.slice(start, end);

  country.map((item) => {
    console.log(item);

    const fragment = document.createDocumentFragment();
    const box = document.createElement("div");
    box.classList.add("box");

    const image = document.createElement("img");
    image.src = item.flag.url_png
      ? item.flag.url_png
      : "https://t3.ftcdn.net/jpg/15/14/55/68/360_F_1514556890_WuVTsXRF9Kqtqv2mdqQOeZVSdNLJrigs.jpg";
    image.classList.add("box-img");

    const countrName = document.createElement("h2");
    countrName.textContent = item.names.common;
    const countryPopulation = document.createElement("p");
    countryPopulation.textContent = `Population: ${item.population}`;
    const countryRegion = document.createElement("p");
    countryRegion.textContent = `Region: ${item.region}`;
    const area = document.createElement("p");
    area.textContent = `Area: ${item.area.kilometers} km²`;

    fragment.append(image, countrName, countryPopulation, countryRegion, area);
    box.appendChild(fragment);
    main.appendChild(box);
  });
}

let countriesData = [];
function saveDataAndRender(data) {
  countriesData = data;
  runFilter();
}
function runFilter() {
  if (!countriesData.length) return;

  let result = [...countriesData];

  if (searchInput && searchInput.value.trim() !== "") {
    const text = searchInput.value.toLowerCase().trim();
    result = result.filter((item) =>
      item.names.common.toLowerCase().includes(text),
    );
  }
  if (filterSelect && filterSelect.value !== "all") {
    result = result.filter(
      (item) => item.region.toLowerCase() === filterSelect.value.toLowerCase(),
    );
  }

  if (sortButton && sortButton.getAttribute("data-sort") === "desc") {
    result.sort((a, b) => b.names.common.localeCompare(a.names.common));
  } else {
    result.sort((a, b) => a.names.common.localeCompare(b.names.common));
  }
  main.innerHTML = "";
  renderCountries(result);
}
if (searchInput) {
  searchInput.addEventListener("input", runFilter);
}
if (filterSelect) {
  filterSelect.addEventListener("change", runFilter);
}
if (sortButton) {
  sortButton.addEventListener("click", () => {
    const current = sortButton.getAttribute("data-sort");
    if (current === "desc") {
      sortButton.setAttribute("data-sort", "asc");
      sortButton.textContent = "Sort (A-Z)";
    } else {
      sortButton.setAttribute("data-sort", "desc");
      sortButton.textContent = "Sort (Z-A)";
    }
    runFilter();
  });
}

function renderPegineshin() {
  pagination.innerHTML = "";

  const totalPage = Math.ceil(countries.length / itemsPerPage);

  for (let i = 0; i <= totalPage; i++) {
    const button = document.createAttribute("button");
    button.classList.add("pages");

    button.textContent = i;

    if (i === currentPage) {
      button.classList.add("active");
    }

    button.addEventListener("click", () => {
      currentPage = i;

      renderCountries();
      renderPegineshin();
    });
  }
}
