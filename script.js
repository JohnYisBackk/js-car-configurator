"use strict";

lucide.createIcons();

/* ========================================== */
/* SELECT ELEMENTS */
/* ========================================== */

const carSelect = document.querySelector("#carSelect");
const carPreviewImage = document.querySelector("#carPreviewImage");

const colorOptions = document.querySelector(".paint-color-options");
const wheelOptions = document.querySelectorAll(".wheel-option");
const equipmentCheckboxes = document.querySelectorAll(".equipment-checkbox");

const showcasePowerValue = document.querySelector("#showcasePowerValue");
const showcaseAccelerationValue = document.querySelector(
  "#showcaseAccelerationValue",
);
const showcaseTopSpeedValue = document.querySelector("#showcaseTopSpeedValue");
const showcaseAwdValue = document.querySelector("#showcaseAwdValue");

const totalPriceValue = document.querySelector("#totalPriceValue");

const favoriteBtn = document.querySelector("#favoriteBtn");
const checkoutBtn = document.querySelector("#checkoutBtn");

const checkoutOverlay = document.querySelector("#checkoutOverlay");
const modalCloseBtn = document.querySelector("#modalCloseBtn");
const modalCancelBtn = document.querySelector("#modalCancelBtn");

const modalCarImage = document.querySelector("#modalCarImage");
const modalCarName = document.querySelector("#modalCarName");
const modalColor = document.querySelector("#modalColor");
const modalWheels = document.querySelector("#modalWheels");
const modalEquipmentList = document.querySelector("#modalEquipmentList");
const modalTotalPrice = document.querySelector("#modalTotalPrice");

/* ========================================== */
/* DATA */
/* ========================================== */

const cars = {
  bmw: {
    name: "BMW M4 Competition",
    basePrice: 93500,

    power: "530 hp",
    acceleration: "3.5 s",
    topSpeed: "290 km/h",
    drivetrain: "AWD",

    colors: {
      purple: {
        name: "Purple",
        hex: "#7928b5",
        black: "assets/bmw-m4-purple-black.png",
        gold: "assets/bmw-m4-purple-gold.png",
      },

      white: {
        name: "White",
        hex: "#f4f3f7",
        black: "assets/bmw-m4-white-black.png",
        gold: "assets/bmw-m4-white-gold.png",
      },

      blue: {
        name: "Blue",
        hex: "#1455d9",
        black: "assets/bmw-m4-blue-black.png",
        gold: "assets/bmw-m4-blue-gold.png",
      },
    },
  },

  audi: {
    name: "Audi RS7",
    basePrice: 125000,

    power: "600 hp",
    acceleration: "3.6 s",
    topSpeed: "250 km/h",
    drivetrain: "AWD",

    colors: {
      black: {
        name: "Black",
        hex: "#111114",
        black: "assets/audi-rs7-black-black.png",
        gold: "assets/audi-rs7-black-gold.png",
      },

      gray: {
        name: "Gray",
        hex: "#81818b",
        black: "assets/audi-rs7-grey-black.png",
        gold: "assets/audi-rs7-grey-gold.png",
      },

      red: {
        name: "Red",
        hex: "#cc1731",
        black: "assets/audi-rs7-red-black.png",
        gold: "assets/audi-rs7-red-gold.png",
      },
    },
  },
};

const equipmentPrices = {
  sound: 1500,
  carbon: 3200,
  exhaust: 2800,
};

const wheelPrices = {
  black: 0,
  gold: 2000,
};

/* ========================================== */
/* STATE */
/* ========================================== */

let isFavorite = false;

let activeCar = "bmw";
let activeColor = "purple";
let activeWheel = "black";

let activeEquipment = [];

/* ========================================== */
/* SAVE / LOAD DATA */
/* ========================================== */

function saveData() {
  const configuration = {
    activeCar,
    activeColor,
    activeWheel,
    activeEquipment,
    isFavorite,
  };

  localStorage.setItem("carConfigurator", JSON.stringify(configuration));
}

function loadData() {
  try {
    const storedData = localStorage.getItem("carConfigurator");

    if (!storedData) return;

    const parsedData = JSON.parse(storedData);

    if (
      typeof parsedData !== "object" ||
      parsedData === null ||
      Array.isArray(parsedData)
    ) {
      return;
    }

    if (cars[parsedData.activeCar]) {
      activeCar = parsedData.activeCar;
    }

    if (cars[activeCar].colors[parsedData.activeColor]) {
      activeColor = parsedData.activeColor;
    } else {
      activeColor = Object.keys(cars[activeCar].colors)[0];
    }

    if (Object.hasOwn(wheelPrices, parsedData.activeWheel)) {
      activeWheel = parsedData.activeWheel;
    }

    if (Array.isArray(parsedData.activeEquipment)) {
      activeEquipment = parsedData.activeEquipment.filter((item) =>
        Object.hasOwn(equipmentPrices, item),
      );
    }

    if (typeof parsedData.isFavorite === "boolean") {
      isFavorite = parsedData.isFavorite;
    }
  } catch (error) {
    console.error("Failed to load data...", error);
  }
}

/* ========================================== */
/* CAR CONFIGURATION */
/* ========================================== */

function changeCar() {
  activeCar = carSelect.value;
  activeColor = Object.keys(cars[activeCar].colors)[0];

  isFavorite = false;

  renderCar();
  renderSummary();
  updateFavorite();
  saveData();
}

