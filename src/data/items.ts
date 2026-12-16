export interface Item {
  id: number;
  name: string;
  category: string;
  imagePath: string;
  manufacturer: string;
  model: string;
  price: number;
  crew: number;
  description: string;
}

const items: Item[] = [
  {
    id: 3,
    name: "X-wing",
    category: "Rebel",
    imagePath: "commons/thumb/0/0b/X-Wing_render.webp/960px-X-Wing_render.webp",
    manufacturer: "Incom Corporation",
    model: "T-65B space superiority fighter",
    price: 149999,
    crew: 1,
    description:
      "The legendary S-foil starfighter of the Rebellion. Four laser cannons, proton torpedoes and room for an astromech co-pilot.",
  },
  {
    id: 7,
    name: "Y-wing",
    category: "Rebel",
    imagePath: "commons/thumb/0/02/Y-Wing.webp/960px-Y-Wing.webp",
    manufacturer: "Koensayr Manufacturing",
    model: "BTL-A4 assault starfighter",
    price: 135000,
    crew: 2,
    description:
      "A rugged long-range bomber with exposed engine nacelles and an ion cannon turret. Slow, tough and always reliable.",
  },
  {
    id: 12,
    name: "A-wing",
    category: "Rebel",
    imagePath: "commons/thumb/a/a2/A-Wing.webp/960px-A-Wing.webp",
    manufacturer: "Kuat Systems Engineering",
    model: "RZ-1 interceptor",
    price: 175000,
    crew: 1,
    description:
      "One of the fastest starfighters in the galaxy. Wedge-shaped hull, oversized engines and swiveling laser cannons.",
  },
  {
    id: 18,
    name: "B-wing",
    category: "Rebel",
    imagePath: "commons/thumb/6/67/B-Wing.webp/960px-B-Wing.webp",
    manufacturer: "Slayn & Korpil",
    model: "A/SF-01 assault starfighter",
    price: 220000,
    crew: 1,
    description:
      "Heavy assault fighter built around a gyrostabilized cockpit. Carries enough firepower to threaten capital ships.",
  },
  {
    id: 25,
    name: "Tantive IV",
    category: "Rebel",
    imagePath: "commons/thumb/c/c7/Tantive_IV.webp/960px-Tantive_IV.webp",
    manufacturer: "Corellian Engineering Corporation",
    model: "CR90 corvette",
    price: 3500000,
    crew: 46,
    description:
      "Diplomatic blockade runner with eleven ion turbine engines. Perfect for consular missions and discreet data deliveries.",
  },
  {
    id: 31,
    name: "TIE Fighter",
    category: "Imperial",
    imagePath: "commons/thumb/1/13/TIE_Fighter.webp/960px-TIE_Fighter.webp",
    manufacturer: "Sienar Fleet Systems",
    model: "TIE/ln space superiority starfighter",
    price: 60000,
    crew: 1,
    description:
      "The iconic twin ion engine fighter of the Imperial Navy. Fast, agile and cheap to deploy in overwhelming numbers.",
  },
  {
    id: 42,
    name: "TIE Interceptor",
    category: "Imperial",
    imagePath: "commons/thumb/2/2a/TIE_Interceptor.webp/960px-TIE_Interceptor.webp",
    manufacturer: "Sienar Fleet Systems",
    model: "TIE/in interceptor",
    price: 75000,
    crew: 1,
    description:
      "Dagger-shaped solar panels and four wingtip laser cannons make this the deadliest TIE variant ever produced.",
  },
  {
    id: 49,
    name: "TIE Bomber",
    category: "Imperial",
    imagePath: "commons/thumb/2/22/TIE_bomber.webp/960px-TIE_bomber.webp",
    manufacturer: "Sienar Fleet Systems",
    model: "TIE/sa bomber",
    price: 110000,
    crew: 1,
    description:
      "Double-hulled surface bombardment craft with a dedicated ordnance pod for proton bombs and concussion missiles.",
  },
  {
    id: 56,
    name: "Imperial Star Destroyer",
    category: "Imperial",
    imagePath: "en/d/d9/ImperialstarDestroyer480ppx.png",
    manufacturer: "Kuat Drive Yards",
    model: "Imperial I-class Star Destroyer",
    price: 150000000,
    crew: 37085,
    description:
      "A 1,600-meter dagger-shaped capital ship bristling with turbolasers. Hangar for 72 TIE fighters included.",
  },
  {
    id: 64,
    name: "Millennium Falcon",
    category: "Independent",
    imagePath: "commons/thumb/5/5a/Millennium_Falcon.webp/960px-Millennium_Falcon.webp",
    manufacturer: "Corellian Engineering Corporation",
    model: "Modified YT-1300 light freighter",
    price: 100000,
    crew: 4,
    description:
      "Made the Kessel Run in less than twelve parsecs. Pre-owned, heavily modified and sold with hidden smuggling compartments.",
  },
  {
    id: 71,
    name: "Geonosian Starfighter",
    category: "Separatist",
    imagePath: "en/d/d0/Geonosian_starfighters.jpg",
    manufacturer: "Huya Starship Engineering",
    model: "Nantex-class territorial defense starfighter",
    price: 85000,
    crew: 1,
    description:
      "Sonic-blaster armed interceptor of the Geonosian hives. Fast, fragile and flown in swarms across the Outer Rim.",
  },
  {
    id: 88,
    name: "Venator Star Destroyer",
    category: "Republic",
    imagePath: "en/3/3d/VenatorClassStarDestroyer.png",
    manufacturer: "Kuat Drive Yards",
    model: "Venator-class Star Destroyer",
    price: 59000000,
    crew: 7400,
    description:
      "Warship of the Grand Army of the Republic. A flight deck for 192 starfighters, 8 heavy turbolaser turrets and a prominent command tower.",
  },
];

export default items;
