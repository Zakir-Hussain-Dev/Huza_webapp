/**
 * EDIT THIS FILE to personalise the website.
 * Put photos in public/images/memories/ and use paths like "images/memories/our-first-trip.jpg" (no leading slash).
 */
export type Memory = { src: string; date: string; caption: string };
export type Moment = { date: string; title: string; text: string };

export const birthday = {
  name: "Huzaifa Begum",
  date: "13 December 2026",
  envelopeLine: "Huzaifa, someone has a little surprise for you...",
  openButton: "Open Your Surprise ❤️",
  title: "Happy Birthday, Huzaifa Begum ❤️",
  subtitle: "To the one who makes my world more beautiful, every single day.",
  heroPhoto: "images/memories/hero-couple.jpg",
  foreverPhoto: "images/memories/forever-family.jpg",
  foreverLine: "If I could choose again, I would still choose you. Every single time.",
  signOff: "Forever yours, Zakir Hussain ❤️",
};

/** Section 3 – Polaroid gallery. Replace src, date and caption with real content. */
export const gallery: Memory[] = [
  {
    src: "images/memories/memory-01-red-bridal.jpg",
    date: "A timeless memory",
    caption: "In royal red, shining like always",
  },
  {
    src: "images/memories/memory-02-emerald-smile.jpg",
    date: "A favourite portrait",
    caption: "Grace in emerald green",
  },
  {
    src: "images/memories/memory-03-ivory-grace.jpg",
    date: "A quiet celebration",
    caption: "Elegance in every moment",
  },
  {
    src: "images/memories/memory-04-haldi-glow.jpg",
    date: "Golden hour",
    caption: "Warmth, colour, and a heart full of joy",
  },
  {
    src: "images/memories/memory-05-black-hijab.jpg",
    date: "Simple & timeless",
    caption: "Effortlessly beautiful, every single day",
  },
  {
    src: "images/memories/memory-06-family-candid.jpg",
    date: "Our little world",
    caption: "The three of us, my favourite place to be",
  },
];

/** Section 3 – vertical memory timeline (text only). */
export const memoryTimeline: Moment[] = [
  {
    date: "The Beginning",
    title: "The day everything changed",
    text: "From the very first moment you came into my life, ordinary days started feeling warmer, calmer, and full of meaning.",
  },
  {
    date: "Together",
    title: "Two hearts, one home",
    text: "Every laugh we shared, every quiet evening, and every photo we took became a piece of the life I always prayed for.",
  },
  {
    date: "Our Little Blessing",
    title: "Becoming a family",
    text: "Watching you step into motherhood with so much patience, grace, and love made me fall in love with you all over again.",
  },
  {
    date: "13 December 2026",
    title: "Celebrating you today",
    text: "Here is to your smile, your kindness, and every beautiful chapter still waiting for the three of us.",
  },
];

/** Section 4 – the letter. One string per paragraph. */
export const letter = {
  greeting: "My dear Huzaifa,",
  paragraphs: [
    "Happy birthday. I made this little corner of the internet so that you have somewhere to come back to whenever you want to remember us.",
    "Replace this paragraph with what you truly want to tell her. Mention the things only the two of you know.",
    "Replace this paragraph with a promise, a thank-you, or a simple sentence that sounds like you.",
  ],
  closing: "Always yours,",
  signature: "Zakir",
};

/** Section 5 – our story. Add as many entries as you like; they appear automatically. */
export const story: Memory[] = [
  {
    src: "images/memories/story-01-couple-sketch.jpg",
    date: "Chapter one",
    caption: "Two hearts sketched side by side.",
  },
  {
    src: "images/memories/story-02-together.jpg",
    date: "Always together",
    caption: "Every ordinary day feels special with you.",
  },
  {
    src: "images/memories/story-03-mother-and-baby.jpg",
    date: "Pure love",
    caption: "Watching you as a mother melts my heart every day.",
  },
  {
    src: "images/memories/story-04-father-and-baby.jpg",
    date: "Our greatest gift",
    caption: "The joy our little one brought into our home.",
  },
  {
    src: "images/memories/story-05-family-sketch.jpg",
    date: "Complete",
    caption: "Our little family, captured forever on paper.",
  },
  {
    src: "images/memories/story-06-little-star.jpg",
    date: "Brightest smile",
    caption: "The sweetest blessing we share together.",
  },
];

/** Section 6 – the gift. */
export const gift = {
  hint: "Tap the gift",
  title: "For you, Huzaifa",
  message: "Replace this with your special personal message from Zakir.",
};

/** Optional music. Put an mp3 in public/audio/ and set src, e.g. "audio/our-song.mp3". Never autoplays. */
export const music = { src: "audio/our-song.mp3", title: "Our song" };
