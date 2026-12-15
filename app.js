
/* ==========================================
   CLUTCH STORE — IMPROVED GIFT ENGINE
   Matches multiple interests and creates
   up to 10 varied gift recommendations.
========================================== */

const giftCatalogue = [
  // FOOTBALL
  {name:"Personalised football shirt",tags:["football","sports"],shop:"sports shops",ghs:350,usd:25,detail:"A shirt with their favourite name or number.",styles:["personalised","luxury"]},
  {name:"Football boots",tags:["football","sports"],shop:"sports shops",ghs:500,usd:40,detail:"Boots for training and playing.",styles:["practical"]},
  {name:"Football club scarf",tags:["football","sports"],shop:"sports merchandise shops",ghs:150,usd:12,detail:"A scarf in their favourite club colours.",styles:["thoughtful"]},
  {name:"Football training cones",tags:["football","sports"],shop:"sports equipment shops",ghs:120,usd:10,detail:"Training equipment for practising football.",styles:["practical"]},
  {name:"Mini football",tags:["football","sports"],shop:"sports shops",ghs:100,usd:8,detail:"A football for casual practice.",styles:["fun"]},
  {name:"Football water bottle",tags:["football","sports"],shop:"sports shops",ghs:100,usd:8,detail:"A reusable bottle for training days.",styles:["practical"]},
  {name:"Football poster",tags:["football","art"],shop:"printing shops",ghs:100,usd:8,detail:"A poster featuring their favourite player.",styles:["personalised"]},
  {name:"Football backpack",tags:["football","fashion"],shop:"sports shops",ghs:250,usd:20,detail:"A useful bag for carrying football gear.",styles:["practical"]},

  // GAMING
  {name:"Gaming headset",tags:["gaming","technology"],shop:"gaming accessory shops",ghs:450,usd:35,detail:"A headset for gaming and team communication.",styles:["practical"]},
  {name:"Gaming mouse",tags:["gaming","technology"],shop:"computer shops",ghs:250,usd:20,detail:"A responsive mouse for PC gaming.",styles:["practical"]},
  {name:"Controller charging stand",tags:["gaming","technology"],shop:"gaming shops",ghs:200,usd:16,detail:"A stand for organising controllers.",styles:["practical"]},
  {name:"Gaming desk mat",tags:["gaming","technology"],shop:"computer accessory shops",ghs:150,usd:12,detail:"A large mat for a gaming setup.",styles:["practical"]},
  {name:"Gaming room LED lights",tags:["gaming","technology"],shop:"electronics shops",ghs:180,usd:14,detail:"Colourful lights for their gaming room.",styles:["fun"]},
  {name:"Gaming-themed mug",tags:["gaming","general"],shop:"gift shops",ghs:90,usd:8,detail:"A mug featuring a gaming design.",styles:["fun"]},
  {name:"Gaming phone stand",tags:["gaming","technology"],shop:"phone accessory shops",ghs:100,usd:8,detail:"A stand for mobile gaming.",styles:["practical"]},
  {name:"Gaming gift card",tags:["gaming","technology"],shop:"gaming stores",ghs:200,usd:15,detail:"Credit for a compatible gaming platform. Check regional availability.",styles:["fun"]},

  // MUSIC
  {name:"Wireless headphones",tags:["music","technology"],shop:"electronics shops",ghs:400,usd:30,detail:"Headphones for enjoying their favourite music.",styles:["practical"]},
  {name:"Bluetooth speaker",tags:["music","technology"],shop:"electronics shops",ghs:350,usd:27,detail:"A portable speaker for music.",styles:["fun"]},
  {name:"Favourite artist poster",tags:["music","art"],shop:"printing shops",ghs:120,usd:10,detail:"A poster featuring a favourite musician.",styles:["personalised"]},
  {name:"Music-themed bracelet",tags:["music","jewellery"],shop:"jewellery shops",ghs:100,usd:8,detail:"A small accessory inspired by music.",styles:["thoughtful"]},
  {name:"Mini karaoke microphone",tags:["music","technology"],shop:"electronics shops",ghs:250,usd:20,detail:"A microphone for singing at home.",styles:["fun"]},
  {name:"Personalised playlist print",tags:["music","art"],shop:"printing shops",ghs:100,usd:8,detail:"A printed design inspired by their favourite song.",styles:["personalised"]},

  // TECHNOLOGY
  {name:"Power bank",tags:["technology"],shop:"phone accessory shops",ghs:250,usd:20,detail:"A portable charger for their phone.",styles:["practical"]},
  {name:"Phone stand",tags:["technology"],shop:"phone accessory shops",ghs:80,usd:7,detail:"A useful phone stand for a desk.",styles:["practical"]},
  {name:"Smart desk lamp",tags:["technology"],shop:"electronics shops",ghs:220,usd:18,detail:"A stylish lamp for studying or working.",styles:["practical"]},
  {name:"Wireless charging pad",tags:["technology"],shop:"electronics shops",ghs:200,usd:16,detail:"A charging pad for compatible devices.",styles:["practical"]},

  // FASHION AND BEAUTY
  {name:"Personalised bracelet",tags:["fashion","jewellery"],shop:"jewellery shops",ghs:150,usd:12,detail:"A bracelet with their initials.",styles:["personalised"]},
  {name:"Everyday backpack",tags:["fashion"],shop:"bag shops",ghs:300,usd:24,detail:"A useful everyday backpack.",styles:["practical"]},
  {name:"Skincare gift set",tags:["beauty"],shop:"beauty shops",ghs:250,usd:20,detail:"A small skincare set.",styles:["thoughtful"]},
  {name:"Perfume gift set",tags:["beauty"],shop:"perfume shops",ghs:350,usd:28,detail:"A fragrance gift set.",styles:["luxury"]},

  // BASKETBALL
  {name:"Basketball",tags:["basketball","sports"],shop:"sports shops",ghs:220,usd:18,detail:"A basketball for practice and games.",styles:["practical"]},
  {name:"Basketball jersey",tags:["basketball","sports"],shop:"sports clothing shops",ghs:300,usd:24,detail:"A jersey inspired by their favourite team.",styles:["personalised"]},

  // READING AND ART
  {name:"Book by a favourite author",tags:["reading"],shop:"bookshops",ghs:120,usd:10,detail:"A book in a genre they enjoy.",styles:["thoughtful"]},
  {name:"Sketchbook and pencil set",tags:["art"],shop:"art supply shops",ghs:150,usd:12,detail:"A creative drawing set.",styles:["practical"]},

  // GENERAL
  {name:"Personalised photo frame",tags:["general","photography"],shop:"gift shops",ghs:120,usd:10,detail:"A frame for a favourite memory.",styles:["personalised","thoughtful"]},
  {name:"Custom name keyring",tags:["general","fashion"],shop:"gift shops",ghs:60,usd:5,detail:"A personalised keepsake.",styles:["personalised"]},
  {name:"Custom printed mug",tags:["general","art"],shop:"printing shops",ghs:90,usd:8,detail:"A mug with their name or favourite design.",styles:["personalised"]},
  {name:"Movie night gift bundle",tags:["movies","general"],shop:"gift shops",ghs:180,usd:15,detail:"A bundle for a cosy movie night.",styles:["fun"]},
  {name:"Indoor plant in a decorative pot",tags:["nature"],shop:"plant nurseries",ghs:130,usd:11,detail:"A small plant to brighten a room.",styles:["thoughtful"]},
  {name:"Travel organiser pouch",tags:["travel"],shop:"travel shops",ghs:120,usd:10,detail:"A pouch for travel essentials.",styles:["practical"]}
];

