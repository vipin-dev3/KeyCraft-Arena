/**
 * KeyCraft Arena - Decoupled Typing Content Data Source
 * Covers all three difficulty tiers: Kids, Youth/Intermediate, and Adults/Hard
 */

// ==========================================
// 1. KIDS MODE: Fill-in-the-Blank & Discovery
// ==========================================
export const kidsContent = [
  {
    id: "k-1",
    word: "CAT",
    displaySentence: "The _ A T was napping on the soft rug.",
    targetLetter: "C",
    missingIndices: [0], // indices in word
    fullSentence: "The CAT was napping on the soft rug.",
    clue: "A furry pet that purrs and loves to chase mice.",
    category: "Animals",
    iconName: "Cat",
    difficulty: "Easy",
  },
  {
    id: "k-2",
    word: "SUN",
    displaySentence: "The bright _ U N shines warm in the blue sky.",
    targetLetter: "S",
    missingIndices: [0],
    fullSentence: "The bright SUN shines warm in the blue sky.",
    clue: "The big yellow star that lights up our daytime.",
    category: "Nature",
    iconName: "Sun",
    difficulty: "Easy",
  },
  {
    id: "k-3",
    word: "DOG",
    displaySentence: "My playful D _ G wagged its happy tail.",
    targetLetter: "O",
    missingIndices: [1],
    fullSentence: "My playful DOG wagged its happy tail.",
    clue: "Man's best friend who loves to play fetch.",
    category: "Animals",
    iconName: "Dog",
    difficulty: "Easy",
  },
  {
    id: "k-4",
    word: "TREE",
    displaySentence: "A tall green T R _ E grows tasty red apples.",
    targetLetter: "E",
    missingIndices: [2],
    fullSentence: "A tall green TREE grows tasty red apples.",
    clue: "It has roots, a wooden trunk, and green leaves.",
    category: "Nature",
    iconName: "Trees",
    difficulty: "Easy",
  },
  {
    id: "k-5",
    word: "STAR",
    displaySentence: "Twinkle, twinkle, little S T _ R up in the sky.",
    targetLetter: "A",
    missingIndices: [2],
    fullSentence: "Twinkle, twinkle, little STAR up in the sky.",
    clue: "It twinkles at night high above in space.",
    category: "Space",
    iconName: "Star",
    difficulty: "Medium",
  },
  {
    id: "k-6",
    word: "BOOK",
    displaySentence: "Open the exciting B _ O K to read a magical tale.",
    targetLetter: "O",
    missingIndices: [1],
    fullSentence: "Open the exciting BOOK to read a magical tale.",
    clue: "You flip through its pages to read bedtime stories.",
    category: "Everyday",
    iconName: "BookOpen",
    difficulty: "Medium",
  },
  {
    id: "k-7",
    word: "MOON",
    displaySentence: "The silvery M O _ N glows gently in the quiet night.",
    targetLetter: "O",
    missingIndices: [2],
    fullSentence: "The silvery MOON glows gently in the quiet night.",
    clue: "It orbits the Earth and lights up our night sky.",
    category: "Space",
    iconName: "Moon",
    difficulty: "Medium",
  },
  {
    id: "k-8",
    word: "FISH",
    displaySentence: "A shiny golden F _ S H swims fast in the clear pond.",
    targetLetter: "I",
    missingIndices: [1],
    fullSentence: "A shiny golden FISH swims fast in the clear pond.",
    clue: "It breathes underwater and has fins and scales.",
    category: "Animals",
    iconName: "Fish",
    difficulty: "Medium",
  },
  {
    id: "k-9",
    word: "BIRD",
    displaySentence: "The blue B _ R D sang a sweet morning song from the branch.",
    targetLetter: "I",
    missingIndices: [1],
    fullSentence: "The blue BIRD sang a sweet morning song from the branch.",
    clue: "It has colorful feathers, wings, and can fly high.",
    category: "Animals",
    iconName: "Feather",
    difficulty: "Medium",
  },
  {
    id: "k-10",
    word: "CAKE",
    displaySentence: "Blow out the candles on the sweet birthday C A _ E.",
    targetLetter: "K",
    missingIndices: [2],
    fullSentence: "Blow out the candles on the sweet birthday CAKE.",
    clue: "A delicious frosted dessert baked for celebrations.",
    category: "Food",
    iconName: "Cake",
    difficulty: "Hard",
  },
  {
    id: "k-11",
    word: "BOAT",
    displaySentence: "The wooden B O _ T sailed smoothly across the gentle waves.",
    targetLetter: "A",
    missingIndices: [2],
    fullSentence: "The wooden BOAT sailed smoothly across the gentle waves.",
    clue: "It floats on water and can carry sailors across the sea.",
    category: "Travel",
    iconName: "Ship",
    difficulty: "Hard",
  },
  {
    id: "k-12",
    word: "LION",
    displaySentence: "The brave L _ O N let out a mighty roar across the plains.",
    targetLetter: "I",
    missingIndices: [1],
    fullSentence: "The brave LION let out a mighty roar across the plains.",
    clue: "The king of the jungle with a big furry mane.",
    category: "Animals",
    iconName: "Crown",
    difficulty: "Hard",
  },
  {
    id: "k-13",
    word: "FROG",
    displaySentence: "The green F R _ G leaped from one water lily to another.",
    targetLetter: "O",
    missingIndices: [2],
    fullSentence: "The green FROG leaped from one water lily to another.",
    clue: "An amphibian that croaks and catches flies with its tongue.",
    category: "Animals",
    iconName: "Bug",
    difficulty: "Easy",
  },
  {
    id: "k-14",
    word: "RING",
    displaySentence: "The golden R _ N G sparkled on her little finger.",
    targetLetter: "I",
    missingIndices: [1],
    fullSentence: "The golden RING sparkled on her little finger.",
    clue: "A circular piece of jewelry worn on fingers.",
    category: "Everyday",
    iconName: "Circle",
    difficulty: "Easy",
  },
  {
    id: "k-15",
    word: "RAIN",
    displaySentence: "Cool drops of R A _ N fell onto the colorful umbrellas.",
    targetLetter: "I",
    missingIndices: [2],
    fullSentence: "Cool drops of RAIN fell onto the colorful umbrellas.",
    clue: "Water falling from storm clouds in the sky.",
    category: "Nature",
    iconName: "CloudRain",
    difficulty: "Medium",
  }
];

