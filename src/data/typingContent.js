/**
 * KeyCraft Arena - Decoupled Typing Content Data Source
 * Covers all three difficulty tiers: Kids, Youth/Intermediate, and Adults/Hard
 * Includes rich Level curriculum and Collectible Stickers for Kids Mode.
 */

// ==========================================
// 1. KIDS MODE: Levels, Words & Clues
// ==========================================

export const kidsLevels = [
  {
    id: 1,
    title: "Level 1: Sunny Meadow",
    subtitle: "3-Letter Starter Words",
    description: "Build confidence with basic consonant-vowel-consonant starter words.",
    minWords: 3,
    badgeColor: "bg-amber-100 text-amber-800 border-amber-300",
  },
  {
    id: 2,
    title: "Level 2: Storybook Woods",
    subtitle: "4-Letter Rhymes & Friends",
    description: "Discover nature, animals, and friendly characters with 4-letter blends.",
    minWords: 4,
    badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-300",
  },
  {
    id: 3,
    title: "Level 3: Toy & Nature Kingdom",
    subtitle: "5-Letter Adventures",
    description: "Explore favorite toys, ocean creatures, and weather wonders.",
    minWords: 5,
    badgeColor: "bg-sky-100 text-sky-800 border-sky-300",
  },
  {
    id: 4,
    title: "Level 4: Master Explorer",
    subtitle: "6-Letter Champions",
    description: "Conquer longer words and become the grand champion of Storybook Island!",
    minWords: 6,
    badgeColor: "bg-purple-100 text-purple-800 border-purple-300",
  },
  {
    id: 5,
    title: "Level 5: Magic Wonders",
    subtitle: "7-Letter Marvels",
    description: "Explore enchanting rainbows, friendly dolphins, and mythical dragons.",
    minWords: 7,
    badgeColor: "bg-pink-100 text-pink-800 border-pink-300",
  },
  {
    id: 6,
    title: "Level 6: Galaxy Champions",
    subtitle: "8-Letter Superstars",
    description: "Master long words and become the grandest legend of Storybook Island!",
    minWords: 8,
    badgeColor: "bg-indigo-100 text-indigo-800 border-indigo-300",
  },
];