let deviceCoordinates = null;

const interestAliases = {
  football:["football","soccer","futbol","premier league","man united","manchester united","arsenal","chelsea","real madrid","barcelona","liverpool"],
  gaming:["gaming","games","video games","playstation","ps5","ps4","xbox","nintendo","minecraft","fortnite","fifa","fc 26","roblox","pc gaming"],
  music:["music","singing","singer","rap","hip hop","afrobeats","afrobeat","piano","guitar","dj"],
  technology:["technology","tech","gadgets","computers","phones","coding","electronics"],
  basketball:["basketball","nba"],
  sports:["sports","fitness","gym","running"],
  fashion:["fashion","clothes","style","shoes","sneakers"],
  beauty:["beauty","makeup","skincare","perfume","fragrance"],
  jewellery:["jewellery","jewelry","bracelets","necklaces"],
  reading:["reading","books","novels"],
  art:["art","drawing","painting","design"],
  photography:["photography","cameras","photos"],
  movies:["movies","films","cinema","netflix"],
  travel:["travel","travelling","adventure"],
  nature:["nature","plants","gardening"],
  cooking:["cooking","baking","food"],
  pets:["pets","dogs","cats"],
  general:["general"]
};

function getElementValue(id) {
  const element = document.getElementById(id);
  if (!element) return "";
  return element.value || "";
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"
  })[c]);
}