// ==========================================
// 2. MEDIUM MODE: Arcade Flow & Combo Builder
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

// Additional varied intermediate snippets for refreshing sessions
export const intermediateParagraphs = [
  "Speed in typing is rarely about moving your fingers as fast as possible; it is about eliminating hesitations between consecutive letter clusters. Once you train your muscle memory to anticipate the next word, your hands glide smoothly across the home row.",
  "The deep ocean remains one of the least explored frontiers on our planet. Bioluminescent creatures illuminate the dark abyss with neon flashes of sapphire and emerald, creating underwater galaxies hidden miles beneath sea level.",
  "Clean software architecture relies on modular components with predictable inputs and outputs. When developers write expressive functions with clear boundaries, maintaining large codebases becomes an enjoyable creative endeavor."
];

// ==========================================
// 3. HARD MODE: Precision Telemetry & Pro Challenges
// ==========================================

export const hardProsePassages = [
  "In the quiet expanse of the high desert, obsidian monoliths cast elongated shadows against sandstone bluffs. Geologists trace subterranean seismic anomalies through crystalline fault lines, analyzing micro-fractures with millimeter accuracy. Mastery demands relentless scrutiny of fundamental principles, where slight deviations compound into catastrophic structural failures or singular triumphs of engineering ingenuity.",
  "Epistemological inquiries regarding cognitive architecture frequently oscillate between connectionist neural matrices and symbolic computational paradigms. When synthetic reasoning frameworks process heterogeneous informational streams, latency thresholds narrow, necessitating deterministic synchronization primitives and memory-mapped asynchronous input-output pipelines.",
  "The history of typography mirrors the evolution of mechanical industry: from Gutenberg's movable punch-cut lead alloys to modern subpixel rasterization engines. Every glyph carries typographic ancestry, balancing horizontal kerning ligatures, x-height metrics, and optical counterbalances designed to optimize human comprehension across varied viewing distances.",
  "Subatomic particle accelerators propel relativistic proton packets through ultra-high vacuum beamlines encircled by superconducting quadrupole magnets. Cryogenic helium cooling systems maintain thermal equilibrium near absolute zero, allowing physicists to detect evanescent Higgs boson decays amidst trillions of background hadronic collisions.",
  "Resilience is not merely the absence of failure, but the systematic capacity to absorb volatile shocks, adapt internal parameters, and reconstitute equilibrium under extreme operational constraints. Whether navigating algorithmic market disruptions or architectural redesigns, stability emerges from modular decoupling and continuous feedback loops."
];

export const hardCodeSnippets = [
  {
    language: "javascript",
    title: "Async Event Dispatcher",
    code: `class EventEmitter {
  constructor() {
    this.events = new Map();
  }
  on(event, listener) {
    if (!this.events.has(event)) {
      this.events.set(event, []);
    }
    this.events.get(event).push(listener);
    return () => this.off(event, listener);
  }
  emit(event, ...args) {
    const listeners = this.events.get(event) || [];
    return Promise.all(listeners.map((fn) => fn(...args)));
  }
}`
  },
  {
    language: "python",
    title: "Binary Search Tree Validator",
    code: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def is_valid_bst(root, min_val=float('-inf'), max_val=float('inf')):
    if not root:
        return True
    if not (min_val < root.val < max_val):
        return False
    return (is_valid_bst(root.left, min_val, root.val) and
            is_valid_bst(root.right, root.val, max_val))`
  },
  {
    language: "javascript",
    title: "LRU Cache Implementation",
    code: `class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.cache = new Map();
  }
  get(key) {
    if (!this.cache.has(key)) return -1;
    const value = this.cache.get(key);
    this.cache.delete(key);
    this.cache.set(key, value);
    return value;
  }
  put(key, value) {
    if (this.cache.has(key)) this.cache.delete(key);
    else if (this.cache.size >= this.capacity) {
      const oldestKey = this.cache.keys().next().value;
      this.cache.delete(oldestKey);
    }
    this.cache.set(key, value);
  }
}`
  },
  {
    language: "python",
    title: "Fibonacci Memoized Generator",
    code: `def memoize(fn):
    cache = {}
    def wrapped(*args):
        if args not in cache:
            cache[args] = fn(*args)
        return cache[args]
    return wrapped

@memoize
def fibonacci(n: int) -> int:
    if n <= 1:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)`
  },
  {
    language: "javascript",
    title: "Debounce with Immediate Trigger",
    code: `function debounce(fn, waitMs = 300, immediate = false) {
  let timeoutId = null;
  return function(...args) {
    const callNow = immediate && !timeoutId;
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      timeoutId = null;
      if (!immediate) fn.apply(this, args);
    }, waitMs);
    if (callNow) fn.apply(this, args);
  };
}`
  }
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
  }
];