export const kidsContent = [
  // --- LEVEL 1: 3-LETTER CVC STARTER WORDS ---
  {
    id: "k-1",
    level: 1,
    word: "CAT",
    displaySentence: "The _ A T was napping on the soft rug.",
    targetLetter: "C",
    missingIndices: [0],
    fullSentence: "The CAT was napping on the soft rug.",
    clue: "A furry pet that purrs and loves to chase mice.",
    category: "Animals",
    iconName: "Cat",
    stickerReward: "sticker-cat",
  },
  {
    id: "k-2",
    level: 1,
    word: "SUN",
    displaySentence: "The bright _ U N shines warm in the blue sky.",
    targetLetter: "S",
    missingIndices: [0],
    fullSentence: "The bright SUN shines warm in the blue sky.",
    clue: "The big yellow star that lights up our daytime.",
    category: "Nature",
    iconName: "Sun",
    stickerReward: "sticker-sun",
  },
  {
    id: "k-3",
    level: 1,
    word: "DOG",
    displaySentence: "My playful D _ G wagged its happy tail.",
    targetLetter: "O",
    missingIndices: [1],
    fullSentence: "My playful DOG wagged its happy tail.",
    clue: "A loyal best friend who loves to play fetch.",
    category: "Animals",
    iconName: "Dog",
    stickerReward: "sticker-dog",
  },
  {
    id: "k-4",
    level: 1,
    word: "OWL",
    displaySentence: "The wise O _ L watches the night from the oak tree.",
    targetLetter: "W",
    missingIndices: [1],
    fullSentence: "The wise OWL watches the night from the oak tree.",
    clue: "A nocturnal bird that hoots and can turn its head all around.",
    category: "Animals",
    iconName: "Bird",
    stickerReward: "sticker-owl",
  },
  {
    id: "k-5",
    level: 1,
    word: "CAR",
    displaySentence: "The shiny red C _ R drove smoothly down the path.",
    targetLetter: "A",
    missingIndices: [1],
    fullSentence: "The shiny red CAR drove smoothly down the path.",
    clue: "A vehicle with four wheels that drives on roads.",
    category: "Toys",
    iconName: "Car",
    stickerReward: "sticker-car",
  },
  {
    id: "k-6",
    level: 1,
    word: "BUG",
    displaySentence: "A little spotted B _ G crawled over the green leaf.",
    targetLetter: "U",
    missingIndices: [1],
    fullSentence: "A little spotted BUG crawled over the green leaf.",
    clue: "A tiny insect like a ladybug exploring the garden.",
    category: "Nature",
    iconName: "Bug",
    stickerReward: "sticker-bug",
  },

  // --- LEVEL 2: 4-LETTER RHYMES & FRIENDS ---
  {
    id: "k-7",
    level: 2,
    word: "TREE",
    displaySentence: "A tall green T R _ E grows tasty red apples.",
    targetLetter: "E",
    missingIndices: [2],
    fullSentence: "A tall green TREE grows tasty red apples.",
    clue: "It has roots, a wooden trunk, and rustling green leaves.",
    category: "Nature",
    iconName: "Trees",
    stickerReward: "sticker-tree",
  },
  {
    id: "k-8",
    level: 2,
    word: "STAR",
    displaySentence: "Twinkle, twinkle, little S T _ R up in the sky.",
    targetLetter: "A",
    missingIndices: [2],
    fullSentence: "Twinkle, twinkle, little STAR up in the sky.",
    clue: "A glowing cosmic beacon shining in the nighttime cosmos.",
    category: "Nature",
    iconName: "Star",
    stickerReward: "sticker-star",
  },
  {
    id: "k-9",
    level: 2,
    word: "BOOK",
    displaySentence: "Open the exciting B _ O K to read a magical tale.",
    targetLetter: "O",
    missingIndices: [1],
    fullSentence: "Open the exciting BOOK to read a magical tale.",
    clue: "You flip through its pages to read bedtime adventures.",
    category: "Toys",
    iconName: "BookOpen",
    stickerReward: "sticker-book",
  },
  {
    id: "k-10",
    level: 2,
    word: "MOON",
    displaySentence: "The silvery M O _ N glows gently in the quiet night.",
    targetLetter: "O",
    missingIndices: [2],
    fullSentence: "The silvery MOON glows gently in the quiet night.",
    clue: "It orbits our Earth and shines in various crescent shapes.",
    category: "Nature",
    iconName: "Moon",
    stickerReward: "sticker-moon",
  },
  {
    id: "k-11",
    level: 2,
    word: "FISH",
    displaySentence: "A shiny golden F _ S H swims fast in the clear pond.",
    targetLetter: "I",
    missingIndices: [1],
    fullSentence: "A shiny golden FISH swims fast in the clear pond.",
    clue: "It breathes underwater with gills and has silvery scales.",
    category: "Animals",
    iconName: "Fish",
    stickerReward: "sticker-fish",
  },
  {
    id: "k-12",
    level: 2,
    word: "BIRD",
    displaySentence: "The blue B _ R D sang a sweet morning song from the branch.",
    targetLetter: "I",
    missingIndices: [1],
    fullSentence: "The blue BIRD sang a sweet morning song from the branch.",
    clue: "It has colorful feathers, wings, and can fly high in the breeze.",
    category: "Animals",
    iconName: "Feather",
    stickerReward: "sticker-bird",
  },
  {
    id: "k-13",
    level: 2,
    word: "BOAT",
    displaySentence: "The wooden B O _ T sailed smoothly across the gentle waves.",
    targetLetter: "A",
    missingIndices: [2],
    fullSentence: "The wooden BOAT sailed smoothly across the gentle waves.",
    clue: "A floating vessel with sails that glides on lakes and oceans.",
    category: "Toys",
    iconName: "Ship",
    stickerReward: "sticker-boat",
  },
  {
    id: "k-14",
    level: 2,
    word: "LION",
    displaySentence: "The brave L _ O N let out a mighty roar across the plains.",
    targetLetter: "I",
    missingIndices: [1],
    fullSentence: "The brave LION let out a mighty roar across the plains.",
    clue: "The king of the savanna with a big fluffy golden mane.",
    category: "Animals",
    iconName: "Crown",
    stickerReward: "sticker-lion",
  },
  {
    id: "k-15",
    level: 2,
    word: "FROG",
    displaySentence: "The green F R _ G leaped from one water lily to another.",
    targetLetter: "O",
    missingIndices: [2],
    fullSentence: "The green FROG leaped from one water lily to another.",
    clue: "An amphibian that croaks and hops high into the air.",
    category: "Animals",
    iconName: "Bug",
    stickerReward: "sticker-frog",
  },
  {
    id: "k-16",
    level: 2,
    word: "RAIN",
    displaySentence: "Cool drops of R A _ N fell onto the colorful umbrellas.",
    targetLetter: "I",
    missingIndices: [2],
    fullSentence: "Cool drops of RAIN fell onto the colorful umbrellas.",
    clue: "Fresh water falling from storm clouds to water the flowers.",
    category: "Nature",
    iconName: "CloudRain",
    stickerReward: "sticker-rain",
  },

  // --- LEVEL 3: 5-LETTER TOYS & NATURE ADVENTURES ---
  {
    id: "k-17",
    level: 3,
    word: "TRAIN",
    displaySentence: "The colorful toy T R A _ N clicked along the wooden track.",
    targetLetter: "I",
    missingIndices: [3],
    fullSentence: "The colorful toy TRAIN clicked along the wooden track.",
    clue: "An engine with cars that chugs along tracks shouting choo-choo!",
    category: "Toys",
    iconName: "Train",
    stickerReward: "sticker-train",
  },
  {
    id: "k-18",
    level: 3,
    word: "MUSIC",
    displaySentence: "Upbeat M U S _ C filled the room with clapping and laughter.",
    targetLetter: "I",
    missingIndices: [3],
    fullSentence: "Upbeat MUSIC filled the room with clapping and laughter.",
    clue: "Sounds and rhythms arranged into catchy melodies and tunes.",
    category: "Toys",
    iconName: "Music",
    stickerReward: "sticker-music",
  },
  {
    id: "k-19",
    level: 3,
    word: "BEAR",
    displaySentence: "A soft fluffy B E _ R cuddled up warmly at bedtime.",
    targetLetter: "A",
    missingIndices: [2],
    fullSentence: "A soft fluffy BEAR cuddled up warmly at bedtime.",
    clue: "A big cozy furry animal or stuffed teddy companion.",
    category: "Animals",
    iconName: "Heart",
    stickerReward: "sticker-bear",
  },
  {
    id: "k-20",
    level: 3,
    word: "PLANT",
    displaySentence: "We watered the little green P L A _ T on the sunny windowsill.",
    targetLetter: "N",
    missingIndices: [3],
    fullSentence: "We watered the little green PLANT on the sunny windowsill.",
    clue: "A living seedling that sprouts leaves and blossoms in sunlight.",
    category: "Nature",
    iconName: "Leaf",
    stickerReward: "sticker-leaf",
  },
  {
    id: "k-21",
    level: 3,
    word: "CLOUD",
    displaySentence: "A fluffy white C L _ U D floated like cotton in the sky.",
    targetLetter: "O",
    missingIndices: [2],
    fullSentence: "A fluffy white CLOUD floated like cotton in the sky.",
    clue: "A fluffy white gathering of water droplets drifting above.",
    category: "Nature",
    iconName: "CloudSun",
    stickerReward: "sticker-cloud",
  },

  // --- LEVEL 4: 6-LETTER MASTER EXPLORER ---
  {
    id: "k-22",
    level: 4,
    word: "CASTLE",
    displaySentence: "The majestic stone C A S T _ E had tall towers and flags.",
    targetLetter: "L",
    missingIndices: [4],
    fullSentence: "The majestic stone CASTLE had tall towers and flags.",
    clue: "A grand fortress with stone walls and high lookout towers.",
    category: "Toys",
    iconName: "Crown",
    stickerReward: "sticker-castle",
  },
  {
    id: "k-23",
    level: 4,
    word: "FLOWER",
    displaySentence: "A sweet yellow F L O W _ R opened its petals to the sun.",
    targetLetter: "E",
    missingIndices: [4],
    fullSentence: "A sweet yellow FLOWER opened its petals to the sun.",
    clue: "A blossom with colorful petals and fragrant nectar.",
    category: "Nature",
    iconName: "Flower2",
    stickerReward: "sticker-flower",
  },
  {
    id: "k-24",
    level: 4,
    word: "MONKEY",
    displaySentence: "The mischievous M O N K _ Y swung effortlessly through the vines.",
    targetLetter: "E",
    missingIndices: [4],
    fullSentence: "The mischievous MONKEY swung effortlessly through the vines.",
    clue: "A clever animal with a tail that loves climbing jungle trees.",
    category: "Animals",
    iconName: "Cat",
    stickerReward: "sticker-monkey",
  },

  // --- LEVEL 5: 7-LETTER MAGIC WONDERS ---
  {
    id: "k-25",
    level: 5,
    word: "RAINBOW",
    displaySentence: "A vibrant R A I N B _ W arched across the glistening sky.",
    targetLetter: "O",
    missingIndices: [5],
    fullSentence: "A vibrant RAINBOW arched across the glistening sky.",
    clue: "Seven bright colors painted in the sky after sun meets rain.",
    category: "Nature",
    iconName: "CloudSun",
    stickerReward: "sticker-rainbow",
  },
  {
    id: "k-26",
    level: 5,
    word: "DOLPHIN",
    displaySentence: "The friendly D O L P H _ N leaped gracefully out of the ocean.",
    targetLetter: "I",
    missingIndices: [5],
    fullSentence: "The friendly DOLPHIN leaped gracefully out of the ocean.",
    clue: "A clever, playful marine creature that leaps over ocean waves.",
    category: "Animals",
    iconName: "Fish",
    stickerReward: "sticker-dolphin",
  },
  {
    id: "k-27",
    level: 5,
    word: "DRAGON",
    displaySentence: "The legendary D R A G _ N soared high above the castle towers.",
    targetLetter: "O",
    missingIndices: [4],
    fullSentence: "The legendary DRAGON soared high above the castle towers.",
    clue: "A mythical winged creature that breathes sparkles and magic.",
    category: "Toys",
    iconName: "Flame",
    stickerReward: "sticker-dragon",
  },

  // --- LEVEL 6: 8-LETTER GALAXY CHAMPIONS ---
  {
    id: "k-28",
    level: 6,
    word: "BUTTERFLY",
    displaySentence: "A colorful B U T T E R F L _ fluttered softly over sweet roses.",
    targetLetter: "Y",
    missingIndices: [8],
    fullSentence: "A colorful BUTTERFLY fluttered softly over sweet roses.",
    clue: "A gentle winged insect with breathtaking patterns on its wings.",
    category: "Nature",
    iconName: "Bug",
    stickerReward: "sticker-butterfly",
  },
  {
    id: "k-29",
    level: 6,
    word: "ELEPHANT",
    displaySentence: "The gentle giant E L E P H A N _ sprayed water with its trunk.",
    targetLetter: "T",
    missingIndices: [7],
    fullSentence: "The gentle giant ELEPHANT sprayed water with its trunk.",
    clue: "The largest land mammal with big floppy ears and a majestic trunk.",
    category: "Animals",
    iconName: "Heart",
    stickerReward: "sticker-elephant",
  },
  {
    id: "k-30",
    level: 6,
    word: "DINOSAUR",
    displaySentence: "The ancient D I N O S A _ R left huge footprints across the valley.",
    targetLetter: "U",
    missingIndices: [6],
    fullSentence: "The ancient DINOSAUR left huge footprints across the valley.",
    clue: "A prehistoric reptile that roamed the Earth millions of years ago.",
    category: "Toys",
    iconName: "Crown",
    stickerReward: "sticker-dinosaur",
  }
];