function normaliseInterests(raw) {
  const text = String(raw || "").toLowerCase();
  const words = text.split(/[,;\n]+/).map(x => x.trim()).filter(Boolean);
  const matched = new Set();

  words.forEach(word => {
    Object.entries(interestAliases).forEach(([category, aliases]) => {
      if (aliases.some(alias => word === alias || word.includes(alias))) {
        matched.add(category);
      }
    });
  });

  return [...matched];
}

function getCurrency() {
  const country = getElementValue("country").toUpperCase();

  const countryCurrencies = {
    GH: "GHS",
    US: "USD",
    GB: "GBP",
    NG: "NGN",
    CA: "CAD",
    EU: "EUR",
    AU: "AUD",
    ZA: "ZAR",
    KE: "KES",
    IN: "INR"
  };
function setupCountryCurrency() {
  const countrySelect = document.getElementById("country");
  const currencySelect = document.getElementById("currency");

  const countryCurrencies = {
    GH: "GHS",
    US: "USD",
    GB: "GBP",
    NG: "NGN",
    CA: "CAD",
    EU: "EUR",
    AU: "AUD",
    ZA: "ZAR",
    KE: "KES",
    IN: "INR"
  };

  countrySelect.addEventListener("change", function () {
    currencySelect.value = countryCurrencies[countrySelect.value] || "GHS";
  });
}

setupCountryCurrency();
  return countryCurrencies[country] || "GHS";
}
function getLocationText() {
  if (deviceCoordinates) {
    return `${deviceCoordinates.latitude},${deviceCoordinates.longitude}`;
  }
  return String(getElementValue("location")).trim();
}

function getMapsLink(searchTerm) {
  const location = getLocationText();
  const query = location ? `${searchTerm} near ${location}` : searchTerm;
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query);
}

function getStylePreference() {
  const style = getElementValue("giftStyle");
  const feeling = getElementValue("giftFeeling");
  return [style, feeling].filter(Boolean);
}

function getPersonality() {
  return getElementValue("personality");
}
// Give gifts an age-relevance score.
function getAgeScore(gift, age) {
  const years = Number(age);

  if (!Number.isFinite(years) || years <= 0) return 0;

  const tags = gift.tags || [];

  if (years <= 12) {
    if (tags.some(tag =>
      ["sports", "art", "reading", "general"].includes(tag)
    )) return 3;

    if (tags.includes("beauty") || tags.includes("jewellery")) {
      return -2;
    }

    return 1;
  }

  if (years <= 17) {
    if (tags.some(tag =>
      ["sports", "gaming", "music", "technology", "art"].includes(tag)
    )) return 2;

    return 0;
  }

  if (tags.some(tag =>
    ["technology", "fashion", "jewellery", "beauty", "travel", "reading"].includes(tag)
  )) return 2;

  return 0;
}

