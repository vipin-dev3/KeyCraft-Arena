/**
 * KeyCraft Arena - Multilingual Vocabulary & Sentence Bank
 * Supported Locales: English (en), Español (es), Français (fr), Deutsch (de)
 */

export const SUPPORTED_LANGUAGES = [
  { id: 'en', name: 'English', flag: '🇬🇧', speechLang: 'en-US' },
  { id: 'es', name: 'Español', flag: '🇪🇸', speechLang: 'es-ES' },
  { id: 'fr', name: 'Français', flag: '🇫🇷', speechLang: 'fr-FR' },
  { id: 'de', name: 'Deutsch', flag: '🇩🇪', speechLang: 'de-DE' },
];

export const MULTILINGUAL_DATA = {
  en: {
    words: [
      { word: 'APPLE', clue: 'A sweet crunchy fruit' },
      { word: 'TIGER', clue: 'An orange big cat with stripes' },
      { word: 'OCEAN', clue: 'Vast body of blue saltwater' },
      { word: 'CASTLE', clue: 'A grand stone palace' },
      { word: 'BREEZE', clue: 'A gentle soothing wind' },
      { word: 'SUMMER', clue: 'The warm sunny season' },
      { word: 'GARDEN', clue: 'A plot of vibrant flowers' },
      { word: 'WINTER', clue: 'The chilly snowy season' },
      { word: 'DOLPHIN', clue: 'An intelligent friendly sea creature' },
      { word: 'RAINBOW', clue: 'Colorful arch of light after rain' },
    ],
    sentences: [
      "The quick brown fox jumps over the lazy dog in a peaceful forest.",
      "Clear blue skies and gentle breezes make today ideal for typing practice.",
      "Consistent keystroke rhythm unlocks high typing speed and accuracy.",
      "Curiosity and patience transform beginners into master typists."
    ]
  },
  es: {
    words: [
      { word: 'GATO', clue: 'Animal doméstico que ronronea' },
      { word: 'PERRO', clue: 'El mejor amigo del ser humano' },
      { word: 'PLAYA', clue: 'Costa de arena junto al mar' },
      { word: 'CIELO', clue: 'Espacio azul sobre nuestras cabezas' },
      { word: 'TIEMPO', clue: 'El fluir de las horas y minutos' },
      { word: 'AMIGO', clue: 'Una persona querida y de confianza' },
      { word: 'LIBRO', clue: 'Hojas de papel con historias' },
      { word: 'FUERZA', clue: 'Vigor y energía para actuar' },
      { word: 'JARDIN', clue: 'Lugar con flores y plantas' },
      { word: 'ESTRELLA', clue: 'Punto luminoso en la noche' },
    ],
    sentences: [
      "El rápido zorro marrón salta sobre el perro perezoso en el jardín verde.",
      "La práctica constante mejora la velocidad y la concentración al escribir.",
      "Cada palabra escrita con calma y precisión fortalece nuestra memoria táctil.",
      "El sol brilla intensamente sobre las altas montañas de la cordillera."
    ]
  },
  fr: {
    words: [
      { word: 'CHAT', clue: 'Un petit félin affectueux' },
      { word: 'CHIEN', clue: 'Compagnon fidèle et protecteur' },
      { word: 'SOLEIL', clue: 'Lumière chaleureuse du jour' },
      { word: 'ETOILE', clue: 'Lumière brillante dans la nuit' },
      { word: 'FLEUR', clue: 'Plante odorante et colorée' },
      { word: 'MONDE', clue: 'Notre planète et ses merveilles' },
      { word: 'VOYAGE', clue: 'Découverte de nouveaux horizons' },
      { word: 'NATURE', clue: 'Les arbres, forêts et rivières' },
      { word: 'LIBERTE', clue: 'Le pouvoir de choisir son chemin' },
      { word: 'CHATEAU', clue: 'Grande demeure royale en pierre' },
    ],
    sentences: [
      "Le renard brun et vif saute par-dessus le chien paresseux et calme.",
      "Apprendre à taper au clavier demande du rythme et de la patience.",
      "La musique douce accompagne agréablement les longues sessions de travail.",
      "Les étoiles illuminent la nuit calme au-dessus des collines paisibles."
    ]
  },
  de: {
    words: [
      { word: 'KATZE', clue: 'Ein schnurrendes Haustier' },
      { word: 'HUND', clue: 'Ein treuer vierbeiniger Freund' },
      { word: 'SONNE', clue: 'Der wärmende Stern des Tages' },
      { word: 'STERN', clue: 'Ein funkelndes Licht am Nachthimmel' },
      { word: 'BLUME', clue: 'Eine duftende bunte Pflanze' },
      { word: 'WELT', clue: 'Unser schöner blauer Planet' },
      { word: 'REISE', clue: 'Ein Abenteuer in die Ferne' },
      { word: 'NATUR', clue: 'Wälder, Wiesen und klare Bäche' },
      { word: 'FREUND', clue: 'Ein Mensch, dem man vertraut' },
      { word: 'SCHLOSS', clue: 'Ein historisches Bauwerk aus Stein' },
    ],
    sentences: [
      "Der schnelle braune Fuchs springt über den faulen Hund im grünen Wald.",
      "Regelmäßiges Tippen trainiert die Finger und fördert die Konzentration.",
      "Frische Bergluft und strahlender Sonnenschein schenken neue Energie.",
      "Mit Geduld und Ausdauer erreicht man Schritt für Schritt sein Ziel."
    ]
  }
};

export const getSavedLanguage = () => {
  try {
    return localStorage.getItem('keycraft_language_v1') || 'en';
  } catch {
    return 'en';
  }
};

export const saveLanguage = (langId) => {
  try {
    localStorage.setItem('keycraft_language_v1', langId);
  } catch {
    // ignore
  }
};
