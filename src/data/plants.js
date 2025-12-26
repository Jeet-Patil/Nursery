// plants.js - Contains all plant data and recommendation logic

// Complete plant database with realistic information
export const plantsData = [
  {
    id: 1,
    name: "Snake Plant",
    scientificName: "Sansevieria trifasciata",
    category: "indoor",
    price: 299,
    image: "/images/Snake%20plant.jpg",
    description: "Very forgiving plant. Tolerates low light and infrequent watering. Good for beginners.",
    careLevel: "easy",
    // Plant Care Advisor attributes
    lightNeeds: ["indoor", "partial"],
    waterFrequency: "rarely",
    benefits: ["air-purification", "low-maintenance", "decor"],
    tips: [
      "Water every 2-3 weeks",
      "Doesn't like too much water",
      "Can handle neglect pretty well"
    ]
  },
  {
    id: 2,
    name: "Money Plant",
    scientificName: "Epipremnum aureum",
    category: "indoor",
    price: 199,
    image: "/images/Money%20Plant%20(Pothos).jpg",
    description: "Grows fast and is hard to kill. Can be kept in water or soil. Adapts to most conditions.",
    careLevel: "easy",
    lightNeeds: ["indoor", "partial"],
    waterFrequency: "sometimes",
    benefits: ["air-purification", "low-maintenance", "decor"],
    tips: [
      "Water when soil feels dry",
      "Can grow in just water",
      "Trim to keep it looking tidy"
    ]
  },
  {
    id: 3,
    name: "Areca Palm",
    scientificName: "Dypsis lutescens",
    category: "indoor",
    price: 599,
    image: "/images/Areca%20Palm.jpg",
    description: "Popular for homes and offices. Needs regular watering and some attention but worth it.",
    careLevel: "moderate",
    lightNeeds: ["indoor", "partial"],
    waterFrequency: "often",
    benefits: ["air-purification", "decor"],
    tips: [
      "Likes moist soil",
      "Mist leaves occasionally",
      "Keep away from direct afternoon sun"
    ]
  },
  {
    id: 4,
    name: "ZZ Plant",
    scientificName: "Zamioculcas zamiifolia",
    category: "indoor",
    price: 399,
    image: "/images/ZZ%20Plant.jpg",
    description: "Shiny leaves and almost indestructible. Can survive with minimal care.",
    careLevel: "easy",
    lightNeeds: ["indoor", "partial"],
    waterFrequency: "rarely",
    benefits: ["low-maintenance", "decor"],
    tips: [
      "Water once a month is enough",
      "Yellow leaves mean too much water",
      "Grows slowly but steadily"
    ]
  },
  {
    id: 5,
    name: "Aloe Vera",
    scientificName: "Aloe barbadensis miller",
    category: "outdoor",
    price: 249,
    image: "/images/Aloe%20Vera.jpg",
    description: "Useful plant with medicinal properties. Needs sunlight and doesn't like too much water.",
    careLevel: "easy",
    lightNeeds: ["partial", "full"],
    waterFrequency: "rarely",
    benefits: ["low-maintenance", "decor"],
    tips: [
      "Needs bright light",
      "Water sparingly",
      "Can use the gel for minor burns"
    ]
  },
  {
    id: 6,
    name: "Jade Plant",
    scientificName: "Crassula ovata",
    category: "indoor",
    price: 349,
    image: "/images/Jade%20Plant.jpg",
    description: "Succulent with thick leaves. Easy to care for and said to bring good luck.",
    careLevel: "easy",
    lightNeeds: ["indoor", "partial", "full"],
    waterFrequency: "rarely",
    benefits: ["low-maintenance", "decor"],
    tips: [
      "Likes bright light",
      "Wait for soil to dry completely before watering",
      "Can live for years"
    ]
  },
  {
    id: 7,
    name: "Spider Plant",
    scientificName: "Chlorophytum comosum",
    category: "indoor",
    price: 179,
    image: "/images/Spider%20Plant.jpg",
    description: "Produces baby plants that you can propagate. Good air purifier.",
    careLevel: "easy",
    lightNeeds: ["indoor", "partial"],
    waterFrequency: "sometimes",
    benefits: ["air-purification", "low-maintenance", "decor"],
    tips: [
      "Water regularly but don't overdo it",
      "Brown tips are usually from chemicals in tap water",
      "Easy to propagate"
    ]
  },
  {
    id: 8,
    name: "Peace Lily",
    scientificName: "Spathiphyllum",
    category: "indoor",
    price: 449,
    image: "/images/Peace%20Lily.jpg",
    description: "Beautiful white flowers. Tells you when it needs water by drooping a bit.",
    careLevel: "moderate",
    lightNeeds: ["indoor"],
    waterFrequency: "often",
    benefits: ["air-purification", "decor"],
    tips: [
      "Keep soil moist",
      "Likes humidity",
      "Will droop when thirsty - then bounces back after watering"
    ]
  },
  {
    id: 9,
    name: "Rubber Plant",
    scientificName: "Ficus elastica",
    category: "indoor",
    price: 499,
    image: "/images/Rubber%20Plant.jpg",
    description: "Bold, large leaves. Makes a statement in any room. Needs some attention.",
    careLevel: "moderate",
    lightNeeds: ["indoor", "partial"],
    waterFrequency: "sometimes",
    benefits: ["air-purification", "decor"],
    tips: [
      "Wipe leaves to keep them shiny",
      "Likes bright indirect light",
      "Don't move it around too much"
    ]
  },
  {
    id: 10,
    name: "Rose Plant",
    scientificName: "Rosa",
    category: "outdoor",
    price: 249,
    image: "/images/Rose%20Plant.jpg",
    description: "Beautiful flowering plant. Needs regular care and sunlight to bloom.",
    careLevel: "moderate",
    lightNeeds: ["partial", "full"],
    waterFrequency: "often",
    benefits: ["decor"],
    tips: [
      "Water regularly to keep soil moist",
      "Prune dead flowers to encourage blooming",
      "Needs at least 6 hours of sunlight"
    ]
  },
  {
    id: 11,
    name: "Cactus Mix",
    scientificName: "Various species",
    category: "outdoor",
    price: 199,
    image: "/images/Cactus%20Mix.jpg",
    description: "Assorted small cacti. Perfect for sunny spots. Almost maintenance-free.",
    careLevel: "easy",
    lightNeeds: ["full"],
    waterFrequency: "rarely",
    benefits: ["low-maintenance", "decor"],
    tips: [
      "Needs direct sunlight",
      "Water once every 3-4 weeks",
      "Use well-draining soil"
    ]
  },
  {
    id: 12,
    name: "Monstera",
    scientificName: "Monstera deliciosa",
    category: "indoor",
    price: 699,
    image: "/images/Monstera.jpg",
    description: "Instagram-famous plant with split leaves. Needs space to grow and some care.",
    careLevel: "moderate",
    lightNeeds: ["indoor", "partial"],
    waterFrequency: "sometimes",
    benefits: ["decor"],
    tips: [
      "Water when top 2 inches of soil is dry",
      "Likes humidity",
      "Can grow quite large"
    ]
  }
];

