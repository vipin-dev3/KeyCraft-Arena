/**
 * KeyCraft Arena - Kids Learning Content
 * Comprehensive datasets for:
 * 1. Alphabets (A for Apple to Z for Zebra with SVG icons and phonics)
 * 2. Visual Counting Items (Apples, Stars, Fish, Balloons, Hearts, etc.)
 * 3. Multiplication Tables (1 to 12 with visual array representations)
 * 4. Simple Picture Math (Addition and Subtraction with visual objects)
 */

export const ALPHABET_DATA = [
  {
    letter: 'A',
    lowercase: 'a',
    word: 'Apple',
    phonics: '/æ/ as in Apple',
    clue: 'A juicy, crunchy red fruit that grows on trees.',
    sentence: 'A is for Apple, sweet and red!',
    color: 'from-rose-500 to-red-600',
    bgLight: 'bg-rose-50 dark:bg-rose-950/40',
    borderColor: 'border-rose-300 dark:border-rose-800',
    textColor: 'text-rose-600 dark:text-rose-400',
    iconKey: 'apple',
    finger: 'Left Pinky',
  },
  {
    letter: 'B',
    lowercase: 'b',
    word: 'Ball',
    phonics: '/b/ as in Ball',
    clue: 'A round toy you can bounce, throw, and kick!',
    sentence: 'B is for Ball, bounce it high!',
    color: 'from-blue-500 to-indigo-600',
    bgLight: 'bg-blue-50 dark:bg-blue-950/40',
    borderColor: 'border-blue-300 dark:border-blue-800',
    textColor: 'text-blue-600 dark:text-blue-400',
    iconKey: 'ball',
    finger: 'Left Index',
  },
  {
    letter: 'C',
    lowercase: 'c',
    word: 'Cat',
    phonics: '/k/ as in Cat',
    clue: 'A furry pet with whiskers that purrs when happy.',
    sentence: 'C is for Cat, purring on the mat.',
    color: 'from-amber-500 to-orange-600',
    bgLight: 'bg-amber-50 dark:bg-amber-950/40',
    borderColor: 'border-amber-300 dark:border-amber-800',
    textColor: 'text-amber-600 dark:text-amber-400',
    iconKey: 'cat',
    finger: 'Left Middle',
  },
  {
    letter: 'D',
    lowercase: 'd',
    word: 'Dog',
    phonics: '/d/ as in Dog',
    clue: 'A loyal pet that wags its tail and loves to play fetch.',
    sentence: 'D is for Dog, barking with joy!',
    color: 'from-orange-500 to-amber-600',
    bgLight: 'bg-orange-50 dark:bg-orange-950/40',
    borderColor: 'border-orange-300 dark:border-orange-800',
    textColor: 'text-orange-600 dark:text-orange-400',
    iconKey: 'dog',
    finger: 'Left Middle',
  },
  {
    letter: 'E',
    lowercase: 'e',
    word: 'Elephant',
    phonics: '/ɛ/ as in Elephant',
    clue: 'A big, gentle animal with giant ears and a long trunk.',
    sentence: 'E is for Elephant, strong and grand.',
    color: 'from-slate-500 to-cyan-600',
    bgLight: 'bg-slate-50 dark:bg-slate-800/40',
    borderColor: 'border-slate-300 dark:border-slate-700',
    textColor: 'text-slate-600 dark:text-cyan-400',
    iconKey: 'elephant',
    finger: 'Left Middle',
  },
  {
    letter: 'F',
    lowercase: 'f',
    word: 'Fish',
    phonics: '/f/ as in Fish',
    clue: 'Swims in the clear blue water with shimmering fins.',
    sentence: 'F is for Fish, swimming in the sea.',
    color: 'from-teal-500 to-cyan-600',
    bgLight: 'bg-teal-50 dark:bg-teal-950/40',
    borderColor: 'border-teal-300 dark:border-teal-800',
    textColor: 'text-teal-600 dark:text-teal-400',
    iconKey: 'fish',
    finger: 'Left Index',
  },
  {
    letter: 'G',
    lowercase: 'g',
    word: 'Grapes',
    phonics: '/ɡ/ as in Grapes',
    clue: 'A sweet cluster of purple or green juicy berries.',
    sentence: 'G is for Grapes, juicy and sweet.',
    color: 'from-purple-500 to-indigo-600',
    bgLight: 'bg-purple-50 dark:bg-purple-950/40',
    borderColor: 'border-purple-300 dark:border-purple-800',
    textColor: 'text-purple-600 dark:text-purple-400',
    iconKey: 'grapes',
    finger: 'Left Index',
  },
  {
    letter: 'H',
    lowercase: 'h',
    word: 'Hat',
    phonics: '/h/ as in Hat',
    clue: 'You wear this on your head to stay cool in the sun.',
    sentence: 'H is for Hat, sitting on your head.',
    color: 'from-yellow-500 to-amber-600',
    bgLight: 'bg-yellow-50 dark:bg-yellow-950/40',
    borderColor: 'border-yellow-300 dark:border-yellow-800',
    textColor: 'text-amber-600 dark:text-amber-400',
    iconKey: 'hat',
    finger: 'Right Index',
  },
  {
    letter: 'I',
    lowercase: 'i',
    word: 'Ice Cream',
    phonics: '/aɪ/ as in Ice Cream',
    clue: 'A cold, creamy treat served on a crispy waffle cone.',
    sentence: 'I is for Ice Cream, cold on a sunny day.',
    color: 'from-pink-500 to-rose-600',
    bgLight: 'bg-pink-50 dark:bg-pink-950/40',
    borderColor: 'border-pink-300 dark:border-pink-800',
    textColor: 'text-pink-600 dark:text-pink-400',
    iconKey: 'icecream',
    finger: 'Right Middle',
  },
  {
    letter: 'J',
    lowercase: 'j',
    word: 'Juice',
    phonics: '/dʒ/ as in Juice',
    clue: 'A delicious fruity drink you sip through a straw.',
    sentence: 'J is for Juice, refreshing to drink.',
    color: 'from-orange-500 to-yellow-600',
    bgLight: 'bg-orange-50 dark:bg-orange-950/40',
    borderColor: 'border-orange-300 dark:border-orange-800',
    textColor: 'text-orange-600 dark:text-orange-400',
    iconKey: 'juice',
    finger: 'Right Index',
  },
  {
    letter: 'K',
    lowercase: 'k',
    word: 'Kite',
    phonics: '/k/ as in Kite',
    clue: 'A colorful diamond flying high in the windy sky.',
    sentence: 'K is for Kite, soaring way up high.',
    color: 'from-sky-500 to-blue-600',
    bgLight: 'bg-sky-50 dark:bg-sky-950/40',
    borderColor: 'border-sky-300 dark:border-sky-800',
    textColor: 'text-sky-600 dark:text-sky-400',
    iconKey: 'kite',
    finger: 'Right Middle',
  },
  {
    letter: 'L',
    lowercase: 'l',
    word: 'Lion',
    phonics: '/l/ as in Lion',
    clue: 'The golden king of the jungle with a magnificent mane.',
    sentence: 'L is for Lion, king of the wild.',
    color: 'from-amber-500 to-yellow-600',
    bgLight: 'bg-amber-50 dark:bg-amber-950/40',
    borderColor: 'border-amber-300 dark:border-amber-800',
    textColor: 'text-amber-600 dark:text-amber-400',
    iconKey: 'lion',
    finger: 'Right Ring',
  },
  {
    letter: 'M',
    lowercase: 'm',
    word: 'Moon',
    phonics: '/m/ as in Moon',
    clue: 'Shines brightly in the dark night sky alongside the stars.',
    sentence: 'M is for Moon, glowing in the night.',
    color: 'from-indigo-500 to-violet-600',
    bgLight: 'bg-indigo-50 dark:bg-indigo-950/40',
    borderColor: 'border-indigo-300 dark:border-indigo-800',
    textColor: 'text-indigo-600 dark:text-indigo-400',
    iconKey: 'moon',
    finger: 'Right Index',
  },
  {
    letter: 'N',
    lowercase: 'n',
    word: 'Nest',
    phonics: '/n/ as in Nest',
    clue: 'A cozy home made of twigs where birds lay their eggs.',
    sentence: 'N is for Nest, cozy in the tree.',
    color: 'from-emerald-500 to-teal-600',
    bgLight: 'bg-emerald-50 dark:bg-emerald-950/40',
    borderColor: 'border-emerald-300 dark:border-emerald-800',
    textColor: 'text-emerald-600 dark:text-emerald-400',
    iconKey: 'nest',
    finger: 'Right Index',
  },
  {
    letter: 'O',
    lowercase: 'o',
    word: 'Orange',
    phonics: '/ɒ/ as in Orange',
    clue: 'A round citrus fruit bursting with sweet vitamin C.',
    sentence: 'O is for Orange, juicy and round.',
    color: 'from-orange-500 to-amber-600',
    bgLight: 'bg-orange-50 dark:bg-orange-950/40',
    borderColor: 'border-orange-300 dark:border-orange-800',
    textColor: 'text-orange-600 dark:text-orange-400',
    iconKey: 'orange',
    finger: 'Right Ring',
  },
  {
    letter: 'P',
    lowercase: 'p',
    word: 'Penguin',
    phonics: '/p/ as in Penguin',
    clue: 'A tuxedo-wearing bird that waddles across the ice.',
    sentence: 'P is for Penguin, waddling on the ice.',
    color: 'from-slate-700 to-sky-700',
    bgLight: 'bg-slate-50 dark:bg-slate-800/40',
    borderColor: 'border-slate-300 dark:border-slate-700',
    textColor: 'text-slate-700 dark:text-sky-400',
    iconKey: 'penguin',
    finger: 'Right Pinky',
  },
  {
    letter: 'Q',
    lowercase: 'q',
    word: 'Queen',
    phonics: '/kw/ as in Queen',
    clue: 'A royal ruler who wears a sparkling crown of jewels.',
    sentence: 'Q is for Queen, wearing a gold crown.',
    color: 'from-purple-600 to-pink-600',
    bgLight: 'bg-purple-50 dark:bg-purple-950/40',
    borderColor: 'border-purple-300 dark:border-purple-800',
    textColor: 'text-purple-600 dark:text-purple-400',
    iconKey: 'queen',
    finger: 'Left Pinky',
  },
  {
    letter: 'R',
    lowercase: 'r',
    word: 'Rainbow',
    phonics: '/r/ as in Rainbow',
    clue: 'Seven colorful bands spanning the sky after it rains.',
    sentence: 'R is for Rainbow, colorful and bright.',
    color: 'from-rose-500 via-amber-500 to-cyan-500',
    bgLight: 'bg-amber-50 dark:bg-amber-950/40',
    borderColor: 'border-amber-300 dark:border-amber-800',
    textColor: 'text-amber-600 dark:text-amber-400',
    iconKey: 'rainbow',
    finger: 'Left Index',
  },
  {
    letter: 'S',
    lowercase: 's',
    word: 'Sun',
    phonics: '/s/ as in Sun',
    clue: 'The bright star that warms the earth and gives daylight.',
    sentence: 'S is for Sun, shining all day long.',
    color: 'from-yellow-400 to-amber-500',
    bgLight: 'bg-yellow-50 dark:bg-yellow-950/40',
    borderColor: 'border-yellow-300 dark:border-yellow-800',
    textColor: 'text-amber-500 dark:text-yellow-400',
    iconKey: 'sun',
    finger: 'Left Ring',
  },
  {
    letter: 'T',
    lowercase: 't',
    word: 'Train',
    phonics: '/t/ as in Train',
    clue: 'Travels on iron tracks saying "choo-choo" as it rolls.',
    sentence: 'T is for Train, rolling on the track.',
    color: 'from-blue-600 to-indigo-700',
    bgLight: 'bg-blue-50 dark:bg-blue-950/40',
    borderColor: 'border-blue-300 dark:border-blue-800',
    textColor: 'text-blue-600 dark:text-blue-400',
    iconKey: 'train',
    finger: 'Left Index',
  },
  {
    letter: 'U',
    lowercase: 'u',
    word: 'Umbrella',
    phonics: '/ʌ/ as in Umbrella',
    clue: 'Opens like a canopy to keep you dry under raindrops.',
    sentence: 'U is for Umbrella, keeping you dry.',
    color: 'from-teal-500 to-emerald-600',
    bgLight: 'bg-teal-50 dark:bg-teal-950/40',
    borderColor: 'border-teal-300 dark:border-teal-800',
    textColor: 'text-teal-600 dark:text-teal-400',
    iconKey: 'umbrella',
    finger: 'Right Index',
  },
  {
    letter: 'V',
    lowercase: 'v',
    word: 'Violin',
    phonics: '/v/ as in Violin',
    clue: 'A wooden instrument played with a bow that makes sweet music.',
    sentence: 'V is for Violin, playing lovely tunes.',
    color: 'from-amber-600 to-red-700',
    bgLight: 'bg-amber-50 dark:bg-amber-950/40',
    borderColor: 'border-amber-300 dark:border-amber-800',
    textColor: 'text-amber-700 dark:text-amber-400',
    iconKey: 'violin',
    finger: 'Left Index',
  },
  {
    letter: 'W',
    lowercase: 'w',
    word: 'Whale',
    phonics: '/w/ as in Whale',
    clue: 'The largest sea creature who spouts water into the air.',
    sentence: 'W is for Whale, splashing in the deep.',
    color: 'from-cyan-600 to-blue-700',
    bgLight: 'bg-cyan-50 dark:bg-cyan-950/40',
    borderColor: 'border-cyan-300 dark:border-cyan-800',
    textColor: 'text-cyan-600 dark:text-cyan-400',
    iconKey: 'whale',
    finger: 'Left Ring',
  },
  {
    letter: 'X',
    lowercase: 'x',
    word: 'Xylophone',
    phonics: '/z/ or /ks/ as in Xylophone',
    clue: 'A rainbow musical keyboard you strike with mallets.',
    sentence: 'X is for Xylophone, chime chime chime!',
    color: 'from-rose-500 via-amber-500 to-blue-500',
    bgLight: 'bg-rose-50 dark:bg-rose-950/40',
    borderColor: 'border-rose-300 dark:border-rose-800',
    textColor: 'text-rose-600 dark:text-rose-400',
    iconKey: 'xylophone',
    finger: 'Left Ring',
  },
  {
    letter: 'Y',
    lowercase: 'y',
    word: 'Yo-Yo',
    phonics: '/j/ as in Yo-Yo',
    clue: 'A spinning toy on a string that goes down and bounces up.',
    sentence: 'Y is for Yo-Yo, spinning up and down.',
    color: 'from-yellow-500 to-orange-500',
    bgLight: 'bg-yellow-50 dark:bg-yellow-950/40',
    borderColor: 'border-yellow-300 dark:border-yellow-800',
    textColor: 'text-yellow-600 dark:text-yellow-400',
    iconKey: 'yoyo',
    finger: 'Right Index',
  },
  {
    letter: 'Z',
    lowercase: 'z',
    word: 'Zebra',
    phonics: '/z/ as in Zebra',
    clue: 'A wild horse with striking black and white stripes.',
    sentence: 'Z is for Zebra, galloping across the plains.',
    color: 'from-slate-800 to-slate-950',
    bgLight: 'bg-slate-100 dark:bg-slate-850',
    borderColor: 'border-slate-300 dark:border-slate-700',
    textColor: 'text-slate-800 dark:text-slate-200',
    iconKey: 'zebra',
    finger: 'Left Pinky',
  },
];

