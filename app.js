
// CLUTCH STORE — Gift Finder
// 10 recommendations, interest matching and location-based shop searches.
// Store links use Google Maps. Prices are estimates, not verified live prices.

const giftCatalogue = [
  // FOOTBALL
  { name: "Personalised football shirt", tags: ["football", "sports"], shop: "sports shops", ghs: 350, usd: 25, detail: "A football shirt with their favourite name or number." },
  { name: "Football boots", tags: ["football", "sports"], shop: "football boots", ghs: 500, usd: 40, detail: "A pair of boots for training or playing." },
  { name: "Football club scarf", tags: ["football", "sports"], shop: "football merchandise", ghs: 150, usd: 12, detail: "A scarf in the colours of their favourite club." },
  { name: "Mini football training set", tags: ["football", "sports"], shop: "sports equipment", ghs: 250, usd: 20, detail: "Training cones and practice equipment." },
  { name: "Football-themed water bottle", tags: ["football", "sports"], shop: "sports shops", ghs: 100, usd: 8, detail: "A reusable bottle for training days." },

  // GAMING
  { name: "Gaming headset", tags: ["gaming", "technology"], shop: "gaming accessories", ghs: 450, usd: 35, detail: "A headset for gaming and talking to teammates." },
  { name: "Gaming mouse", tags: ["gaming", "technology"], shop: "computer accessories", ghs: 250, usd: 20, detail: "A responsive mouse for PC gaming." },
  { name: "Controller charging stand", tags: ["gaming", "technology"], shop: "gaming accessories", ghs: 200, usd: 16, detail: "A stand to keep controllers organised and charged." },
  { name: "Gaming desk mat", tags: ["gaming", "technology"], shop: "computer accessories", ghs: 150, usd: 12, detail: "A large mat for a gaming desk." },
  { name: "LED gaming room lights", tags: ["gaming", "technology"], shop: "electronics shops", ghs: 180, usd: 14, detail: "LED lights to decorate their gaming setup." },

  // MUSIC
  { name: "Wireless headphones", tags: ["music", "technology"], shop: "electronics shops", ghs: 400, usd: 30, detail: "Wireless headphones for music on the go." },
  { name: "Portable Bluetooth speaker", tags: ["music", "technology"], shop: "electronics shops", ghs: 350, usd: 27, detail: "A portable speaker for listening with friends." },
  { name: "Personalised music poster", tags: ["music", "art"], shop: "print shops", ghs: 120, usd: 10, detail: "A poster featuring an artist or favourite album." },

  // TECHNOLOGY
  { name: "Power bank", tags: ["technology"], shop: "phone accessories", ghs: 250, usd: 20, detail: "A portable charger for their phone." },
  { name: "Phone stand", tags: ["technology"], shop: "phone accessories", ghs: 80, usd: 7, detail: "A useful stand for watching videos or video calls." },
  { name: "Smart LED desk lamp", tags: ["technology"], shop: "electronics shops", ghs: 220, usd: 18, detail: "A desk lamp for studying or working." },

  // BASKETBALL
  { name: "Basketball", tags: ["basketball", "sports"], shop: "sports shops", ghs: 220, usd: 18, detail: "A basketball for practice and games." },
  { name: "Basketball jersey", tags: ["basketball", "sports"], shop: "sports clothing shops", ghs: 300, usd: 24, detail: "A jersey inspired by their favourite team." },

  // FASHION AND BEAUTY
  { name: "Personalised bracelet", tags: ["fashion", "jewellery"], shop: "jewellery shops", ghs: 150, usd: 12, detail: "A bracelet with their initials or a meaningful date." },
  { name: "Everyday backpack", tags: ["fashion"], shop: "bag shops", ghs: 300, usd: 24, detail: "A practical backpack for everyday use." },
  { name: "Skincare gift set", tags: ["beauty"], shop: "beauty shops", ghs: 250, usd: 20, detail: "A small skincare set. Check that the products suit the recipient." },
  { name: "Perfume gift set", tags: ["beauty"], shop: "perfume shops", ghs: 350, usd: 28, detail: "A fragrance gift set for someone who enjoys perfume." },

  // READING AND ART
  { name: "Book by a favourite author", tags: ["reading"], shop: "bookshops", ghs: 120, usd: 10, detail: "A book in a genre or series they enjoy." },
  { name: "Sketchbook and pencil set", tags: ["art"], shop: "art supply shops", ghs: 150, usd: 12, detail: "A creative set for drawing and sketching." },

  // COOKING AND TRAVEL
  { name: "Personalised cooking apron", tags: ["cooking"], shop: "homeware shops", ghs: 130, usd: 11, detail: "An apron with their name or a fun message." },
  { name: "Travel organiser pouch", tags: ["travel"], shop: "travel shops", ghs: 120, usd: 10, detail: "A pouch for keeping travel essentials together." },

  // MOVIES, PETS, NATURE
  { name: "Movie night gift bundle", tags: ["movies"], shop: "gift shops", ghs: 180, usd: 15, detail: "A themed bundle with snacks and a cosy movie-night accessory." },
  { name: "Pet toy and treat bundle", tags: ["pets"], shop: "pet shops", ghs: 150, usd: 12, detail: "A small bundle for someone who has a pet." },
  { name: "Indoor plant in a decorative pot", tags: ["nature"], shop: "plant nurseries", ghs: 130, usd: 11, detail: "A small plant to brighten a room." },

  // GENERAL GIFTS
  { name: "Personalised photo frame", tags: ["general", "photography"], shop: "gift shops and photo shops", ghs: 120, usd: 10, detail: "A frame for a favourite memory." },
  { name: "Custom name keyring", tags: ["general", "fashion"], shop: "gift shops", ghs: 60, usd: 5, detail: "A small personalised keepsake." },
  { name: "Custom printed mug", tags: ["general", "art"], shop: "printing shops", ghs: 90, usd: 8, detail: "A mug with a name, photo or favourite design." }
];

