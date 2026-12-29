/* ============================================================
   SITE_CONFIG — Edit Pallavi's Birthday Surprise in One Place
   ------------------------------------------------------------
   No sender name is included anywhere; every message is warmly
   centered around Pallavi / Bestie.
   ============================================================ */
const SITE_CONFIG = {
  passcode: "2008", // 4-digit birthday passcode (change anytime!)
  passcodeHint: "Hint: Try a special year 💛",
  friendName: "Pallavi",
  label: "Bestie",
  imageBasePath: "./public/images/",

  /* Photo 1 — Used ONLY in the 3x3 Photo Puzzle (Page 5) */
  puzzlePhoto: "./public/images/memories/puzzle.jpg",

  /* Photos 2–6 — Used in the Bestie Photo Wall (Page 6) */
  memoryPhotos: [
    {
      src: "./public/images/memories/memory-1.jpg",
      title: "Cozy Classic",
      caption: "Honestly, you have this effortless kind of beauty that just stands out—not just how you look, but the whole warm vibe you carry everywhere.",
      date: "Favorite Frame",
      sticker: "✨",
      tilt: -4,
      objectPosition: "center center",
    },
    {
      src: "./public/images/memories/memory-2.jpg",
      title: "Pure Softness",
      caption: "That smile right there is pure magic. It lights up every single room and makes even the hardest days feel instantly lighter.",
      date: "Sweet Moment",
      sticker: "💗",
      tilt: 3,
      objectPosition: "center center",
    },
    {
      src: "./public/images/memories/memory-3.jpg",
      title: "Effortless Grace",
      caption: "Between that sweet smile and the softest, kindest heart you have, you're genuinely one of the rarest souls I've ever met.",
      date: "Bestie Glow",
      sticker: "🌼",
      tilt: -2.5,
      objectPosition: "center center",
    },
    {
      src: "./public/images/memories/memory-4.jpg",
      title: "Golden Gaze",
      caption: "Your eyes hold a kind of warmth that words can't really describe—soft, sparkling, and full of life. They say a thousand lovely things without a single word.",
      date: "Classic Vibe",
      sticker: "🌸",
      tilt: 4,
      objectPosition: "center center",
    },
    {
      src: "./public/images/memories/memory-5.jpg",
      title: "Peace & Vibes",
      caption: "And of course, my favourite crazy, unhinged, all-time partner in bakchodi! Please never change, never become boring, and keep being this brilliantly chaotic.",
      date: "Forever Favorite",
      sticker: "⭐",
      tilt: -3,
      objectPosition: "center center",
    },
  ],

  /* Entry Gate */
  doorScene: {
    title: "ENTER PASSCODE",
    subtitle: "Something special is waiting for you, Bestie",
    unlockedText: "The Anywhere Door is unlocked! Stepping inside...",
  },

  /* Page 1 — Home / Welcome */
  welcomeScene: {
    miniTag: "From the 4D Pocket with Love",
    headline: "Happy Birthday, Pallavi!",
    subline: "A little magical world made just for my favorite Bestie.",
    heroImage: "doraemon-new.jpg",
    ctaText: "Start the Surprise →",
  },

  /* Page 2 — Cake Cutting */
  cakeScene: {
    heading: "First things first — Make a wish!",
    subtitle: "Tap each candle or use the button below to blow them out.",
    blowButton: "Close your eyes & blow the candle",
    cutButton: "Cut the cake!",
    afterCutText: "Happy Birthday, Pallavi! Tap anywhere to continue",
  },

  /* Page 3 — Pop the 5 Balloons! */
  balloonReasons: [
    {
      no: "REASON NO. 1",
      title: "Your Effortless Smile",
      text: "You have this magical way of making everyone around you feel lighter the second you smile.",
      color: "#00A0E9",
      light: "#8EDBFF",
    },
    {
      no: "REASON NO. 2",
      title: "Always There, Always Real",
      text: "Through loud laughs and quiet days, you're the rarest kind of bestie—genuine, loyal, and steady.",
      color: "#F48FB1",
      light: "#FFD0E1",
    },
    {
      no: "REASON NO. 3",
      title: "Pure Main-Character Energy",
      text: "Somehow you turn simple moments—coffee runs, random chats, late laughs—into favorite memories.",
      color: "#FFD400",
      light: "#FFF3A8",
    },
    {
      no: "REASON NO. 4",
      title: "Your Kindest Heart",
      text: "You care deeply, cheer the loudest, and never forget the little details that matter most.",
      color: "#43C6AC",
      light: "#B4F2E5",
    },
    {
      no: "REASON NO. 5",
      title: "Simply Being You",
      text: "No gadget from the 4D Pocket could ever replace having a bestie as wonderful as you, Pallavi.",
      color: "#FF758F",
      light: "#FFCCD5",
    },
  ],

  /* Page 4 — Friendship Band */
  friendshipBand: {
    heading: "First, your friendship band.",
    text: "This one was made for you, Bestie. Tap the button to tie it on.",
    buttonText: "Tie it on",
    tiedMessage: "Tied with Love! No matter where the Anywhere Door leads, this bond stays golden. 💛",
    swatches: [
      { name: "Sky Blue", primary: "#00A0E9", secondary: "#7AD7FF", accent: "#FFD400" },
      { name: "Door Pink", primary: "#F48FB1", secondary: "#FFC4D8", accent: "#FFFFFF" },
      { name: "Bell Gold", primary: "#FFD400", secondary: "#FFF0A1", accent: "#E60012" },
      { name: "Collar Red", primary: "#E60012", secondary: "#FF8A93", accent: "#FFD400" },
      { name: "Mint Cloud", primary: "#39B89A", secondary: "#A7EBD8", accent: "#FFFFFF" },
    ],
  },

  /* Page 5 — Photo Puzzle */
  puzzleScene: {
    heading: "Put our favourite moment together.",
    subtitle: "Tap two pieces to swap them, or drag one where you want it.",
    solvedMessage: "Restored to perfection! Just like how you brighten every day, Bestie! ✨",
  },

  /* Page 6 — Bestie Photo Wall */
  memoriesScene: {
    bannerText: "BESTIE",
    galleryHeading: "My Favourite Pictures of You",
    galleryHint: "Tap a Polaroid to flip it, or swipe left/right to browse.",
  },

  /* Page 7 — Doraemon & Friends Wishes */
  wishesScene: {
    title: "Your Friends Have a Wish!",
    friends: [
      {
        name: "Doraemon",
        role: "The Future Cat",
        image: "doraemon-new.jpg",
        cropClass: "img-doraemon-center",
        accent: "#00A0E9",
        glow: "rgba(0, 160, 233, 0.34)",
        soft: "#E0F5FF",
        wish: "Happy Birthday, Pallavi! You truly have the kindest heart and the brightest energy—no gadget in my 4D Pocket could ever match the magic you bring into everyone's life. Stay amazing!",
        signoff: "— With 4D Pocket magic & a ringing golden bell 💙",
      },
      {
        name: "Dorami",
        role: "The Sweetest Helper",
        image: "Dorami.jpg",
        accent: "#F5A623",
        glow: "rgba(255, 212, 0, 0.40)",
        soft: "#FFF8D6",
        wish: "Happy Birthday, Pallavi! I admire how genuinely sweet, thoughtful, and radiant you always are. You make every day feel warmer just by being yourself!",
        signoff: "— Sparkling wishes & melonpan love 💛",
      },
      {
        name: "Nobita",
        role: "The Loyal Pal",
        image: "Nobita.jpg",
        accent: "#EAB308",
        glow: "rgba(242, 183, 5, 0.36)",
        soft: "#FFF7DB",
        wish: "Happy Birthday, Pallavi! You're the kind of friend everyone wishes they had—always supportive, fun, and real. Thank you for always bringing out the best in people!",
        signoff: "— Always grateful to know you! ✨",
      },
      {
        name: "Shizuka",
        role: "Kindness & Grace",
        image: "SIzuka.jpg",
        accent: "#EC6C9A",
        glow: "rgba(244, 143, 177, 0.42)",
        soft: "#FFE7F0",
        wish: "Happy Birthday, Pallavi! Your grace, warmth, and pure heart make you truly one of a kind. Wishing you all the happiness, calm, and love you so easily give to others!",
        signoff: "— Hugs, hearts & sweet melodies 💖",
      },
      {
        name: "Gian",
        role: "The Big-Hearted Boss",
        image: "Gian.png",
        accent: "#F26419",
        glow: "rgba(242, 100, 25, 0.34)",
        soft: "#FFE9DC",
        wish: "Happy Birthday, Pallavi! You've got real courage, loyalty, and main-character energy—and honestly, everyone respects how fiercely real and caring you are. Keep shining!",
        signoff: "— Respect to the birthday star! 🎤",
      },
      {
        name: "Suneo",
        role: "The Trendsetter",
        image: "Suneo.jpg",
        accent: "#2EAD67",
        glow: "rgba(46, 173, 103, 0.34)",
        soft: "#E0F7EA",
        wish: "Happy Birthday, Pallavi! No one else has your effortless vibe, charm, and unforgettable personality. You really make every single moment way cooler just by showing up!",
        signoff: "— Officially VIP approved 😎",
      },
      {
        name: "Dekisugi",
        role: "The Brightest Mind",
        image: "Dkisugi.jpg",
        accent: "#008B9A",
        glow: "rgba(0, 139, 154, 0.34)",
        soft: "#DCF5F7",
        wish: "Happy Birthday, Pallavi! Your brilliance, kindness, and the way you handle everything with so much grace are genuinely inspiring. Wishing you every success you deserve!",
        signoff: "— Here's to an extraordinary year 🌟",
      },
    ],
  },

  /* Paste your exact personal note here anytime (line breaks are preserved) */
  personalNote:
    "Happiest Birthday, Bestie! 🥹🤍\n\nI wish this day turns out to be the absolute best day for you, and I hope you get each and every single thing your heart wishes for. You deserve all the happiness and success in your life. Just like I always say—you are the best, and you deserve the best. So I truly pray ki tum hamesha khush raho… and why not, you are already Khushi! ✨\n\nYr, thank you for being the bestest person I’ve ever met, my bestest friend, and one of the closest people in my life—jiske saath bina kuch soche-samjhe I can say literally anything, and you still listen to all my meaningful and meaningless baatein with the exact same excitement. How do I even thank you for that, yr?\n\nThank you for always being there for me. Main itna gussa dilata hoon, uske baad bhi merko maaf karke hamesha kehti hai \"ur my cutu\" and hamesha ek aur chance de deti ho. You are genuinely the best person I have ever known. I don’t even know how—hum toh kabhi mile bhi nahi hain, aur phir bhi you understand me like no one else ever could.\n\nThank you, Bestie. I really hope we never lose this bond, because this is the purest and best bond we have. No matter yr kitni bhi fights karein hum aur kitna bhi tum gussa karo meri nonsense ki wajah se—we’re staying forever.\n\nI honestly can’t put everything I’m feeling into words right now, but I think you already know… because ifykyk. 🫂\n\nThank you, Pallavi, for always caring for me and for being the absolute best person in my life. Happy Birthday once again! 🥹🤍",

  /* Page 8 — Grand Finale & Dedicated Heartfelt Note */
  finaleScene: {
    headline: "A Special Note For You! 🤍",
    photo: "./public/images/memories/final-note.jpg",
    letterTitle: "A Little Note for My Bestie",
    letterSignoff: "Always cheering for you, happy birthday Pallavi! 🥹🤍",
    hugButtonText: "Send a virtual hug 🫂",
    hugResponse: "Hug received! Forever your partner in crime. 🥹🤍",
  },
};
