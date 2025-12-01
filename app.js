/* ==========================
    MOBILE MENU
========================== */
const mobileMenu = document.querySelector(".mobile-menu");
const nav = document.querySelector("nav ul");

mobileMenu.addEventListener("click", () => {
    nav.classList.toggle("open");
});
let inrPerGram = 12750;

async function loadGoldPrice() {
    try {
      // Fetch gold price per ounce (USD)
      let goldRes = await fetch("https://data-asg.goldprice.org/dbXRates/USD");
      let goldJson = await goldRes.json();
      let goldOunceUSD = goldJson.items[0].xauPrice; // USD per ounce
  
      // Fetch USD → INR
      let fxRes = await fetch("https://open.er-api.com/v6/latest/USD");
      let fxJson = await fxRes.json();
      let usdToInr = fxJson.rates.INR;
  
      // Convert ounce → gram
      const OUNCE_TO_GRAM = 31.1034768;
      let inrPerGram = ((goldOunceUSD / OUNCE_TO_GRAM) * usdToInr)+900;
  
      document.getElementById("gold-price").textContent =
        "₹ " + inrPerGram.toFixed(2) + " / gram (24K)";
  
      document.getElementById("updateTime").textContent =
        "Updated: " + new Date().toLocaleString();
    } 
    catch (error) {
      document.getElementById("gold-price").textContent = "Error loading price";
      document.getElementById("updateTime").textContent = "";
    }
  }
  
  loadGoldPrice();
  setInterval(loadGoldPrice, 60000); // auto refresh every 1 min
  

// ------------------------------
// 2. CALCULATOR FUNCTIONALITY
// ------------------------------
document.getElementById("calculate-btn").addEventListener("click", () => {

    let weight = parseFloat(document.getElementById("gold-weight").value);
    let purity = parseInt(document.getElementById("gold-purity").value);

    if (isNaN(weight) || weight <= 0) {
        alert("Please enter a valid gold weight.");
        return;
    }

    // purity %: 24k=100%, 22k=91.6%, 18k=75%, 14k=58.3%
    let purityPercent = {
        24: 1.00,
        22: 0.916,
        18: 0.75,
        14: 0.583
    };

    let calculatedValue = weight * inrPerGram * purityPercent[purity];

    // Format ₹ with commas
    document.getElementById("calculated-value").textContent =
        "₹" + calculatedValue.toLocaleString("en-IN");

    document.getElementById("calculator-result").style.display = "block";
});

/* ==========================
    TESTIMONIAL SLIDER
========================== */
const testimonials = document.querySelectorAll(".testimonial-card");
const dots = document.querySelectorAll(".dot");

let currentIndex = 0;

// Show Slide
function showSlide(index) {
    testimonials.forEach((card) => card.classList.remove("active"));
    dots.forEach((d) => d.classList.remove("active"));

    testimonials[index].classList.add("active");
    dots[index].classList.add("active");
}

// Auto Slide
function autoSlide() {
    currentIndex = (currentIndex + 1) % testimonials.length;
    showSlide(currentIndex);
}
let interval = setInterval(autoSlide, 5000);

// Dot Click Events
dots.forEach((dot) => {
    dot.addEventListener("click", () => {
        clearInterval(interval); // Stop auto when clicked
        currentIndex = parseInt(dot.dataset.index);
        showSlide(currentIndex);
        interval = setInterval(autoSlide, 5000); // Restart auto-slide
    });
});


/* ==========================
    CONTACT FORM (BASIC)
========================== */
document.getElementById("inquiry-form").addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Your inquiry has been submitted! We will contact you shortly.");
});


/* ==========================
    GOOGLE MAP BUTTONS
========================== */
const openFull = document.getElementById("openFull");
const changeStyle = document.getElementById("changeStyle");
const mapIframe = document.querySelector(".map-card iframe");

openFull.addEventListener("click", () => {
    const link = mapIframe.src;
    window.open(link, "_blank");
});

// Toggle grayscale mode
let gray = false;
changeStyle.addEventListener("click", () => {
    gray = !gray;
    mapIframe.style.filter = gray ? "grayscale(100%)" : "none";
    changeStyle.textContent = gray ? "Normal" : "Grayscale";
});


function doPost(e) {
    var sheet = SpreadsheetApp.openById('1fDqFlPUyAu0T6EZA6Y_7skEgbmewP6lprIeCl0h2IW4').getActiveSheet();
    
    try {
      var data = JSON.parse(e.postData.contents);
      var name = data.name;
      var email = data.email;
      var phone = data.phone;
      var message = data.message;
      var timestamp = new Date();
      
      sheet.appendRow([timestamp, name, email, phone, message]);
      
      return ContentService
        .createTextOutput(JSON.stringify({result: 'success'}))
        .setMimetype(ContentService.MimeType.JSON);
    } catch (error) {
      return ContentService
        .createTextOutput(JSON.stringify({result: 'error', error: error.toString()}))
        .setMimetype(ContentService.MimeType.JSON);
    }
  }