let deviceCoordinates = null;

function getElementValue(id) {
  const element = document.getElementById(id);
  if (!element) return "";
  if (element.tagName === "SELECT" && element.multiple) {
    return Array.from(element.selectedOptions).map(option => option.value);
  }
  return element.value || "";
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function normaliseInterests(value) {
  const values = Array.isArray(value) ? value : String(value).split(/[,;]+/);
  return values.map(item => item.trim().toLowerCase()).filter(Boolean);
}

function getCurrency() {
  const value = String(getElementValue("currency")).toUpperCase();
  return value.includes("USD") || value.includes("DOLLAR") ? "USD" : "GHS";
}

function formatPrice(gift, currency) {
  const amount = currency === "USD" ? gift.usd : gift.ghs;
  return currency === "USD" ? `$${amount}` : `GH₵${amount}`;
}

function getLocationText() {
  if (deviceCoordinates) {
    return `${deviceCoordinates.latitude},${deviceCoordinates.longitude}`;
  }
  return String(getElementValue("location")).trim();
}

function getMapsLink(searchTerm) {
  const location = getLocationText();
  const fullSearch = location
    ? `${searchTerm} near ${location}`
    : searchTerm;

  return "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(fullSearch);
}

function setupLocationButton() {
  const locationInput = document.getElementById("location");
  if (!locationInput || document.getElementById("useMyLocation")) return;

  const button = document.createElement("button");
  button.type = "button";
  button.id = "useMyLocation";
  button.textContent = "📍 Use my current location";
  button.style.cssText =
    "margin:8px 0;padding:10px 14px;border:1px solid #c49a36;" +
    "border-radius:8px;background:#171717;color:#e5bd59;cursor:pointer;";

  locationInput.insertAdjacentElement("afterend", button);

  locationInput.addEventListener("input", () => {
    deviceCoordinates = null;
  });

  button.addEventListener("click", () => {
    if (!navigator.geolocation) {
      alert("Your browser does not support location sharing. Please type your city or town instead.");
      return;
    }

    button.disabled = true;
    button.textContent = "Finding your location...";

    navigator.geolocation.getCurrentPosition(
      position => {
        deviceCoordinates = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        };
        locationInput.value = "Using my current location";
        button.textContent = "✓ Current location selected";
        button.disabled = false;
      },
      () => {
        button.textContent = "📍 Use my current location";
        button.disabled = false;
        alert("We couldn't access your location. Please allow location permission or type your city or town.");
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  });
}

function findGifts() {
  const interests = normaliseInterests(getElementValue("interests"));
  const currency = getCurrency();
  const budgetValue = Number(getElementValue("budget"));
  const hasBudget = Number.isFinite(budgetValue) && budgetValue > 0;

  const recipient = String(getElementValue("recipient")).trim();
  const age = String(getElementValue("age")).trim();
  const occasion = String(getElementValue("occasion")).trim();
  const location = getLocationText();

  let matchingGifts = giftCatalogue.filter(gift => {
    if (interests.length === 0) return true;
    return gift.tags.some(tag => interests.includes(tag));
  });

  if (hasBudget) {
    matchingGifts = matchingGifts.filter(gift => {
      const price = currency === "USD" ? gift.usd : gift.ghs;
      return price <= budgetValue;
    });
  }

  // Keep results relevant and avoid showing the same gift twice.
  const recommendations = matchingGifts.slice(0, 10);
  const results = document.getElementById("results");

  if (!results) {
    alert("I couldn't find the results area on the page. Please check that index.html contains an element with id='results'.");
    return;
  }

  if (recommendations.length === 0) {
    results.innerHTML = `
      <h2>No matching gifts found</h2>
      <p>Try increasing the budget or selecting another interest.</p>
    `;
    return;
  }

  const heading = `
    <h2>YOUR 10 GIFT IDEAS</h2>
    <p>
      ${recipient ? "For " + escapeHTML(recipient) : "Personalised gift ideas"}
      ${age ? " · Age " + escapeHTML(age) : ""}
      ${occasion ? " · " + escapeHTML(occasion) : ""}
    </p>
    <p>Showing ${recommendations.length} matching idea(s). Prices are estimates.</p>
  `;

  const cards = recommendations.map((gift, index) => {
    const shopSearch = `${gift.shop} ${gift.name}`;
    const mapsLink = getMapsLink(shopSearch);
    const productSearch = getMapsLink(gift.name);

    return `
      <article class="gift-card" style="
        background:#171717;
        color:#f5f0e5;
        border:1px solid #b28a32;
        border-radius:12px;
        padding:16px;
        margin:12px 0;
      ">
        <p style="color:#d5ad50;font-weight:bold;">GIFT ${index + 1}</p>
        <h3>${escapeHTML(gift.name)}</h3>
        <p>${escapeHTML(gift.detail)}</p>
        <p><strong>Estimated price:</strong> ${formatPrice(gift, currency)}</p>
        <p style="font-size:13px;color:#d0c6ad;">
          This is an estimated guide price, not a confirmed shop price.
        </p>
        <a href="${mapsLink}" target="_blank" rel="noopener noreferrer"
          style="display:inline-block;background:#c49a36;color:#111;padding:10px 14px;
          border-radius:7px;text-decoration:none;font-weight:bold;margin:5px 5px 5px 0;">
          📍 Find a Store
        </a>
        <a href="${productSearch}" target="_blank" rel="noopener noreferrer"
          style="display:inline-block;border:1px solid #c49a36;color:#e5bd59;padding:10px 14px;
          border-radius:7px;text-decoration:none;margin:5px 0;">
          🔎 Search this Gift
        </a>
      </article>
    `;
  }).join("");

  const locationNote = location
    ? "Store searches are based on: " + escapeHTML(location)
    : "Enter a city or use your current location to make store searches more local.";

  results.innerHTML = heading + cards + `
    <p style="margin-top:18px;color:#b99b57;">${locationNote}</p>
    <p style="font-size:13px;">
      Store links open Google Maps. Check with the shop for availability and the latest price.
    </p>
  `;
}

// Make the function available to the existing Find Gifts button.
window.findGifts = findGifts;

document.addEventListener("DOMContentLoaded", setupLocationButton);