// ==========================================
// 2. COLLECTIBLE STICKERS CATALOG (ANIMALS, TOYS, NATURE)
// ==========================================

export const kidsStickersCatalog = [
  // --- ANIMALS STICKERS ---
  {
    id: "sticker-cat",
    name: "Clever Kitten",
    category: "Animals",
    iconName: "Cat",
    color: "text-amber-500",
    bgColor: "bg-amber-100",
    borderColor: "border-amber-300",
    description: "Curious and agile, loves warm sunbeams.",
    quote: "Purr-fect Keystroke!",
    wordHint: "Earned from CAT",
  },
  {
    id: "sticker-dog",
    name: "Loyal Golden Pup",
    category: "Animals",
    iconName: "Dog",
    color: "text-orange-500",
    bgColor: "bg-orange-100",
    borderColor: "border-orange-300",
    description: "Always ready for an energetic game of fetch.",
    quote: "Paws-itively Fast!",
    wordHint: "Earned from DOG",
  },
  {
    id: "sticker-owl",
    name: "Wise Barn Owl",
    category: "Animals",
    iconName: "Bird",
    color: "text-indigo-500",
    bgColor: "bg-indigo-100",
    borderColor: "border-indigo-300",
    description: "Watches the starlit forest with keen eyesight.",
    quote: "Hoo-ray for Learning!",
    wordHint: "Earned from OWL",
  },
  {
    id: "sticker-fish",
    name: "Golden Koi Fish",
    category: "Animals",
    iconName: "Fish",
    color: "text-sky-500",
    bgColor: "bg-sky-100",
    borderColor: "border-sky-300",
    description: "Swims smoothly through calm river currents.",
    quote: "Gliding Through Keys!",
    wordHint: "Earned from FISH",
  },
  {
    id: "sticker-bird",
    name: "Sky Songbird",
    category: "Animals",
    iconName: "Feather",
    color: "text-blue-500",
    bgColor: "bg-blue-100",
    borderColor: "border-blue-300",
    description: "Greets the morning with cheerful melodies.",
    quote: "Soaring High!",
    wordHint: "Earned from BIRD",
  },
  {
    id: "sticker-lion",
    name: "Courageous Lion",
    category: "Animals",
    iconName: "Crown",
    color: "text-amber-600",
    bgColor: "bg-amber-100",
    borderColor: "border-amber-400",
    description: "King of the grasslands with a warm golden heart.",
    quote: "Mighty Typer!",
    wordHint: "Earned from LION",
  },
  {
    id: "sticker-frog",
    name: "Lilypad Frog",
    category: "Animals",
    iconName: "Bug",
    color: "text-emerald-500",
    bgColor: "bg-emerald-100",
    borderColor: "border-emerald-300",
    description: "Leaps gracefully from lilypad to lilypad.",
    quote: "Hop to It!",
    wordHint: "Earned from FROG",
  },
  {
    id: "sticker-bear",
    name: "Cozy Brown Bear",
    category: "Animals",
    iconName: "Heart",
    color: "text-rose-500",
    bgColor: "bg-rose-100",
    borderColor: "border-rose-300",
    description: "Loves wild honeycomb and big warm hugs.",
    quote: "Bear Hug Champion!",
    wordHint: "Earned from BEAR",
  },
  {
    id: "sticker-monkey",
    name: "Playful Monkey",
    category: "Animals",
    iconName: "Cat",
    color: "text-yellow-600",
    bgColor: "bg-yellow-100",
    borderColor: "border-yellow-300",
    description: "Swings high through the treetop canopy.",
    quote: "Jungle Master!",
    wordHint: "Earned from MONKEY",
  },

  // --- TOYS STICKERS ---
  {
    id: "sticker-train",
    name: "Steam Express Train",
    category: "Toys",
    iconName: "Train",
    color: "text-red-500",
    bgColor: "bg-red-100",
    borderColor: "border-red-300",
    description: "Chugs steadily forward with unstoppable momentum.",
    quote: "Full Steam Ahead!",
    wordHint: "Earned from TRAIN",
  },
  {
    id: "sticker-car",
    name: "Speedy Roadster Car",
    category: "Toys",
    iconName: "Car",
    color: "text-rose-600",
    bgColor: "bg-rose-100",
    borderColor: "border-rose-300",
    description: "Zooming across living room tracks.",
    quote: "Zoom, Zoom!",
    wordHint: "Earned from CAR",
  },
  {
    id: "sticker-boat",
    name: "Toy Sailboat",
    category: "Toys",
    iconName: "Ship",
    color: "text-cyan-600",
    bgColor: "bg-cyan-100",
    borderColor: "border-cyan-300",
    description: "Catches playful breezes on garden ponds.",
    quote: "Smooth Sailing!",
    wordHint: "Earned from BOAT",
  },
  {
    id: "sticker-book",
    name: "Magical Storybook",
    category: "Toys",
    iconName: "BookOpen",
    color: "text-violet-600",
    bgColor: "bg-violet-100",
    borderColor: "border-violet-300",
    description: "Full of enchanted adventures and wondrous tales.",
    quote: "Imagination Unlocked!",
    wordHint: "Earned from BOOK",
  },
  {
    id: "sticker-music",
    name: "Melody Box",
    category: "Toys",
    iconName: "Music",
    color: "text-pink-600",
    bgColor: "bg-pink-100",
    borderColor: "border-pink-300",
    description: "Chimes cheerful beats for dancing feet.",
    quote: "In Perfect Rhythm!",
    wordHint: "Earned from MUSIC",
  },
  {
    id: "sticker-castle",
    name: "Toy Fortress Castle",
    category: "Toys",
    iconName: "Crown",
    color: "text-purple-600",
    bgColor: "bg-purple-100",
    borderColor: "border-purple-300",
    description: "Built brick by brick with royal pride.",
    quote: "Grand Architect!",
    wordHint: "Earned from CASTLE",
  },

  // --- NATURE STICKERS ---
  {
    id: "sticker-sun",
    name: "Warm Sunshine",
    category: "Nature",
    iconName: "Sun",
    color: "text-amber-500",
    bgColor: "bg-amber-100",
    borderColor: "border-amber-300",
    description: "Brings daylight, warmth, and blossoming sprouts.",
    quote: "Radiant Sunshine!",
    wordHint: "Earned from SUN",
  },
  {
    id: "sticker-moon",
    name: "Silvery Crescent Moon",
    category: "Nature",
    iconName: "Moon",
    color: "text-indigo-400",
    bgColor: "bg-indigo-100",
    borderColor: "border-indigo-300",
    description: "Gently watches over slumbering creatures.",
    quote: "Dream Big!",
    wordHint: "Earned from MOON",
  },
  {
    id: "sticker-star",
    name: "Twinkling Night Star",
    category: "Nature",
    iconName: "Star",
    color: "text-yellow-500",
    bgColor: "bg-yellow-100",
    borderColor: "border-yellow-300",
    description: "Guides nighttime travelers across the world.",
    quote: "Star Performer!",
    wordHint: "Earned from STAR",
  },
  {
    id: "sticker-tree",
    name: "Evergreen Oak Tree",
    category: "Nature",
    iconName: "Trees",
    color: "text-emerald-600",
    bgColor: "bg-emerald-100",
    borderColor: "border-emerald-300",
    description: "Deep roots and sheltering branches for all woodland creatures.",
    quote: "Standing Tall!",
    wordHint: "Earned from TREE",
  },
  {
    id: "sticker-flower",
    name: "Spring Blossom",
    category: "Nature",
    iconName: "Flower2",
    color: "text-pink-500",
    bgColor: "bg-pink-100",
    borderColor: "border-pink-300",
    description: "A fragrant bloom opening to the morning dew.",
    quote: "Blooming Bright!",
    wordHint: "Earned from FLOWER",
  },
  {
    id: "sticker-leaf",
    name: "Fresh Green Leaf",
    category: "Nature",
    iconName: "Leaf",
    color: "text-green-500",
    bgColor: "bg-green-100",
    borderColor: "border-green-300",
    description: "Catches sunlight to help plants grow strong.",
    quote: "Naturally Skilled!",
    wordHint: "Earned from PLANT",
  },
  {
    id: "sticker-cloud",
    name: "Cotton Cloud",
    category: "Nature",
    iconName: "CloudSun",
    color: "text-sky-400",
    bgColor: "bg-sky-100",
    borderColor: "border-sky-300",
    description: "Drifting freely in the infinite azure sky.",
    quote: "Light as Air!",
    wordHint: "Earned from CLOUD",
  },
  {
    id: "sticker-rain",
    name: "Gentle Raindrop",
    category: "Nature",
    iconName: "CloudRain",
    color: "text-blue-500",
    bgColor: "bg-blue-100",
    borderColor: "border-blue-300",
    description: "Refreshing showers that make gardens flourish.",
    quote: "Splashing Forward!",
    wordHint: "Earned from RAIN",
  },
  {
    id: "sticker-bug",
    name: "Spotted Ladybug",
    category: "Nature",
    iconName: "Bug",
    color: "text-rose-500",
    bgColor: "bg-rose-100",
    borderColor: "border-rose-300",
    description: "A friendly garden visitor bringing good fortune.",
    quote: "Little Hero!",
    wordHint: "Earned from BUG",
  },
  {
    id: "sticker-rainbow",
    name: "Prismatic Rainbow",
    category: "Nature",
    iconName: "CloudSun",
    color: "text-purple-500",
    bgColor: "bg-purple-100",
    borderColor: "border-purple-300",
    description: "Seven glowing colors bridging the sky.",
    quote: "Rainbow Horizon!",
    wordHint: "Earned from RAINBOW",
  },
  {
    id: "sticker-dolphin",
    name: "Ocean Dolphin",
    category: "Animals",
    iconName: "Fish",
    color: "text-cyan-500",
    bgColor: "bg-cyan-100",
    borderColor: "border-cyan-300",
    description: "Leaps high with joy across the glistening ocean.",
    quote: "Wave Rider!",
    wordHint: "Earned from DOLPHIN",
  },
  {
    id: "sticker-dragon",
    name: "Friendly Fire Dragon",
    category: "Toys",
    iconName: "Flame",
    color: "text-rose-600",
    bgColor: "bg-rose-100",
    borderColor: "border-rose-300",
    description: "Soars with mythical grace over enchanted castles.",
    quote: "Legendary Flame!",
    wordHint: "Earned from DRAGON",
  },
  {
    id: "sticker-butterfly",
    name: "Golden Monarch Butterfly",
    category: "Nature",
    iconName: "Bug",
    color: "text-amber-500",
    bgColor: "bg-amber-100",
    borderColor: "border-amber-300",
    description: "Fluttering gently among bright spring blossoms.",
    quote: "Graceful Flight!",
    wordHint: "Earned from BUTTERFLY",
  },
  {
    id: "sticker-elephant",
    name: "Grand Safari Elephant",
    category: "Animals",
    iconName: "Heart",
    color: "text-slate-600",
    bgColor: "bg-slate-100",
    borderColor: "border-slate-300",
    description: "Gentle giant with huge floppy ears and a loving heart.",
    quote: "Mighty Trunk!",
    wordHint: "Earned from ELEPHANT",
  },
  {
    id: "sticker-dinosaur",
    name: "Gentle Brachiosaurus",
    category: "Toys",
    iconName: "Crown",
    color: "text-emerald-600",
    bgColor: "bg-emerald-100",
    borderColor: "border-emerald-300",
    description: "A friendly prehistoric giant that munches high treetops.",
    quote: "Dino Titan!",
    wordHint: "Earned from DINOSAUR",
  }
];

