const produce = [
    // ── FRUITS ──
    {
        name: "Mango",
        emoji: "🥭",
        type: "Fruit",
        season: "Summer (March–May)",
        districts: ["Thiruvananthapuram", "Kollam", "Kottayam", "Ernakulam", "Thrissur", "Malappuram", "Kozhikode"],
        description: "Kerala's king of fruits, the mango bursts into season through the hot summer months. Local varieties like Neelam, Alphonso, and Muvandan are beloved across the state for their rich sweetness.",
        nutrition: ["Vitamin C", "Vitamin A", "Folate", "Potassium", "Antioxidants"],
        bestIn: "April – May",
        localName: "Manga (മാങ്ങ)"
    },
    {
        name: "Jackfruit",
        emoji: "🍈",
        type: "Fruit",
        season: "Summer (March–May)",
        districts: ["Wayanad", "Idukki", "Kottayam", "Thrissur", "Ernakulam", "Kozhikode", "Kannur"],
        description: "Kerala's state fruit, jackfruit is a versatile giant. Eaten ripe as a sweet fruit or raw as a vegetable , it is central to Kerala cuisine and culture.",
        nutrition: ["Vitamin B6", "Potassium", "Dietary Fibre", "Magnesium", "Vitamin C"],
        bestIn: "March – June",
        localName: "Chakka (ചക്ക)"
    },
    {
        name: "Pineapple",
        emoji: "🍍",
        type: "Fruit",
        season: "Summer (March–May)",
        districts: ["Ernakulam", "Thrissur", "Kottayam", "Idukki"],
        description: "The Vazhakulam variety from Ernakulam is internationally famous for its sweetness. Kerala pineapple has a GI (Geographical Indication) tag and is cultivated extensively in the midland regions.",
        nutrition: ["Vitamin C", "Manganese", "Bromelain", "Vitamin B1", "Antioxidants"],
        bestIn: "March – May",
        localName: "Kayitta (കൈതച്ചക്ക)"
    },
    {
        name: "Banana",
        emoji: "🍌",
        type: "Fruit",
        season: "Monsoon (June–September)",
        districts: ["Thiruvananthapuram", "Kollam", "Kottayam", "Wayanad", "Malappuram", "Kozhikode", "Kannur", "Kasaragod"],
        description: "Kerala is one of India's top banana producers. Varieties like Nendran, Robusta, and Red Banana are available year-round, but monsoon sees peak production of most native cultivars.",
        nutrition: ["Potassium", "Vitamin B6", "Vitamin C", "Magnesium", "Dietary Fibre"],
        bestIn: "Year-round · peak June–August",
        localName: "Vaazha (വാഴ)"
    },
    {
        name: "Watermelon",
        emoji: "🍉",
        type: "Fruit",
        season: "Summer (March–May)",
        districts: ["Palakkad", "Thrissur", "Malappuram", "Alappuzha"],
        description: "Watermelon thrives in the warm plains of Palakkad and coastal Alappuzha. Harvested right as temperatures peak, it is a popular cooling fruit sold widely on roadsides.",
        nutrition: ["Vitamin A", "Vitamin C", "Lycopene", "Potassium", "Hydration"],
        bestIn: "April – May",
        localName: "Tharbooz (തർബൂസ്)"
    },
    {
        name: "Guava",
        emoji: "🍐",
        type: "Fruit",
        season: "Winter (December–February)",
        districts: ["Thiruvananthapuram", "Kollam", "Pathanamthitta", "Ernakulam", "Kozhikode"],
        description: "Winter guavas from central Kerala are firm, aromatic, and packed with vitamin C. Both pink-fleshed and white-fleshed varieties are grown, often eaten raw or made into jams.",
        nutrition: ["Vitamin C", "Dietary Fibre", "Folate", "Potassium", "Antioxidants"],
        bestIn: "December – February",
        localName: "Perakka (പേരക്ക)"
    },
    {
        name: "Papaya",
        emoji: "🥑",
        type: "Fruit",
        season: "Post-Monsoon (October–November)",
        districts: ["Thiruvananthapuram", "Kollam", "Alappuzha", "Ernakulam", "Thrissur", "Malappuram"],
        description: "Post-monsoon papaya from Kerala's coastal and midland areas is especially sweet and soft. Consumed fresh or as part of juices and salads, it is a nutritional powerhouse.",
        nutrition: ["Vitamin C", "Vitamin A", "Papain enzyme", "Folate", "Potassium"],
        bestIn: "October – November",
        localName: "Omakaya (ഓമക്കായ)"
    },
    {
        name: "Coconut",
        emoji: "🥥",
        type: "Fruit",
        season: "Monsoon (June–September)",
        districts: ["Thiruvananthapuram", "Kollam", "Alappuzha", "Ernakulam", "Thrissur", "Malappuram", "Kozhikode", "Kannur", "Kasaragod"],
        description: "Known as the tree of life, coconut is inseparable from Kerala's identity. Peak tender coconut season during the monsoon provides a refreshing, electrolyte-rich drink across the state.",
        nutrition: ["Healthy fats", "Electrolytes", "Vitamin C", "Manganese", "Lauric acid"],
        bestIn: "June – September (tender)",
        localName: "Thenga (തേങ്ങ)"
    },
    {
        name: "Rambutan",
        emoji: "🫐",
        type: "Fruit",
        season: "Monsoon (June–September)",
        districts: ["Wayanad", "Idukki", "Kozhikode", "Kannur"],
        description: "Rambutan thrives in the high-rainfall areas of Wayanad and Idukki. Its spiky red skin hides a sweet, translucent flesh similar to lychee. A delicacy that appears only in monsoon markets.",
        nutrition: ["Vitamin C", "Iron", "Calcium", "Niacin", "Zinc"],
        bestIn: "July – August",
        localName: "Rambutan (റംബൂട്ടൻ)"
    },
    {
        name: "Star Fruit",
        emoji: "⭐",
        type: "Fruit",
        season: "Post-Monsoon (October–November)",
        districts: ["Thrissur", "Ernakulam", "Kottayam", "Kozhikode"],
        description: "Also called carambola, star fruit is popular in central Kerala. Its distinct star-shaped cross-section and tangy-sweet flavour make it a favourite for juices, chutneys, and fresh eating.",
        nutrition: ["Vitamin C", "Antioxidants", "Dietary Fibre", "Potassium", "B vitamins"],
        bestIn: "October – December",
        localName: "Irumban puli (ഇരുമ്പൻ പുളി)"
    },

    // VEGETABLES 
    {
        name: "Bitter Gourd",
        emoji: "🥬",
        type: "Vegetable",
        season: "Summer (March–May)",
        districts: ["Palakkad", "Thrissur", "Alappuzha", "Malappuram", "Kozhikode"],
        description: "A staple of Kerala cooking, bitter gourd (pavakka) is celebrated for its medicinal properties. Summer varieties grown in Palakkad's dry fields are prized for their intense bitterness and flavour.",
        nutrition: ["Vitamin C", "Iron", "Folate", "Blood sugar regulation", "Antioxidants"],
        bestIn: "March – May",
        localName: "Pavakka (പാവക്ക)"
    },
    {
        name: "Ash Gourd",
        emoji: "🫑",
        type: "Vegetable",
        season: "Winter (December–February)",
        districts: ["Alappuzha", "Kottayam", "Ernakulam", "Thrissur", "Pathanamthitta"],
        description: "Essential for the iconic Kerala 'Olan' and 'Kalan' dishes. Ash gourd is a cool-season vegetable with a mild flavour and high water content, perfect for curries, juices, and sweets.",
        nutrition: ["Vitamin C", "Vitamin B", "Calcium", "Iron", "Dietary Fibre"],
        bestIn: "December – February",
        localName: "Kumbalanga (കുമ്പളങ്ങ)"
    },
    {
        name: "Drumstick",
        emoji: "🌿",
        type: "Vegetable",
        season: "Post-Monsoon (October–November)",
        districts: ["Thiruvananthapuram", "Kollam", "Pathanamthitta", "Ernakulam", "Kozhikode", "Kannur"],
        description: "Drumstick (Muringakka) is a nutritional powerhouse used in Kerala's sambar and fish curries. Post-monsoon brings the best crop — long, tender pods with soft, protein-rich flesh.",
        nutrition: ["Calcium", "Iron", "Vitamin C", "Protein", "Vitamin A"],
        bestIn: "October – January",
        localName: "Muringakka (മുരിങ്ങക്ക)"
    },
    {
        name: "Snake Gourd",
        emoji: "🥒",
        type: "Vegetable",
        season: "Monsoon (June–September)",
        districts: ["Alappuzha", "Ernakulam", "Thrissur", "Kottayam", "Palakkad"],
        description: "Snake gourd or padavalanga is a long, twisting vegetable abundant during the monsoon months. Used in thoran (stir-fry) and curries, it is a light and easily digestible monsoon staple.",
        nutrition: ["Vitamin A", "Vitamin B", "Calcium", "Dietary Fibre", "Phosphorus"],
        bestIn: "June – September",
        localName: "Padavalanga (പടവലങ്ങ)"
    },
    {
        name: "Elephant Yam",
        emoji: "🫚",
        type: "Vegetable",
        season: "Post-Monsoon (October–November)",
        districts: ["Pathanamthitta", "Kottayam", "Idukki", "Wayanad", "Ernakulam"],
        description: "Chena is a festive root vegetable central to the Onam sadya feast. Harvested in October-November, it is made into curries, chips, and the beloved Chena Mezhukkupuratti.",
        nutrition: ["Potassium", "Vitamin B6", "Dietary Fibre", "Omega-3 fatty acids", "Vitamin C"],
        bestIn: "October – November",
        localName: "Chena (ചേന)"
    },
    {
        name: "Cowpea",
        emoji: "🫘",
        type: "Vegetable",
        season: "Winter (December–February)",
        districts: ["Thiruvananthapuram", "Kollam", "Palakkad", "Thrissur", "Malappuram"],
        description: "Cowpea (Vanpayar) is a versatile legume grown across Kerala in the cool months. The red variety is used for the famous 'Vanpayar Puzhukku' served with steamed tapioca — a beloved breakfast dish.",
        nutrition: ["Protein", "Iron", "Folate", "Potassium", "Dietary Fibre"],
        bestIn: "December – February",
        localName: "Vanpayar (വൺപയർ)"
    },
    {
        name: "Brinjal",
        emoji: "🍆",
        type: "Vegetable",
        season: "Monsoon (June–September)",
        districts: ["Palakkad", "Malappuram", "Kozhikode", "Kannur", "Thiruvananthapuram"],
        description: "Brinjal or eggplant is a monsoon crop thriving in rain-fed farms of north Kerala. Used in spicy curries, pickles, and baked preparations, the purple and green varieties are both popular.",
        nutrition: ["Dietary Fibre", "Vitamin B1", "Potassium", "Folate", "Antioxidants"],
        bestIn: "June – August",
        localName: "Vazhuthananga (വഴുതനങ്ങ)"
    },
    {
        name: "Tapioca",
        emoji: "🌾",
        type: "Vegetable",
        season: "Post-Monsoon (October–November)",
        districts: ["Thiruvananthapuram", "Kollam", "Pathanamthitta", "Kottayam", "Idukki", "Wayanad"],
        description: "Tapioca (Kappa) is a cultural cornerstone of Kerala's food identity. Harvested after the monsoon, it is steamed, boiled, or made into curries. Kappa with fish curry is an iconic Kerala comfort meal.",
        nutrition: ["Carbohydrates", "Calcium", "Vitamin C", "Iron", "Dietary Fibre"],
        bestIn: "October – December",
        localName: "Kappa (കപ്പ)"
    },
    {
        name: "Long Bean",
        emoji: "🫛",
        type: "Vegetable",
        season: "Summer (March–May)",
        districts: ["Ernakulam", "Thrissur", "Alappuzha", "Kottayam", "Malappuram"],
        description: "Long beans (Achinga payar) are a summer vegetable eaten young and tender. Stir-fried with grated coconut as 'Achinga Thoran', they are a staple side dish across Kerala households.",
        nutrition: ["Vitamin A", "Vitamin C", "Iron", "Protein", "Dietary Fibre"],
        bestIn: "March – May",
        localName: "Achinga Payar (അച്ചിങ്ങ)"
    },
    {
        name: "Pumpkin",
        emoji: "🎃",
        type: "Vegetable",
        season: "Winter (December–February)",
        districts: ["Palakkad", "Alappuzha", "Ernakulam", "Thrissur", "Kollam"],
        description: "Winter pumpkin in Kerala is sweeter and denser than monsoon varieties. Used in the famous Olan (pumpkin-coconut curry) served at Onam, it is a culturally significant vegetable.",
        nutrition: ["Vitamin A", "Vitamin C", "Potassium", "Dietary Fibre", "Iron"],
        bestIn: "November – January",
        localName: "Mathan (മത്തൻ)"
    }
];

