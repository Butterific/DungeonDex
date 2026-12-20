const statuselement = document.querySelector("#status");
const cardsdiv = document.querySelector("#cards");

const cardLabels = {
  num: "Card number",
  name: "Name",
  series: "Series",
  type: "Type",
  rarity: "Rarity",
  tier: "Tier",
  code: "Card code",
  b62: "B62 code"
};

function createCardDetails(card) {
  const details = document.createElement("dl");

  for (const fieldName of Object.keys(card)) {
    const term = document.createElement("dt");
    term.textContent = cardLabels[fieldName];

    const description = document.createElement("dd");
    description.textContent = card[fieldName];

    details.append(term, description);
  }

  return details;
}

function createCardSection(card) {
  const section = document.createElement("section");
  const header = document.createElement("h3");
  header.textContent = `#${card.num}: ${card.name}`;

  section.append(header, createCardDetails(card));
  return section;
}

function groupCardsByType(cards) {
  const groups = {};

  for (const card of cards) {
    const type = card.type;

    if (!groups[type]) {
      groups[type] = [];
    }

    groups[type].push(card); 
  }

  return groups;
}

function rendcards(cards) {
  const groups = groupCardsByType(cards);

  for (const type of Object.keys(groups)) {
    const group = groups[type];
    const section = document.createElement("section");
    const header = document.createElement("h2");
    header.textContent = `${type} cards`;

    const count = document.createElement("h1");
    count.textContent = `${group.length} cards`;

    section.append(header, count);

    for (const card of group) {
      section.append(createCardSection(card));
    }

    cardsdiv.append(section);
  }

  statuselement.textContent = `${cards.length} cards loaded`;
}

async function cardloader() {
  try {
    const cardset = await fetch("./cards.json");

    if (!cardset.ok) {
      throw new Error(`failed to load cards.json.`);
    }

    const cards = await cardset.json();

    rendcards(cards);
    // err catcher
  } catch (error) {
    statuselement.textContent = `failed to display cards: ${error.message}`;
  }
}

cardloader();