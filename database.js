const products = [
  {
    id: 1,
    name: "Designer Wall Clock",
    kitName: "Clock full kit", // This will show in cart when "Buy Kit" is clicked
    category: "Home Decor",
    subCategory: "DIY Kits",
    description: "A premium DIY clock set. Everything you need in one box.",
    mrp: 2500,
    sellPrice: 1800,
    image: "https://picsum.photos/seed/clock/400/400",
    isKit: true,
    kitComponents: [2, 3, 4, 5, 6]
  },
  { 
    id: 2, 
    name: "Clock Machine", 
    kitName: "Machine Starter Kit", // Custom name for this specific kit
    category: "Parts", 
    subCategory: "Hardware", 
    description: "Silent quartz movement", 
    mrp: 300, 
    sellPrice: 250, 
    image: "https://picsum.photos/seed/machine/400/400", 
    isKit: true, 
    kitComponents: [3, 5, 8] 
  },
  { id: 3, name: "Clock Base", category: "Parts", subCategory: "Wood", description: "12-inch MDF circular base", mrp: 500, sellPrice: 400, image: "https://picsum.photos/seed/base/400/400", isKit: false },
  { id: 4, name: "Roman Letters", category: "Decor", subCategory: "Acrylic", description: "Gold acrylic roman numerals", mrp: 200, sellPrice: 150, image: "https://picsum.photos/seed/letters/400/400", isKit: false },
  { id: 5, name: "Clock Strikes", category: "Parts", subCategory: "Hardware", description: "Metal hour and minute hands", mrp: 100, sellPrice: 80, image: "https://picsum.photos/seed/hands/400/400", isKit: false },
  { id: 6, name: "Clock Hanger", category: "Parts", subCategory: "Hardware", description: "Heavy duty wall mount", mrp: 50, sellPrice: 30, image: "https://picsum.photos/seed/hanger/400/400", isKit: false },
  { id: 7, name: "Epoxy Resin", category: "Materials", subCategory: "Chemicals", description: "High gloss clear resin 2:1", mrp: 1200, sellPrice: 950, image: "https://picsum.photos/seed/resin/400/400", isKit: false },
  { id: 8, name: "Silicone Mould", category: "Materials", subCategory: "Moulds", description: "Flexible 12-inch clock mould", mrp: 800, sellPrice: 650, image: "https://picsum.photos/seed/mould/400/400", isKit: false }
];