// ── Render Cards ──
function renderCards(items) {
    const grid = document.getElementById('cards-grid');
    const noResults = document.getElementById('no-results');
    const countEl = document.getElementById('results-count');

    grid.innerHTML = '';

    if (items.length === 0) {
        noResults.style.display = 'block';
        countEl.textContent = 'No items found';
        return;
    }

    noResults.style.display = 'none';
    countEl.textContent = `Showing ${items.length} item${items.length !== 1 ? 's' : ''}`;

    items.forEach((item, i) => {
        const card = document.createElement('div');
        card.className = `card ${item.type.toLowerCase()}`;
        card.style.animationDelay = `${i * 0.04}s`;

        const districtDisplay = item.districts.length > 2
            ? `${item.districts[0]}, ${item.districts[1]} +${item.districts.length - 2} more`
            : item.districts.join(', ');

        card.innerHTML = `
      <div class="card-image">${item.emoji}</div>
      <div class="card-body">
        <div class="card-badges">
          <span class="badge badge-type-${item.type.toLowerCase()}">${item.type}</span>
          <span class="badge badge-season">${item.season.split(' ')[0]}</span>
        </div>
        <div class="card-name">${item.name}</div>
        <div class="card-district">Best in <span>${districtDisplay}</span></div>
      </div>
    `;

        card.addEventListener('click', () => openPopup(item));
        grid.appendChild(card);
    });
}

