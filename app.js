
function findGifts() {
  const recipient = document.getElementById("recipient").value;
  const age = Number(document.getElementById("age").value);
  const occasion = document.getElementById("occasion").value;
  const interests = document.getElementById("interests").value.toLowerCase().trim();
  const budget = Number(document.getElementById("budget").value);
  const currency = document.getElementById("currency").value;
  const location = document.getElementById("location").value.trim();
  const results = document.getElementById("results");

  function safe(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);
  }

  if (!age || age < 1 || age > 120 || !budget || budget <= 0 || !location || !interests) {
    results.innerHTML = "<p>Please enter a valid age, budget, location and interests.</p>";
    return;
  }

  // Connect common words and phrases to gift categories.
  const interestGroups = {
    football: ["football", "soccer", "premier league", "footballer"],
    gaming: ["gaming", "gamer", "video games", "playstation", "ps5", "xbox", "nintendo"],
    music: ["music", "singing", "singer", "musician", "guitar", "piano", "dj"],
    technology: ["technology", "tech", "gadgets", "coding", "computers", "programming"],
    basketball: ["basketball", "nba"],
    sports: ["sports", "athletics", "running", "fitness", "gym"],
    fashion: ["fashion", "clothes", "style", "outfits", "streetwear"],
    beauty: ["beauty", "skincare", "makeup", "perfume", "cosmetics"],
    reading: ["reading", "books", "novels", "writing"],
    art: ["art", "drawing", "painting", "crafts", "design"],
    photography: ["photography", "photographer", "camera"],
    cooking: ["cooking", "baking", "chef", "food"],
    travel: ["travel", "travelling", "adventure", "exploring"],
    movies: ["movies", "films", "cinema", "acting"],
    pets: ["pets", "dogs", "cats", "animals"],
    nature: ["nature", "gardening", "plants", "flowers"],
    dance: ["dance", "dancing", "choreography"],
    cars: ["cars", "automobiles", "racing", "motorbikes"],
    education: ["education", "studying", "school", "science", "learning"],
    jewellery: ["jewellery", "jewelry", "necklaces", "bracelets", "rings"]
  };

  const selectedCategories = Object.keys(interestGroups).filter(category =>
    interestGroups[category].some(word => interests.includes(word))
  );

  if (selectedCategories.length === 0) {
    results.innerHTML = `
      <h2>Let's understand their interests better!</h2>
      <p>We couldn't match those interests yet.</p>
      <p>Try words like football, gaming, music, art, fashion or technology.</p>
    `;
    return;
  }

  // Sample gift catalogue. Prices are estimates, not live shop prices.
  const gifts = [
    { name: "Football Jersey", price: [200, 18], tags: ["football", "sports"], description: "A jersey from their favourite team." },
    { name: "Football Boots", price: [350, 35], tags: ["football", "sports"], description: "A new pair of boots for the pitch." },
    { name: "Football", price: [100, 12], tags: ["football", "sports"], description: "A quality ball for practice and matches." },
    { name: "Football Training Kit", price: [180, 20], tags: ["football", "sports"], description: "Training clothes for a football fan." },
    { name: "Gaming Headset", price: [300, 25], tags: ["gaming", "technology"], description: "A headset for immersive gaming." },
    { name: "Gaming Mouse", price: [180, 18], tags: ["gaming", "technology"], description: "A responsive mouse for gaming." },
    { name: "Gaming Controller", price: [280, 25], tags: ["gaming", "technology"], description: "An extra controller for their favourite games." },
    { name: "LED Gaming Lights", price: [150, 15], tags: ["gaming", "technology"], description: "Colourful lighting for their gaming setup." },
    { name: "Gaming Desk Mat", price: [100, 10], tags: ["gaming", "technology"], description: "A large mat for their gaming desk." },
    { name: "Wireless Earbuds", price: [250, 22], tags: ["music", "technology"], description: "Wireless listening for music lovers." },
    { name: "Portable Speaker", price: [280, 25], tags: ["music", "technology"], description: "A speaker for music anywhere." },
    { name: "Musical Instrument", price: [350, 35], tags: ["music"], description: "An instrument to help them practise." },
    { name: "Music Record or Album", price: [120, 12], tags: ["music"], description: "An album from an artist they love." },
    { name: "Phone Stand", price: [70, 8], tags: ["technology"], description: "A useful stand for their phone." },
    { name: "Mini Bluetooth Keyboard", price: [180, 18], tags: ["technology", "gaming"], description: "A compact keyboard for everyday use." },
    { name: "Basketball", price: [150, 15], tags: ["basketball", "sports"], description: "A basketball for practice and fun." },
    { name: "Gym Water Bottle", price: [80, 9], tags: ["sports"], description: "A reusable bottle for workouts." },
    { name: "Sports Training Bag", price: [180, 18], tags: ["sports"], description: "A practical bag for sports equipment." },
    { name: "Stylish Hoodie", price: [220, 22], tags: ["fashion"], description: "A comfortable hoodie in their style." },
    { name: "Fashion Accessories", price: [120, 12], tags: ["fashion", "jewellery"], description: "Accessories that match their personal style." },
    { name: "Skincare Gift Set", price: [180, 18], tags: ["beauty"], description: "A skincare collection for beauty lovers." },
    { name: "Perfume Gift Set", price: [180, 18], tags: ["beauty"], description: "A fragrance gift for someone who loves perfume." },
    { name: "Novel Collection", price: [120, 12], tags: ["reading"], description: "Books from a genre they enjoy." },
    { name: "Personalised Bookmark", price: [50, 5], tags: ["reading"], description: "A bookmark made personal to them." },
    { name: "Art Supply Kit", price: [150, 15], tags: ["art"], description: "Pens, paints and tools for creativity." },
    { name: "Sketchbook Set", price: [90, 9], tags: ["art"], description: "A sketchbook for drawing ideas." },
    { name: "Photography Tripod", price: [180, 18], tags: ["photography"], description: "A tripod for steady photographs." },
    { name: "Camera Accessories", price: [200, 20], tags: ["photography"], description: "Useful extras for their camera." },
    { name: "Baking Starter Kit", price: [180, 18], tags: ["cooking"], description: "Baking tools for someone who loves baking." },
    { name: "Cooking Utensil Set", price: [150, 15], tags: ["cooking"], description: "Useful kitchen tools for a home chef." },
    { name: "Travel Backpack", price: [250, 25], tags: ["travel"], description: "A backpack for their next adventure." },
    { name: "Travel Journal", price: [80, 8], tags: ["travel", "writing"], description: "A journal for recording their adventures." },
    { name: "Movie Night Box", price: [130, 13], tags: ["movies"], description: "Snacks and treats for movie nights." },
    { name: "Pet Toy Bundle", price: [100, 10], tags: ["pets"], description: "Fun toys for their furry friend." },
    { name: "Plant Starter Kit", price: [100, 10], tags: ["nature"], description: "Everything to start growing a plant." },
    { name: "Dance Practice Outfit", price: [200, 20], tags: ["dance", "fashion"], description: "Comfortable clothes for dance practice." },
    { name: "Car Cleaning Kit", price: [150, 15], tags: ["cars"], description: "Useful cleaning accessories for car lovers." },
    { name: "Science Experiment Kit", price: [180, 18], tags: ["education"], description: "A fun kit for exploring science." },
    { name: "Personalised Necklace", price: [150, 15], tags: ["jewellery"], description: "A necklace with a personal touch." }
  ];

  const currencyIndex = currency === "GHS" ? 0 : 1;
  const money = currency === "GHS" ? "₵" : "$";

  // Only recommend gifts that match at least one selected interest.
  const matches = gifts
    .filter(gift =>
      gift.price[currencyIndex] <= budget &&
      gift.tags.some(tag => selectedCategories.includes(tag))
    )
    .map(gift => ({
      ...gift,
      score: gift.tags.filter(tag => selectedCategories.includes(tag)).length
    }))
    .sort((a, b) => b.score - a.score);

  results.innerHTML = `
    <h2>🎁 Your personalised gift recommendations</h2>
    <p>For your ${safe(recipient)}, age ${age}</p>
    <p>Occasion: ${safe(occasion)}</p>
    <p>Interests: ${safe(interests)}</p>
    <p>Location: ${safe(location)}</p>
    <hr>
    ${
      matches.length
        ? matches.map(gift => `
            <div class="gift-result">
              <h3>${safe(gift.name)}</h3>
              <p>${safe(gift.description)}</p>
              <strong>${money}${gift.price[currencyIndex].toFixed(2)}</strong>
              <p><small>Matched interests: ${gift.tags.filter(tag => selectedCategories.includes(tag)).join(", ")}</small></p>
            </div>
          `).join("")
        : "<p>No relevant gifts found within this budget. Try increasing your budget.</p>"
    }
    <p><small>These are sample ideas and estimated prices, not verified shop listings or live prices.</small></p>
  `;
}
