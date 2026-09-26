/** Central editable copy — Vivacious Event Planner (cute pink theme) */

export const brand = {
  name: "Vivacious Event Planner",
  shortName: "Vivacious",
  tagline: "Cute celebrations, beautifully planned",
  storyLine: "From soft florals to disco nights — we dress every moment in magic",
  city: "Lahore",
  country: "Pakistan & Canada",
} as const;

export const contact = {
  phone: "+92 324 4449 229",
  phoneTel: "+923244449229",
  whatsapp: "923244449229",
  whatsappMessage:
    "Hello! I'd love to plan a cute celebration with Vivacious Event Planner 💕",
  email: "contact@vivaciouseventplanner.com",
  address: "#86 Main Boulevard, Sami Town, Lahore",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d1089.8394598568673!2d74.4092477726771!3d31.56719400477121!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2s!4v1769942931213!5m2!1sen!2s",
  social: {
    facebook: "https://www.facebook.com/share/14VBVZJpUF7/?mibextid=wwXIfr",
    instagram:
      "https://www.instagram.com/vivaciouseventplanner?igsh=NmFqa2Rtd3NzaHJn",
  },
} as const;

export const navLinks = [
  { href: "/#hero", label: "Home" },
  { href: "/#decor", label: "Decor" },
  { href: "/#nikkah", label: "Nikkah" },
  { href: "/#disco", label: "Lights" },
  { href: "/#services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "https://wa.me/923244449229?text=Hello!%20I'd%20love%20to%20plan%20a%20cute%20celebration%20with%20Vivacious%20Event%20Planner%20%F0%9F%92%95", label: "Book" },
] as const;

export const hero = {
  headline: "Your dream event, dressed in pink magic",
  support:
    "Mehndi · Nikkah · Birthdays · Parties — soft florals, sparkly lights, and a stage that feels like a fairytale.",
  ctaPrimary: {
    label: "Plan my event",
    href: "https://wa.me/923244449229?text=Hello!%20I'd%20love%20to%20plan%20a%20cute%20celebration%20with%20Vivacious%20Event%20Planner%20%F0%9F%92%95",
  },
  ctaSecondary: { label: "See the vibe", href: "/#decor" },
} as const;

export const decorCategories = [
  {
    id: "florals",
    title: "Florals",
    line: "Arches, roses, and tables that bloom with the couple.",
    film: "/images/gallery/wide-floral-cascade.jpg",
    types: [
      { id: "arches", label: "Floral arches", image: "/images/gallery/wide-nikkah-arch.jpg" },
      { id: "walls", label: "Rose walls", image: "/images/gallery/wide-floral-cascade.jpg" },
      { id: "centers", label: "Table blooms", image: "/images/gallery/red-rose-centerpiece.jpg" },
    ],
  },
  {
    id: "balloons",
    title: "Balloons",
    line: "Foil props, pastel clusters, and a rain of colour.",
    film: "/images/gallery/event-birthday.webp",
    types: [
      { id: "foil", label: "Themed foil", image: "/images/gallery/event-birthday.webp" },
      { id: "clusters", label: "Balloon clusters", image: "/images/decor/balloons.jpg" },
      { id: "confetti", label: "Confetti rain", image: "/images/decor/confetti.jpg" },
    ],
  },
  {
    id: "stage",
    title: "Stage & drapes",
    line: "Mandaps, silk, and seats dressed like a film set.",
    film: "/images/gallery/wide-baat-pakki.jpg",
    types: [
      { id: "canopy", label: "Floral canopy", image: "/images/gallery/wide-baat-pakki.jpg" },
      { id: "drapes", label: "Silk drapes", image: "/images/gallery/wide-lounge.jpg" },
      { id: "seats", label: "Royal seating", image: "/images/gallery/red-stage-reception.jpg" },
    ],
  },
  {
    id: "lights",
    title: "Lights & glow",
    line: "Fairy strings, brass lanterns, and candlelit hush.",
    film: "/images/gallery/wide-proposal.jpg",
    types: [
      { id: "fairy", label: "Fairy lights", image: "/images/gallery/wide-proposal.jpg" },
      { id: "lanterns", label: "Lantern glow", image: "/images/gallery/wide-entrance.jpg" },
      { id: "chandeliers", label: "Crystal glow", image: "/images/gallery/wide-night-reception.jpg" },
    ],
  },
  {
    id: "lounge",
    title: "Lounge & tables",
    line: "Floor majlis, banquet rows, and a ceiling that sparkles.",
    film: "/images/gallery/wide-dining-canopy.jpg",
    types: [
      { id: "majlis", label: "Lounge seating", image: "/images/gallery/wide-lounge.jpg" },
      { id: "banquet", label: "Banquet tables", image: "/images/gallery/wide-garden-table.jpg" },
      { id: "ceiling", label: "Ceiling install", image: "/images/gallery/wide-dining-canopy.jpg" },
    ],
  },
] as const;

export const nikkahStages = [
  {
    id: "base",
    title: "Stage floor",
    body: "Soft carpet & petal path for the walk-in.",
  },
  {
    id: "arch",
    title: "Floral arch",
    body: "Blush roses & baby's breath framing the couple.",
  },
  {
    id: "mandap",
    title: "Mandap pillars",
    body: "Draped fabric pillars with fairy lights.",
  },
  {
    id: "seats",
    title: "Bride & groom seats",
    body: "Throne chairs dressed in cream & pink silk.",
  },
  {
    id: "lights",
    title: "Warm stage glow",
    body: "Soft spotlights so every vow sparkles on film.",
  },
] as const;

export const discoBeats = [
  { id: "ball", title: "Disco ball", body: "Mirror sparkles across the dance floor." },
  { id: "beams", title: "Party beams", body: "Pink & lilac light washes on cue." },
  { id: "fog", title: "Soft fog", body: "Dreamy haze for the first dance." },
  { id: "dj", title: "DJ booth glow", body: "Neon-kissed booth that feels Instagram-ready." },
] as const;

export const services = [
  {
    id: "mehndi",
    title: "Mehndi nights",
    body: "Colorful floors, dhol beats, and yellow-pink decor that dances with you.",
    image: "/images/gallery/mehndi-marigold.jpg",
  },
  {
    id: "nikkah",
    title: "Nikkah ceremony",
    body: "Graceful stage, floral arch, and a sacred vibe full of soft light.",
    image: "/images/gallery/wide-nikkah-arch.jpg",
  },
  {
    id: "birthday",
    title: "Birthday parties",
    body: "Themes, balloons, cake moments — cute from invite to last selfie.",
    image: "/images/gallery/event-birthday.webp",
  },
  {
    id: "walima",
    title: "Walima & receptions",
    body: "Grand tablescapes, candlelit glow, and guest flow that feels effortless.",
    image: "/images/gallery/wide-night-reception.jpg",
  },
  {
    id: "corporate",
    title: "Corporate soirées",
    body: "Elegant branding moments without losing the celebration sparkle.",
    image: "/images/gallery/wide-dining-canopy.jpg",
  },
  {
    id: "decor",
    title: "Decor & production",
    body: "Florals, lights, stage, and every pretty object your moodboard dreams of.",
    image: "/images/gallery/wide-floral-cascade.jpg",
  },
] as const;

export const stats = [
  { value: 180, suffix: "+", label: "Events planned" },
  { value: 42000, suffix: "+", label: "Happy guests" },
  { value: 12, suffix: "", label: "Cities" },
  { value: 5, suffix: "★", label: "Love rating" },
] as const;

export const processSteps = [
  { id: "chat", title: "Sweet chat", body: "Tell us your dream colors, guest count & vibe." },
  { id: "mood", title: "Moodboard", body: "We sketch florals, lights, stage & little details." },
  { id: "build", title: "Build day", body: "Decor objects assemble — stage, balloons, glow." },
  { id: "party", title: "Party time", body: "You enjoy; we run cues, lights & guest flow." },
  { id: "memories", title: "Memories", body: "Photos, thank-yous, and leftover magic packed with care." },
] as const;

export const portfolio = [
  {
    title: "Grand entrance",
    place: "Evening reception",
    image: "/images/gallery/grand-entrance-arch.jpg",
  },
  {
    title: "Marigold Mehndi",
    place: "Home ceremony",
    image: "/images/gallery/mehndi-marigold.jpg",
  },
  {
    title: "Blush Nikkah",
    place: "Garden lawn",
    image: "/images/gallery/floral-arch-nikkah.jpg",
  },
  {
    title: "Baat Pakki night",
    place: "Indoor stage",
    image: "/images/gallery/baat-pakki-stage.jpg",
  },
  {
    title: "Will you marry me",
    place: "Twilight proposal",
    image: "/images/gallery/proposal-marry-me.jpg",
  },
  {
    title: "Night reception",
    place: "Outdoor dining",
    image: "/images/gallery/night-reception-tables.jpg",
  },
  {
    title: "Candle walima",
    place: "Outdoor canopy",
    image: "/images/gallery/outdoor-dining-canopy.jpg",
  },
  {
    title: "Mauve lounge",
    place: "Garden soirée",
    image: "/images/gallery/outdoor-lounge-drapes.jpg",
  },
  {
    title: "Floral cascade",
    place: "Indoor venue",
    image: "/images/gallery/floral-pillar-cascade.jpg",
  },
  {
    title: "Red stage glow",
    place: "Reception stage",
    image: "/images/gallery/red-stage-reception.jpg",
  },
  {
    title: "Rose centerpiece",
    place: "Table detail",
    image: "/images/gallery/red-rose-centerpiece.jpg",
  },
  {
    title: "Garden tables",
    place: "Lawn dinner",
    image: "/images/gallery/garden-table-candelabra.jpg",
  },
] as const;

export const testimonials = [
  {
    quote:
      "Our Nikkah stage looked like a dream — florals, soft lights, and every detail so cute we cried happy tears.",
    name: "Ayesha & Hamza",
    role: "Nikkah couple",
  },
  {
    quote:
      "Birthday decor was pastel perfection. Balloons, cake table, disco lights — guests couldn't stop taking pics!",
    name: "Sana M.",
    role: "Birthday host",
  },
  {
    quote:
      "From Mehndi dhol to reception disco, Vivacious made everything feel pretty, calm, and totally us.",
    name: "Omar & Hira",
    role: "Wedding clients",
  },
] as const;

export const packages = {
  eventTypes: [
    { id: "mehndi", label: "Mehndi", base: 180000 },
    { id: "nikkah", label: "Nikkah", base: 220000 },
    { id: "birthday", label: "Birthday party", base: 95000 },
    { id: "walima", label: "Walima / reception", base: 280000 },
    { id: "corporate", label: "Corporate", base: 250000 },
    { id: "custom", label: "Custom cute event", base: null },
  ],
  guestTiers: [
    { id: "50", label: "Up to 50", multiplier: 1 },
    { id: "100", label: "51–100", multiplier: 1.35 },
    { id: "200", label: "101–200", multiplier: 1.75 },
    { id: "350", label: "201–350", multiplier: 2.2 },
    { id: "500+", label: "350+", multiplier: null },
  ],
  extras: [
    { id: "florals", label: "Premium florals", price: 45000 },
    { id: "lights", label: "Disco & fairy lights", price: 55000 },
    { id: "photography", label: "Photo & film", price: 65000 },
    { id: "coordination", label: "Day-of coordination", price: 35000 },
  ],
  currency: "PKR",
  contactThreshold: 500000,
} as const;

export const about = {
  headline: "We make celebrations look as cute as they feel",
  body: "Vivacious Event Planner is a Lahore-based team obsessed with pretty details — florals, lighting, stages, and guest-ready moments. From intimate Nikkah to sparkly parties, we plan with love and deliver with calm.",
  image: "/images/gallery/wide-entrance.jpg",
  leadership: [
    {
      name: "Decor dreams",
      role: "Creative lead",
      bio: "Moodboards, florals, and every floating pretty object.",
      image: "/images/gallery/wide-floral-cascade.jpg",
    },
    {
      name: "Stage & lights",
      role: "Production lead",
      bio: "Nikkah stages, disco cues, and night-of glow.",
      image: "/images/gallery/red-stage-reception.jpg",
    },
    {
      name: "Guest care",
      role: "Experience manager",
      bio: "Sweet communication from first chat to last thank-you.",
      image: "/images/gallery/wide-garden-table.jpg",
    },
  ],
} as const;

export const galleryImages = [
  { src: "/images/gallery/grand-entrance-arch.jpg", alt: "Entrance", caption: "Grand walk-in" },
  { src: "/images/gallery/mehndi-marigold.jpg", alt: "Mehndi", caption: "Marigold Mehndi" },
  { src: "/images/gallery/floral-arch-nikkah.jpg", alt: "Nikkah", caption: "Garden Nikkah arch" },
  { src: "/images/gallery/baat-pakki-stage.jpg", alt: "Baat Pakki", caption: "Baat Pakki stage" },
  { src: "/images/gallery/proposal-marry-me.jpg", alt: "Proposal", caption: "Twilight proposal" },
  { src: "/images/gallery/night-reception-tables.jpg", alt: "Reception", caption: "Night reception" },
  { src: "/images/gallery/outdoor-dining-canopy.jpg", alt: "Dining", caption: "Canopy dining" },
  { src: "/images/gallery/outdoor-lounge-drapes.jpg", alt: "Lounge", caption: "Mauve lounge" },
  { src: "/images/gallery/floral-pillar-cascade.jpg", alt: "Florals", caption: "Floral cascade" },
  { src: "/images/gallery/red-stage-reception.jpg", alt: "Stage", caption: "Red stage glow" },
  { src: "/images/gallery/red-rose-centerpiece.jpg", alt: "Centerpiece", caption: "Rose centerpiece" },
  { src: "/images/gallery/garden-table-candelabra.jpg", alt: "Tables", caption: "Garden tables" },
  { src: "/images/gallery/event-birthday.webp", alt: "Birthday", caption: "Birthday cute" },
] as const;

export const footer = {
  blurb:
    "Cute event planning in Lahore — Mehndi, Nikkah, birthdays, and sparkly parties with pink-cream magic.",
  copyright: `© ${new Date().getFullYear()} Vivacious Event Planner. Made with love in Lahore.`,
} as const;