// ==========================================
// 3. MEDIUM MODE: Arcade Flow & Combo Builder
// ==========================================
export const intermediateSentences = [
  "Fast fingers danced effortlessly across the mechanical switches as the morning light entered the room.",
  "Curiosity sparked a brand new invention when the young engineer connected the copper coils to the battery.",
  "The electric blue hummingbird hovered motionless in mid-air, admiring the nectar inside the red flower.",
  "Clear communication and consistent practice turn beginner typists into seasoned keyboard masters over time.",
  "Every line of clean code begins with a clear intention and an uncompromising eye for thoughtful detail.",
  "Under the starlit sky, the quiet lighthouse swept its golden beam across the rolling Atlantic waves.",
  "A steady cadence and calm posture will always outperform frantic keystrokes during rapid typing trials.",
  "The mountain trail wound sharply through dense pine forests, revealing a crystalline glacial lake below.",
  "Digital typography combines the timeless beauty of classic calligraphy with pixel-level mathematical precision.",
  "The orchestra reached a breathtaking crescendo as the conductor raised both arms toward the balcony.",
  "Fresh ideas flourish when you step away from the glowing screen and take an observant stroll outdoors.",
  "Building momentum requires patience: start with accuracy, and raw speed will naturally follow in rhythm.",
  "Ancient trade routes connected distant harbors, trading exotic silk, aromatic spices, and polished glass beads.",
  "Modern web browsers execute billions of complex floating point calculations each second without hesitation.",
  "A true craftsperson treasures their tools, continually refining their technique with deliberate focus."
];

