const receiptSamples = [
  {
    id: "organic",
    store: "Green Earth Organics",
    date: "June 08, 2026",
    total: "$24.50",
    rawText: `GREEN EARTH ORGANICS
100% ORGANIC & LOCAL
----------------------------
ORG APPLES (BULK)     $4.50
SPINACH (BIODEG)      $3.20
BULK OATS (REUSE PIN) $6.80
LOCAL HONEY (GLASS)   $10.00
----------------------------
SUBTOTAL              $24.50
TAX                   $0.00
TOTAL                 $24.50
----------------------------
SAVING THE PLANET ONE BITE
AT A TIME! THANK YOU!`,
    analysis: {
      sustainabilityRating: "Excellent",
      sustainabilityScore: 95,
      totalPlasticGrams: 0,
      carbonFootprintKg: 1.2,
      carbonSavedKg: 5.4,
      items: [
        { name: "Organic Apples (Bulk)", eco: "No packaging used", impact: "Low Carbon" },
        { name: "Fresh Spinach", eco: "Biodegradable wrapping", impact: "Low Carbon" },
        { name: "Bulk Oats", eco: "Used own container (reusable)", impact: "Zero Packaging" },
        { name: "Local Honey (Glass)", eco: "Recyclable glass jar", impact: "Low Transport" }
      ],
      pointsEarned: 150
    }
  },
  {
    id: "supermarket",
    store: "Mega Mart Foods",
    date: "June 08, 2026",
    total: "$38.90",
    rawText: `MEGA MART SUPERSTORE
STORE #4829 - SUNNYVALE
----------------------------
6PK WATER (PET BOTTLES) $4.99
IMPRTD GRAPES (CLAMSHL) $5.50
ANGUS BEEF PATTY 1LB    $14.99
PLASTIC SHOPPING BAG x3 $0.30
CLEANING SPRAY (PLSTC)  $13.12
----------------------------
SUBTOTAL              $38.90
TAX (8.25%)           $3.21
TOTAL                 $42.11
----------------------------
ITEMS: 7
THANK YOU FOR SHOPPING!`,
    analysis: {
      sustainabilityRating: "Needs Improvement",
      sustainabilityScore: 35,
      totalPlasticGrams: 280,
      carbonFootprintKg: 18.5,
      carbonSavedKg: 0,
      items: [
        { name: "6-Pack Water Bottles", plastic: "150g PET plastic", impact: "High Single-use Waste" },
        { name: "Imported Grapes", plastic: "40g Clam shell plastic", impact: "High Transport Carbon" },
        { name: "Angus Beef Patty 1lb", plastic: "15g wrap", impact: "Very High Carbon Footprint (Methane)" },
        { name: "Plastic Shopping Bags (x3)", plastic: "30g LDPE", impact: "Single-use Plastic Penalty" },
        { name: "Cleaning Spray", plastic: "45g HDPE bottle", impact: "Chemical/Plastic Waste" }
      ],
      pointsEarned: 10
    }
  },
  {
    id: "fastfood",
    store: "Burger Express",
    date: "June 08, 2026",
    total: "$12.45",
    rawText: `BURGER EXPRESS #102
ORDER: #0045 - DINE IN
----------------------------
DBL CHEESEBURGER MEAL   $9.99
  - FRENCH FRIES (REG)
  - COLA (LARG PLSTC CUP)
PLASTIC STRAW & LID     $0.00
EXTRA KETCHUP PACKET x4 $0.00
CARRIER BAG (PLASTIC)   $2.46
----------------------------
TOTAL PAID            $12.45
----------------------------
HAVE A NICE DAY!`,
    analysis: {
      sustainabilityRating: "Poor",
      sustainabilityScore: 20,
      totalPlasticGrams: 65,
      carbonFootprintKg: 12.8,
      carbonSavedKg: 0,
      items: [
        { name: "Double Cheeseburger Meal", plastic: "5g wrap", impact: "High Carbon (Beef & Dairy)" },
        { name: "Cola in Plastic Cup", plastic: "30g polystyrene", impact: "Single-use Plastic" },
        { name: "Plastic Straw & Lid", plastic: "10g polypropylene", impact: "Avoidable Single-use Plastic" },
        { name: "Ketchup Packets (x4)", plastic: "10g mixed foil", impact: "Non-recyclable Waste" },
        { name: "Plastic Carrier Bag", plastic: "10g plastic", impact: "Single-use Plastic Penalty" }
      ],
      pointsEarned: 5
    }
  }
];

if (typeof module !== "undefined") {
  module.exports = receiptSamples;
}
