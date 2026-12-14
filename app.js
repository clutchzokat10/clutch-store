
function findGifts() {
  const recipient = document.getElementById("recipient").value;
  const age = Number(document.getElementById("age").value);
  const occasion = document.getElementById("occasion").value;
  const interests = document.getElementById("interests").value.toLowerCase();
  const budget = Number(document.getElementById("budget").value);
  const currency = document.getElementById("currency").value;
  const location = document.getElementById("location").value.trim();
  const results = document.getElementById("results");

  if (!age || age < 1 || age > 120 || !budget || budget <= 0 || !location) {
    results.innerHTML = "<p>Please enter a valid age, budget and location.</p>";
    return;
  }

  const gifts = [
    {
      name: "Wireless Headphones",
      price: currency === "GHS" ? 300 : 25,
      interests: ["music", "gaming", "technology"],
      description: "A great gift for music and gaming lovers."
    },
    {
      name: "Stylish Wristwatch",
      price: currency === "GHS" ? 250 : 20,
      interests: ["fashion", "style", "accessories"],
      description: "A stylish everyday accessory."
    },
    {
      name: "Football Jersey",
      price: currency === "GHS" ? 200 : 18,
      interests: ["football", "soccer", "sports"],
      description: "Perfect for a football fan."
    },
    {
      name: "Perfume Gift Set",
      price: currency === "GHS" ? 180 : 15,
      interests: ["beauty", "fashion", "perfume"],
      description: "A thoughtful personal gift."
    },
    {
      name: "Gaming Accessories",
      price: currency === "GHS" ? 280 : 23,
      interests: ["gaming", "technology"],
      description: "A fun surprise for gamers."
    },
    {
      name: "Personalised Photo Album",
      price: currency === "GHS" ? 100 : 10,
      interests: ["photography", "memories", "art"],
      description: "A meaningful gift full of memories."
    },
    {
      name: "Book Gift Set",
      price: currency === "GHS" ? 120 : 12,
      interests: ["reading", "books", "education"],
      description: "A lovely choice for book lovers."
    },
    {
      name: "Gift Box",
      price: currency === "GHS" ? 150 : 14,
      interests: [],
      description: "A surprise box for someone special."
    }
  ];

  const matches = gifts
    .filter(gift => gift.price <= budget)
    .map(gift => {
      const score = gift.interests.filter(word =>
        interests.includes(word)
      ).length;

      return { ...gift, score };
    })
    .sort((a, b) => b.score - a.score);

  const money = currency === "GHS" ? "₵" : "$";

  results.innerHTML = `
    <h2>🎁 Your gift recommendations</h2>
    <p>For your ${recipient}, age ${age}</p>
    <p>Occasion: ${occasion}</p>
    <p>Location: ${location}</p>
    <br>
    ${
      matches.length
        ? matches.slice(0, 5).map(gift => `
          <div class="gift-result">
            <h3>${gift.name}</h3>
            <p>${gift.description}</p>
            <strong>${money}${gift.price.toFixed(2)}</strong>
          </div>
        `).join("")
        : "<p>No matching gifts found within your budget. Try increasing it.</p>"
    }
    <p><small>These are sample recommendations, not verified shop listings or live prices.</small></p>
  `;
}