/**
 * PLANT CARE ADVISOR LOGIC
 * 
 * This function takes user answers and returns suitable plant recommendations.
 * Logic is straightforward and explainable:
 * 
 * 1. Filter by light requirements (where plant will be kept)
 * 2. Filter by watering frequency (how often user can water)
 * 3. Filter by user benefit preference (why they want the plant)
 * 4. Return top 2-3 matches with highest compatibility
 */
export function getPlantRecommendations(answers) {
  const { location, watering, purpose } = answers;
  
  // Start with all plants
  let matches = plantsData.map(plant => ({
    ...plant,
    score: 0,
    reasons: []
  }));

  // Score each plant based on light needs
  matches = matches.map(plant => {
    if (plant.lightNeeds.includes(location)) {
      return {
        ...plant,
        score: plant.score + 3, // Light compatibility is most important
        reasons: [...plant.reasons, `Works well ${location === 'indoor' ? 'indoors' : 'in that light condition'}`]
      };
    }
    return plant;
  });

  // Score based on watering frequency
  matches = matches.map(plant => {
    if (plant.waterFrequency === watering) {
      return {
        ...plant,
        score: plant.score + 2, // Watering match is important
        reasons: [...plant.reasons, `Matches your watering schedule`]
      };
    }
    return plant;
  });

  // Score based on user purpose/benefit
  matches = matches.map(plant => {
    if (plant.benefits.includes(purpose)) {
      return {
        ...plant,
        score: plant.score + 1, // Purpose match is nice to have
        reasons: [...plant.reasons, `Good for ${purpose.replace('-', ' ')}`]
      };
    }
    return plant;
  });

  // Sort by score and return top 3 matches with score > 0
  const recommendations = matches
    .filter(plant => plant.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  return recommendations;
}

// Helper to get plants by category
export function getPlantsByCategory(category) {
  if (category === 'all') return plantsData;
  if (category === 'easy-care') {
    return plantsData.filter(plant => plant.careLevel === 'easy');
  }
  return plantsData.filter(plant => plant.category === category);
}