export const intermediateParagraphs = [
  "Speed in typing is rarely about moving your fingers as fast as possible; it is about eliminating hesitations between consecutive letter clusters. Once you train your muscle memory to anticipate the next word, your hands glide smoothly across the home row.",
  "The deep ocean remains one of the least explored frontiers on our planet. Bioluminescent creatures illuminate the dark abyss with neon flashes of sapphire and emerald, creating underwater galaxies hidden miles beneath sea level.",
  "Clean software architecture relies on modular components with predictable inputs and outputs. When developers write expressive functions with clear boundaries, maintaining large codebases becomes an enjoyable creative endeavor."
];

// Top 200 Core Vocabulary for speed and muscle memory flow
export const TOP_200_WORDS = [
  "the", "be", "of", "and", "a", "to", "in", "he", "have", "it",
  "that", "for", "they", "with", "as", "not", "on", "she", "at",
  "by", "this", "we", "you", "do", "but", "his", "from", "say",
  "her", "or", "an", "will", "my", "one", "all", "would", "there",
  "their", "what", "so", "up", "out", "if", "about", "who", "get", "which",
  "go", "me", "when", "make", "can", "like", "time", "no", "just", "him",
  "know", "take", "people", "into", "year", "your", "good", "some", "could", "them",
  "see", "other", "than", "then", "now", "look", "only", "come", "its", "over",
  "think", "also", "back", "after", "use", "two", "how", "our", "work", "first",
  "well", "way", "even", "new", "want", "because", "any", "these", "give", "day",
  "most", "us", "great", "between", "need", "large", "under", "never", "each", "feel",
  "high", "place", "found", "small", "number", "always", "right", "world", "house", "light",
  "sound", "water", "hand", "spell", "air", "away", "play", "point", "page", "letter",
  "answer", "study", "still", "learn", "should", "every", "near", "school", "keep", "tree",
  "start", "city", "earth", "eyes", "head", "story", "saw", "far", "sea", "draw",
  "left", "late", "run", "press", "close", "night", "real", "life", "few", "stop",
  "open", "seem", "together", "next", "white", "children", "begin", "got", "walk", "example",
  "ease", "paper", "group", "music", "those", "both", "mark", "often", "until", "mile",
  "river", "car", "feet", "care", "second", "book", "carry", "took", "science", "eat"
];