function changeColor(color) {
  activeColor = color;

  isFavorite = false;

  saveData();
  updateFavorite();
  renderCar();
}

function changeWheel(wheel) {
  activeWheel = wheel;

  isFavorite = false;

  saveData();
  renderSummary();
  updateFavorite();
  renderCar();
}

function changeEquipment(equipment) {
  if (activeEquipment.includes(equipment)) {
    activeEquipment = activeEquipment.filter((item) => item !== equipment);
  } else {
    activeEquipment.push(equipment);
  }

  isFavorite = false;

  saveData();
  renderSummary();
  updateFavorite();
}

/* ========================================== */
/* RENDER CAR */
/* ========================================== */

function renderCar() {
  const car = cars[activeCar];

  const image = car.colors[activeColor][activeWheel];

  carPreviewImage.src = image;
  carPreviewImage.alt = `${car.name} - ${activeColor} with ${activeWheel} wheels`;

  showcasePowerValue.textContent = car.power;
  showcaseAccelerationValue.textContent = car.acceleration;
  showcaseTopSpeedValue.textContent = car.topSpeed;
  showcaseAwdValue.textContent = car.drivetrain;

  carSelect.value = activeCar;

  colorOptions.innerHTML = "";

  Object.entries(car.colors).forEach(([color, data]) => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "color-option";
    button.dataset.color = color;
    button.style.setProperty("--swatch-color", data.hex);
    button.setAttribute("aria-label", data.name);
    button.setAttribute("aria-pressed", String(color === activeColor));

    if (color === activeColor) {
      button.classList.add("active");
    }

    button.addEventListener("click", () => {
      changeColor(color);
    });

    colorOptions.appendChild(button);
  });

  wheelOptions.forEach((button) => {
    const isActive = button.dataset.wheel === activeWheel;

    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

/* ========================================== */
/* RENDER SUMMARY */
/* ========================================== */

function renderSummary() {
  const car = cars[activeCar];

  let total = car.basePrice;

  total += wheelPrices[activeWheel];

  const equipmentTotal = activeEquipment.reduce((sum, item) => {
    return sum + equipmentPrices[item];
  }, 0);

  total += equipmentTotal;

  totalPriceValue.textContent = total.toLocaleString("en-US", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  });

  equipmentCheckboxes.forEach((checkbox) => {
    checkbox.checked = activeEquipment.includes(checkbox.value);
  });
}

/* ========================================== */
/* FAVORITES */
/* ========================================== */

function updateFavorite() {
  favoriteBtn.classList.toggle("active", isFavorite);
  favoriteBtn.setAttribute("aria-pressed", String(isFavorite));
}

function toggleFavorite() {
  isFavorite = !isFavorite;

  updateFavorite();
  saveData();
}

/* ========================================== */
/* CHECKOUT MODAL */
/* ========================================== */

function openCheckoutModal() {
  const car = cars[activeCar];
  const color = car.colors[activeColor];

  modalCarImage.src = carPreviewImage.src;
  modalCarImage.alt = carPreviewImage.alt;

  modalCarName.textContent = car.name;
  modalColor.textContent = color.name;
  modalWheels.textContent =
    activeWheel === "gold" ? "Gold Wheels" : "Black Wheels";

  modalTotalPrice.textContent = totalPriceValue.textContent;

  modalEquipmentList.innerHTML = "";

  if (activeEquipment.length === 0) {
    const item = document.createElement("li");
    item.textContent = "No additional equipment selected";
    modalEquipmentList.appendChild(item);
  } else {
    activeEquipment.forEach((equipment) => {
      const checkbox = [...equipmentCheckboxes].find(
        (item) => item.value === equipment,
      );

      if (!checkbox) return;

      const name = checkbox
        .closest(".equipment-option")
        .querySelector(".equipment-name").textContent;

      const item = document.createElement("li");
      item.textContent = name;

      modalEquipmentList.appendChild(item);
    });
  }

  checkoutOverlay.classList.add("is-open");
  document.body.style.overflow = "hidden";

  modalCancelBtn.focus();
}

function closeCheckoutModal() {
  checkoutOverlay.classList.remove("is-open");
  document.body.style.overflow = "";

  checkoutBtn.focus();
}

/* ========================================== */
/* EVENT LISTENERS */
/* ========================================== */

carSelect.addEventListener("change", changeCar);

wheelOptions.forEach((button) => {
  button.addEventListener("click", () => {
    changeWheel(button.dataset.wheel);
  });
});

equipmentCheckboxes.forEach((checkbox) => {
  checkbox.addEventListener("change", () => {
    changeEquipment(checkbox.value);
  });
});

favoriteBtn.addEventListener("click", toggleFavorite);

checkoutBtn.addEventListener("click", openCheckoutModal);

modalCloseBtn.addEventListener("click", closeCheckoutModal);
modalCancelBtn.addEventListener("click", closeCheckoutModal);

checkoutOverlay.addEventListener("click", (event) => {
  if (event.target === checkoutOverlay) {
    closeCheckoutModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && checkoutOverlay.classList.contains("is-open")) {
    closeCheckoutModal();
  }
});

/* ========================================== */
/* INITIALIZE APP */
/* ========================================== */

function initApp() {
  loadData();

  renderCar();
  renderSummary();
  updateFavorite();

  lucide.createIcons();
}

initApp();