/**
 * Visual Countable Item Types for Numbers & Math
 */
export const COUNTING_ITEM_TYPES = [
  { id: 'apple', label: 'Apples', emoji: '🍎', color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-950/40', border: 'border-red-200 dark:border-red-800' },
  { id: 'star', label: 'Stars', emoji: '⭐', color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-950/40', border: 'border-amber-200 dark:border-amber-800' },
  { id: 'fish', label: 'Fish', emoji: '🐟', color: 'text-sky-500', bg: 'bg-sky-50 dark:bg-sky-950/40', border: 'border-sky-200 dark:border-sky-800' },
  { id: 'cookie', label: 'Cookies', emoji: '🍪', color: 'text-amber-700', bg: 'bg-amber-50 dark:bg-amber-950/40', border: 'border-amber-200 dark:border-amber-800' },
  { id: 'butterfly', label: 'Butterflies', emoji: '🦋', color: 'text-indigo-500', bg: 'bg-indigo-50 dark:bg-indigo-950/40', border: 'border-indigo-200 dark:border-indigo-800' },
  { id: 'heart', label: 'Hearts', emoji: '❤️', color: 'text-rose-500', bg: 'bg-rose-50 dark:bg-rose-950/40', border: 'border-rose-200 dark:border-rose-800' },
  { id: 'car', label: 'Cars', emoji: '🚗', color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-950/40', border: 'border-blue-200 dark:border-blue-800' },
  { id: 'flower', label: 'Flowers', emoji: '🌸', color: 'text-pink-500', bg: 'bg-pink-50 dark:bg-pink-950/40', border: 'border-pink-200 dark:border-pink-800' },
];

/**
 * Multiplication Presets & Practice Range
 */
export const MULTIPLICATION_TABLES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

/**
 * Multi-Level Picture Math Problem Generator (Levels 1 to 4)
 */
export function generatePictureMathProblem(mode = 'mixed', levelOrDifficulty = 1) {
  const itemType = COUNTING_ITEM_TYPES[Math.floor(Math.random() * COUNTING_ITEM_TYPES.length)];
  const isAddition = mode === 'add' ? true : mode === 'sub' ? false : Math.random() > 0.5;

  let num1, num2, answer, operator;
  const level = typeof levelOrDifficulty === 'number'
    ? levelOrDifficulty
    : levelOrDifficulty === 'easy' ? 2 : 3;

  if (level === 1) {
    // Level 1: Starter Sums & Differences up to 5
    if (isAddition) {
      num1 = Math.floor(Math.random() * 3) + 1; // 1 to 3
      num2 = Math.floor(Math.random() * 2) + 1; // 1 to 2
      answer = num1 + num2;
      operator = '+';
    } else {
      num1 = Math.floor(Math.random() * 4) + 2; // 2 to 5
      num2 = Math.floor(Math.random() * (num1 - 1)) + 1;
      answer = num1 - num2;
      operator = '−';
    }
  } else if (level === 2) {
    // Level 2: Meadow Math up to 10
    if (isAddition) {
      num1 = Math.floor(Math.random() * 5) + 2; // 2 to 6
      num2 = Math.floor(Math.random() * 4) + 1; // 1 to 4
      answer = num1 + num2;
      operator = '+';
    } else {
      num1 = Math.floor(Math.random() * 6) + 4; // 4 to 9
      num2 = Math.floor(Math.random() * (num1 - 2)) + 1;
      answer = num1 - num2;
      operator = '−';
    }
  } else if (level === 3) {
    // Level 3: Teen Numbers up to 20
    if (isAddition) {
      num1 = Math.floor(Math.random() * 8) + 5; // 5 to 12
      num2 = Math.floor(Math.random() * 7) + 2; // 2 to 8
      answer = num1 + num2;
      operator = '+';
    } else {
      num1 = Math.floor(Math.random() * 9) + 11; // 11 to 19
      num2 = Math.floor(Math.random() * 8) + 2;
      answer = num1 - num2;
      operator = '−';
    }
  } else {
    // Level 4: Double Trouble & Challenges up to 30
    if (isAddition) {
      num1 = Math.floor(Math.random() * 12) + 8; // 8 to 19
      num2 = Math.floor(Math.random() * 10) + 3; // 3 to 12
      answer = num1 + num2;
      operator = '+';
    } else {
      num1 = Math.floor(Math.random() * 12) + 18; // 18 to 29
      num2 = Math.floor(Math.random() * 10) + 4;
      answer = num1 - num2;
      operator = '−';
    }
  }

  return {
    id: `math-${Date.now()}-${Math.random()}`,
    isAddition,
    operator,
    num1,
    num2,
    answer,
    itemType,
    level,
  };
}