// Inspiring Culture, Film & Literature Quotes
export const INTERMEDIATE_QUOTES = [
  "Do or do not, there is no try. Your focus determines your reality in all things.",
  "The only way to do great work is to love what you do with dedication and purpose.",
  "Not all those who wander are lost; the brightest journey often begins with a quiet step.",
  "Simplicity is the soul of efficiency, turning complex problems into graceful solutions.",
  "In the middle of every difficulty lies a hidden opportunity waiting to be discovered.",
  "It always seems impossible until it is done by those who dare to press forward.",
  "Knowledge speaks with quiet confidence, but true wisdom listens with keen observation.",
  "To infinity and beyond, we reach for horizons that inspire the human imagination.",
  "The future belongs to those who believe in the beauty and strength of their dreams.",
  "Stay hungry, stay foolish, and never allow routine to stifle your creative flame.",
  "Perfection is not attainable, but if we chase perfection we can catch excellence.",
  "Creativity is intelligence having fun while exploring uncharted possibilities."
];

// Punctuation, Numbers and Formatting Dexterity
export const PUNCTUATION_DRILLS = [
  "Order #4092 shipped on 12/04/2026: 3 keyboards ($129 each), 2 mice, and 1 monitor!",
  "Wait—did you verify Section 4.2 of the guide, or should we call support at (800) 555-0199?",
  "The forecast is 72°F today with 65% humidity, 12-15 mph winds, and 0.05\" of rain.",
  "She asked, 'Is the file located at /usr/local/bin, or did it move to ~/Downloads?'",
  "Score: 98.5% accuracy! The player earned 2,450 points in 60s (a new personal record).",
  "Formula: e^(i*pi) + 1 = 0; arguably mathematics' most elegant & unified identity."
];

// Helper to construct targeted weak-key drill sentences
export const generateWeakKeyPracticeText = (weakKeys = []) => {
  const cleanKeys = (weakKeys || [])
    .map((k) => String(k).toLowerCase())
    .filter((k) => k.length === 1 && k >= 'a' && k <= 'z');
  const targetChars = cleanKeys.length > 0 ? cleanKeys : ['e', 'r', 't'];

  const matchingWords = TOP_200_WORDS.filter((w) =>
    targetChars.some((c) => w.includes(c))
  );
  const pool = matchingWords.length >= 8 ? matchingWords : TOP_200_WORDS;
  const shuffled = [...pool].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, 24).join(' ');
};

// ==========================================
// 4. HARD MODE: Precision Telemetry & Pro Challenges
// ==========================================

