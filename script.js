let selectedCategory = "card";

const rewards = {
  card: [
    { name: "Common Raw Card", chance: 60 },
    { name: "Rare Raw Card", chance: 25 },
    { name: "Ultra Rare Raw Card", chance: 10 },
    { name: "Secret Rare Card", chance: 4 },
    { name: "Chase Raw Card", chance: 1 }
  ],

  slab: [
    { name: "PSA 8 Slab", chance: 45 },
    { name: "PSA 9 Slab", chance: 35 },
    { name: "PSA 10 Slab", chance: 15 },
    { name: "BGS 10 Slab", chance: 4 },
    { name: "Black Label Slab", chance: 1 }
  ],

  pack: [
    { name: "Normal Booster Pack", chance: 55 },
    { name: "Premium Pack", chance: 25 },
    { name: "Japanese Pack", chance: 12 },
    { name: "Vintage Pack", chance: 6 },
    { name: "God Pack", chance: 2 }
  ],

  box: [
    { name: "Modern Booster Box", chance: 50 },
    { name: "Japanese Booster Box", chance: 25 },
    { name: "Premium Booster Box", chance: 15 },
    { name: "Rare Sealed Box", chance: 8 },
    { name: "Vintage Booster Box", chance: 2 }
  ]
};

function selectCategory(category) {
  selectedCategory = category;

  const names = {
    card: "Blind Cards",
    slab: "Blind Slabs",
    pack: "Blind Packs",
    box: "Booster Boxes"
  };

  document.getElementById("selectedCategory").innerText =
    "Selected: " + names[category];
}

document.getElementById("openBtn").addEventListener("click", openPack);

function openPack() {
  const pack = document.getElementById("pack");
  const cards = document.getElementById("cards");

  cards.innerHTML = "";
  pack.classList.add("shake");

  setTimeout(() => {
    pack.classList.remove("shake");

    let random = Math.random() * 100;
    let total = 0;
    let result;

    for (let item of rewards[selectedCategory]) {
      total += item.chance;

      if (random <= total) {
        result = item;
        break;
      }
    }

    const card = document.createElement("div");
    card.classList.add("card");
    card.innerText = result.name;

    if (
      result.name.includes("Chase") ||
      result.name.includes("PSA 10") ||
      result.name.includes("Black Label") ||
      result.name.includes("God") ||
      result.name.includes("Vintage")
    ) {
      card.classList.add("rainbow");
    }

    cards.appendChild(card);
  }, 500);
}