// Give gifts an occasion-relevance score.
function getOccasionScore(gift, occasion) {
  const event = String(occasion || "").toLowerCase();
  const tags = gift.tags || [];
  const styles = gift.styles || [];
  const name = gift.name.toLowerCase();

  if (
    event.includes("anniversary") ||
    event.includes("valentine")
  ) {
    if (
      tags.includes("jewellery") ||
      styles.includes("personalised") ||
      name.includes("photo")
    ) return 3;
  }

  if (event.includes("graduation")) {
    if (
      tags.some(tag =>
        ["technology", "reading", "fashion", "travel"].includes(tag)
      ) ||
      styles.includes("practical")
    ) return 2;
  }

  if (
    event.includes("birthday") ||
    event.includes("christmas")
  ) {
    if (
      styles.includes("fun") ||
      tags.some(tag =>
        ["general", "gaming", "music", "sports"].includes(tag)
      )
    ) return 2;
  }

  if (
    event.includes("mother's day") ||
    event.includes("father's day")
  ) {
    if (
      styles.includes("thoughtful") ||
      tags.some(tag =>
        ["general", "jewellery", "beauty", "nature"].includes(tag)
      )
    ) return 2;
  }

  if (event.includes("just because")) {
    if (
      styles.includes("thoughtful") ||
      styles.includes("practical")
    ) return 1;
  }

  return 0;
}
function findGifts() {
  const interests = normaliseInterests(getElementValue("interests"));
  const currency = getCurrency();
  const budget = Number(getElementValue("budget"));
  const hasBudget = Number.isFinite(budget) && budget > 0;
  const styles = getStylePreference();
  const personality = getPersonality();

  const recipient = getElementValue("recipient");
  const age = getElementValue("age");
  const occasion = getElementValue("occasion");

  let candidates = giftCatalogue.map(gift => {
  const matchingTags = gift.tags.filter(tag =>
    interests.includes(tag)
  );

  const styleMatches = styles.filter(style =>
    gift.styles.includes(style)
  ).length;

  const personalityBonus =
    personality === "sporty" && gift.tags.includes("sports") ? 1 :
    personality === "techy" && gift.tags.includes("technology") ? 1 :
    personality === "creative" && gift.tags.includes("art") ? 1 :
    0;

  const ageScore = getAgeScore(gift, age);
  const occasionScore = getOccasionScore(gift, occasion);

  return {
    ...gift,
    score:
      matchingTags.length * 10 +
      styleMatches * 2 +
      personalityBonus +
      ageScore +
      occasionScore,
    matchedTags: matchingTags
  };
}).filter(gift => {
  const price = currency === "USD" ? gift.usd : gift.ghs;
  const interestMatches =
    interests.length === 0 || gift.matchedTags.length > 0;
  const budgetMatches = !hasBudget || price <= budget;

  return interestMatches && budgetMatches;
});let candidates = giftCatalogue.map(gift => {
  const matchingTags = gift.tags.filter(tag =>
    interests.includes(tag)
  );

  const styleMatches = styles.filter(style =>
    gift.styles.includes(style)
  ).length;

  const personalityBonus =
    personality === "sporty" && gift.tags.includes("sports") ? 1 :
    personality === "techy" && gift.tags.includes("technology") ? 1 :
    personality === "creative" && gift.tags.includes("art") ? 1 :
    0;

  const ageScore = getAgeScore(gift, age);
  const occasionScore = getOccasionScore(gift, occasion);

  return {
    ...gift,
    score:
      matchingTags.length * 10 +
      styleMatches * 2 +
      personalityBonus +
      ageScore +
      occasionScore,
    matchedTags: matchingTags
  };
}).filter(gift => {
  const price = currency === "USD" ? gift.usd : gift.ghs;
  const interestMatches =
    interests.length === 0 || gift.matchedTags.length > 0;
  const budgetMatches = !hasBudget || price <= budget;

  return interestMatches && budgetMatches;
});let candidates = giftCatalogue.map(gift => {
  const matchingTags = gift.tags.filter(tag =>
    interests.includes(tag)
  );

  const styleMatches = styles.filter(style =>
    gift.styles.includes(style)
  ).length;

  const personalityBonus =
    personality === "sporty" && gift.tags.includes("sports") ? 1 :
    personality === "techy" && gift.tags.includes("technology") ? 1 :
    personality === "creative" && gift.tags.includes("art") ? 1 :
    0;

  const ageScore = getAgeScore(gift, age);
  const occasionScore = getOccasionScore(gift, occasion);

  return {
    ...gift,
    score:
      matchingTags.length * 10 +
      styleMatches * 2 +
      personalityBonus +
      ageScore +
      occasionScore,
    matchedTags: matchingTags
  };
}).filter(gift => {
  const price = currency === "USD" ? gift.usd : gift.ghs;
  const interestMatches =
    interests.length === 0 || gift.matchedTags.length > 0;
  const budgetMatches = !hasBudget || price <= budget;

  return interestMatches && budgetMatches;
});let candidates = giftCatalogue.map(gift => {
    const matchingTags = gift.tags.filter(tag => interests.includes(tag));
    const styleMatches = styles.filter(style => gift.styles.includes(style)).length;
    const personalityBonus =
      personality === "sporty" && gift.tags.includes("sports") ? 1 :
      personality === "techy" && gift.tags.includes("technology") ? 1 :
      personality === "creative" && gift.tags.includes("art") ? 1 :
      0;

    return {
      ...gift,
      score: matchingTags.length * 10 + styleMatches * 2 + personalityBonus,
      matchedTags: matchingTags
    };
  }).filter(gift => {
    const price = currency === "USD" ? gift.usd : gift.ghs;
    const interestMatches = interests.length === 0 || gift.matchedTags.length > 0;
    const budgetMatches = !hasBudget || price <= budget;
    return interestMatches && budgetMatches;
  });

  // Sort by relevance, but vary gifts between matching interests.
  candidates.sort((a,b) => b.score - a.score);

  // Round-robin selection: give each chosen interest a chance.
  const recommendations = [];
  const used = new Set();

  const orderedInterests = interests.length ? interests : ["general"];

  while (recommendations.length < 10) {
    let added = false;

    for (const interest of orderedInterests) {
      if (recommendations.length >= 10) break;

      const gift = candidates.find(item =>
        !used.has(item.name) && item.matchedTags.includes(interest)
      );

      if (gift) {
        recommendations.push(gift);
        used.add(gift.name);
        added = true;
      }
    }

    if (!added) break;
  }

  // Fill remaining spaces with other relevant gifts.
  candidates.forEach(gift => {
    if (recommendations.length < 10 && !used.has(gift.name)) {
      recommendations.push(gift);
      used.add(gift.name);
    }
  });

  const results = document.getElementById("results");
  if (!results) {
    alert("The results section is missing from index.html.");
    return;
  }

  if (recommendations.length === 0) {
  results.innerHTML = `
    <h2>Gift matching diagnostic</h2>
    <p>Interests detected: ${interests.join(", ") || "NONE"}</p>
    <p>Matching gifts found: ${candidates.length}</p>
    <p>Currency: ${currency}</p>
    <p>Budget: ${hasBudget ? budget : "No budget limit"}</p>
  `;
  return;
}

  const cards = recommendations.map((gift,index) => {
    const price = currency === "USD" ? `$${gift.usd}` : `GH₵${gift.ghs}`;
    const mapLink = getMapsLink(`${gift.shop} ${gift.name}`);
    return `
      <article class="gift-card">
        <p>GIFT ${index + 1}</p>
        <h3>${escapeHTML(gift.name)}</h3>
        <p>${escapeHTML(gift.detail)}</p>
        <p><strong>Estimated price: ${price}</strong></p>
        <p><small>Suggested interests: ${escapeHTML(gift.matchedTags.join(", ") || "General")}</small></p>
        <a href="${mapLink}" target="_blank" rel="noopener noreferrer">📍 Find a Store</a>
      </article>
    `;
  }).join("");

  results.innerHTML = `
    <h2>Your Gift Recommendations 🎁</h2>
    <p>We found ${recommendations.length} gift ideas for ${escapeHTML(recipient || "your recipient")}.</p>
    ${age ? `<p>Age: ${escapeHTML(age)}</p>` : ""}
    ${occasion ? `<p>Occasion: ${escapeHTML(occasion)}</p>` : ""}
    ${cards}
    <p>Prices are estimates. Contact shops to confirm availability and prices.</p>
  `;
}

window.findGifts = findGifts;

function setupLocationButton() {
  const input = document.getElementById("location");
  if (!input || document.getElementById("useMyLocation")) return;

  const button = document.createElement("button");
  button.type = "button";
  button.id = "useMyLocation";
  button.textContent = "📍 Use my current location";
  button.style.cssText = "margin-top:10px;background:#222;color:#d8b979;border:1px solid #d8b979;";

  input.insertAdjacentElement("afterend",button);
  input.addEventListener("input",() => deviceCoordinates = null);

  button.addEventListener("click",() => {
    if (!navigator.geolocation) {
      alert("Please type your city or town instead.");
      return;
    }

    button.disabled = true;
    button.textContent = "Finding location...";

    navigator.geolocation.getCurrentPosition(
      position => {
        deviceCoordinates = {
          latitude:position.coords.latitude,
          longitude:position.coords.longitude
        };
        input.value = "Current location selected";
        button.textContent = "✓ Location selected";
        button.disabled = false;
      },
      () => {
        button.disabled = false;
        button.textContent = "📍 Use my current location";
        alert("Location access failed. Please type your city or town.");
      }
    );
  });
}

document.addEventListener("DOMContentLoaded",setupLocationButton);