export const hardProsePassages = [
  "In the quiet expanse of the high desert, obsidian monoliths cast elongated shadows against sandstone bluffs. Geologists trace subterranean seismic anomalies through crystalline fault lines, analyzing micro-fractures with millimeter accuracy. Mastery demands relentless scrutiny of fundamental principles, where slight deviations compound into catastrophic structural failures or singular triumphs of engineering ingenuity.",
  "Epistemological inquiries regarding cognitive architecture frequently oscillate between connectionist neural matrices and symbolic computational paradigms. When synthetic reasoning frameworks process heterogeneous informational streams, latency thresholds narrow, necessitating deterministic synchronization primitives and memory-mapped asynchronous input-output pipelines.",
  "The history of typography mirrors the evolution of mechanical industry: from Gutenberg's movable punch-cut lead alloys to modern subpixel rasterization engines. Every glyph carries typographic ancestry, balancing horizontal kerning ligatures, x-height metrics, and optical counterbalances designed to optimize human comprehension across varied viewing distances.",
  "Subatomic particle accelerators propel relativistic proton packets through ultra-high vacuum beamlines encircled by superconducting quadrupole magnets. Cryogenic helium cooling systems maintain thermal equilibrium near absolute zero, allowing physicists to detect evanescent Higgs boson decays amidst trillions of background hadronic collisions.",
  "Resilience is not merely the absence of failure, but the systematic capacity to absorb volatile shocks, adapt internal parameters, and reconstitute equilibrium under extreme operational constraints. Whether navigating algorithmic market disruptions or architectural redesigns, stability emerges from modular decoupling and continuous feedback loops."
];

export const PROGRAMMING_LANGUAGES = [
  { id: 'all', name: 'All Languages' },
  { id: 'typescript', name: 'TypeScript / React' },
  { id: 'python', name: 'Python' },
  { id: 'rust', name: 'Rust' },
  { id: 'go', name: 'Go' },
  { id: 'sql', name: 'SQL & Shell' },
];

export const hardCodeSnippets = [
  // --- TYPESCRIPT & REACT ---
  {
    language: "typescript",
    langName: "TypeScript",
    title: "Async Event Dispatcher",
    code: `class EventEmitter<T extends Record<string, unknown[]>> {
  private events = new Map<keyof T, Function[]>();

  on<K extends keyof T>(event: K, listener: (...args: T[K]) => void): () => void {
    const list = this.events.get(event) ?? [];
    list.push(listener as Function);
    this.events.set(event, list);
    return () => this.off(event, listener as Function);
  }

  emit<K extends keyof T>(event: K, ...args: T[K]): void {
    const listeners = this.events.get(event) ?? [];
    listeners.forEach((fn) => fn(...args));
  }
}`
  },
  {
    language: "typescript",
    langName: "TypeScript / React",
    title: "React Hook: useDebounce",
    code: `import { useState, useEffect } from 'react';

export function useDebounce<T>(value: T, delayMs: number = 300): T {
  const [debounced, setDebounced] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(handler);
  }, [value, delayMs]);

  return debounced;
}`
  },

  // --- PYTHON ---
  {
    language: "python",
    langName: "Python",
    title: "Binary Search Tree Validator",
    code: `class TreeNode:
    def __init__(self, val: int = 0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def is_valid_bst(root: TreeNode, min_val=float('-inf'), max_val=float('inf')) -> bool:
    if not root:
        return True
    if not (min_val < root.val < max_val):
        return False
    return (is_valid_bst(root.left, min_val, root.val) and
            is_valid_bst(root.right, root.val, max_val))`
  },
  {
    language: "python",
    langName: "Python",
    title: "DataClass with Field Validator",
    code: `from dataclasses import dataclass, field
from typing import List, Optional

@dataclass(frozen=True)
class EndpointConfig:
    host: str
    port: int = 8080
    tags: List[str] = field(default_factory=list)
    timeout_sec: Optional[float] = 30.0

    def url(self) -> str:
        protocol = "https" if self.port == 443 else "http"
        return f"{protocol}://{self.host}:{self.port}"`
  },

  // --- RUST ---
  {
    language: "rust",
    langName: "Rust",
    title: "Result Pattern Matching & Option",
    code: `pub fn parse_and_accumulate(inputs: &[&str]) -> Result<i64, ParseError> {
    let mut total: i64 = 0;
    for &entry in inputs {
        let trimmed = entry.trim();
        if trimmed.is_empty() {
            continue;
        }
        match trimmed.parse::<i64>() {
            Ok(val) if val >= 0 => total += val,
            Ok(_) => return Err(ParseError::NegativeValue),
            Err(e) => return Err(ParseError::InvalidFormat(e)),
        }
    }
    Ok(total)
}`
  },
  {
    language: "rust",
    langName: "Rust",
    title: "Thread-Safe Mutex Counter",
    code: `use std::sync::{Arc, Mutex};
use std::thread;

fn parallel_accumulator(workers: usize, iterations: usize) -> usize {
    let counter = Arc::new(Mutex::new(0));
    let mut handles = vec![];

    for _ in 0..workers {
        let c = Arc::clone(&counter);
        handles.push(thread::spawn(move || {
            for _ in 0..iterations {
                let mut num = c.lock().unwrap();
                *num += 1;
            }
        }));
    }
    handles.into_iter().for_each(|h| h.join().unwrap());
    *counter.lock().unwrap()
}`
  },

  // --- GO ---
  {
    language: "go",
    langName: "Go",
    title: "Goroutine Worker Pool",
    code: `package main

import (
	"context"
	"sync"
)

type Job struct {
	ID   int
	Data string
}

func WorkerPool(ctx context.Context, workers int, jobs <-chan Job) <-chan int {
	results := make(chan int)
	var wg sync.WaitGroup

	for i := 0; i < workers; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for job := range jobs {
				select {
				case <-ctx.Done():
					return
				case results <- len(job.Data):
				}
			}
		}()
	}
	go func() {
		wg.Wait()
		close(results)
	}()
	return results
}`
  },

  // --- SQL & SHELL ---
  {
    language: "sql",
    langName: "SQL",
    title: "Window Function & CTE Query",
    code: `WITH RankedMetrics AS (
    SELECT
        user_id,
        net_wpm,
        accuracy_percent,
        ROW_NUMBER() OVER (
            PARTITION BY user_id
            ORDER BY net_wpm DESC, accuracy_percent DESC
        ) AS rank_order
    FROM session_telemetry
    WHERE completed_at >= CURRENT_DATE - INTERVAL '30 days'
)
SELECT u.username, r.net_wpm, r.accuracy_percent
FROM RankedMetrics r
JOIN user_profiles u ON u.id = r.user_id
WHERE r.rank_order = 1
ORDER BY r.net_wpm DESC
LIMIT 50;`
  },
  {
    language: "sql",
    langName: "Shell / Bash",
    title: "Docker Build & Healthcheck Pipeline",
    code: `#!/usr/bin/env bash
set -euo pipefail

IMAGE_NAME="keycraft-arena"
PORT=8080

echo "Building production image: \${IMAGE_NAME}..."
docker build --no-cache -t "\${IMAGE_NAME}:latest" .

CONTAINER_ID=$(docker run -d -p "\${PORT}:80" "\${IMAGE_NAME}:latest")
trap 'docker rm -f "\${CONTAINER_ID}" >/dev/null 2>&1' EXIT

curl --retry 5 --retry-delay 2 -fsSL "http://localhost:\${PORT}/healthz" || exit 1
echo "Deployment verification successful on port \${PORT}."`
  }
];