// ── Filtering ──
function applyFilters() {
    const district = document.getElementById('district').value;
    const season = document.getElementById('season').value;
    const type = document.getElementById('type').value;

    const filtered = produce.filter(item => {
        const districtMatch = district === 'all' || item.districts.includes(district);
        const seasonMatch = season === 'all' || item.season === season;
        const typeMatch = type === 'all' || item.type === type;
        return districtMatch && seasonMatch && typeMatch;
    });

    renderCards(filtered);
}

function resetFilters() {
    document.getElementById('district').value = 'all';
    document.getElementById('season').value = 'all';
    document.getElementById('type').value = 'all';
    renderCards(produce);
}

// ── Popup ──
function openPopup(item) {
    document.getElementById('popup-emoji').textContent = item.emoji;
    document.getElementById('popup-name').textContent = item.name;
    document.getElementById('popup-desc').textContent = item.description;

    document.getElementById('popup-meta').innerHTML = `
    <span class="badge badge-type-${item.type.toLowerCase()}">${item.type}</span>
    <span class="badge badge-season">${item.season}</span>
  `;

    document.getElementById('popup-details').innerHTML = `
    <div class="detail-item">
      <div class="detail-label">Local Name</div>
      <div class="detail-value">${item.localName}</div>
    </div>
    <div class="detail-item">
      <div class="detail-label">Best Season</div>
      <div class="detail-value">${item.bestIn}</div>
    </div>
    <div class="detail-item" style="grid-column: span 2">
      <div class="detail-label">Available Districts</div>
      <div class="detail-value">${item.districts.join(' · ')}</div>
    </div>
  `;

    document.getElementById('popup-nutrition').innerHTML =
        item.nutrition.map(n => `<span class="nutrition-tag">${n}</span>`).join('');

    document.getElementById('popup-overlay').classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closePopup() {
    document.getElementById('popup-overlay').classList.remove('open');
    document.body.style.overflow = '';
}

// Close popup with Escape key
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closePopup();
});

// ── Init ──
renderCards(produce);