export const DEVELOPER_SYMBOLS_DRILLS = [
  "const sanitize = (raw: string | null): string => raw?.trim().replace(/[^a-zA-Z0-9_-]/g, '') ?? '';",
  "if (user?.role === 'admin' && (flags & 0x04) !== 0) { dispatch({ type: 'AUTH_SUCCESS', payload: true }); }",
  "const matrix: number[][] = Array.from({ length: 4 }, (_, i) => [i * 2, i * 3, i * 5]);",
  "const match = text.match(/#([a-f0-9]{3}|[a-f0-9]{6})/gi); return match ? match.map(s => s.toLowerCase()) : [];",
  "return { data: items.filter(x => x.score >= 90), count: items.length, ratio: (success / total) * 100 };",
  "type DeepPartial<T> = { [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P]; };",
  "curl -X POST 'https://api.domain.io/v1/auth' -H 'Content-Type: application/json' -d '{\"token\": \"$KEY\"}'",
  "SELECT id, json_agg(json_build_object('key', k, 'val', v)) FROM meta WHERE active = true GROUP BY id;"
];

// Badge & Trophy Catalog
export const trophyCatalog = [
  {
    id: "first_word",
    name: "First Keystrokes",
    description: "Successfully complete your very first word puzzle or typing sprint.",
    tier: "Kids / All",
    icon: "Sparkle",
    target: 1,
    type: "completed_sessions"
  },
  {
    id: "kids_master",
    name: "Storybook Hero",
    description: "Solve 10 fill-in-the-blank puzzles in Kids Discovery mode.",
    tier: "Kids",
    icon: "BookOpen",
    target: 10,
    type: "kids_words"
  },
  {
    id: "sticker_collector",
    name: "Sticker Collector",
    description: "Collect 5 cute Animal, Toy, or Nature stickers in your Kids Album.",
    tier: "Kids",
    icon: "Palette",
    target: 5,
    type: "stickers_collected"
  },
  {
    id: "combo_builder",
    name: "Momentum Maker",
    description: "Reach a 2x Combo Streak multiplier in Medium Mode.",
    tier: "Medium",
    icon: "Flame",
    target: 2,
    type: "max_combo"
  },
  {
    id: "combo_king",
    name: "Overdrive Master",
    description: "Max out the momentum meter to achieve a blistering 4x Combo Streak.",
    tier: "Medium",
    icon: "Zap",
    target: 4,
    type: "max_combo"
  },
  {
    id: "speed_50",
    name: "50+ WPM Club",
    description: "Achieve a Net Speed of 50 WPM or greater in any timed sprint.",
    tier: "Medium / Hard",
    icon: "Gauge",
    target: 50,
    type: "top_wpm"
  },
  {
    id: "speed_80",
    name: "Velocity Veteran",
    description: "Blast past 80 WPM with high typing discipline.",
    tier: "Hard",
    icon: "Wind",
    target: 80,
    type: "top_wpm"
  },
  {
    id: "speed_100",
    name: "Century Speedster",
    description: "Break the legendary 100+ Net WPM threshold in adult mode.",
    tier: "Hard",
    icon: "Trophy",
    target: 100,
    type: "top_wpm"
  },
  {
    id: "zero_error",
    name: "Pristine Precision",
    description: "Complete a full sprint session with 100% accuracy.",
    tier: "Medium / Hard",
    icon: "Target",
    target: 100,
    type: "accuracy"
  },
  {
    id: "code_ninja",
    name: "Syntax Samurai",
    description: "Conquer a real Code Mode snippet without skipping brackets or semicolons.",
    tier: "Hard",
    icon: "Code",
    target: 1,
    type: "code_snippets"
  },
  {
    id: "sudden_death_survivor",
    name: "Iron Nerve",
    description: "Survive and complete a test with Sudden Death / Hardcore mode enabled.",
    tier: "Hard",
    icon: "ShieldAlert",
    target: 1,
    type: "sudden_death_cleared"
  },
  {
    id: "streak_3",
    name: "3-Day Momentum",
    description: "Build a daily practice streak by typing on 3 consecutive days.",
    tier: "All Tiers",
    icon: "Flame",
    target: 3,
    type: "daily_streak"
  },
  {
    id: "streak_7",
    name: "7-Day Perfect Week",
    description: "Achieve a full 7-day daily typing streak without missing a day.",
    tier: "All Tiers",
    icon: "Trophy",
    target: 7,
    type: "daily_streak"
  },
  {
    id: "streak_weekend",
    name: "Weekend Warrior",
    description: "Practice your typing on both Saturday and Sunday in the same weekend.",
    tier: "All Tiers",
    icon: "Target",
    target: 2,
    type: "weekend_streak"
  }
];
