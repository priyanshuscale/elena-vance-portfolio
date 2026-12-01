// Centralized talent configuration — swap any client in under 5 minutes.
export const modelData = {
  identity: {
    name: 'ELENA VANCE',
    firstName: 'Elena',
    lastName: 'Vance',
    monogram: 'EV',
    role: 'Editorial & Commercial Model',
    statusPill: 'MUMBAI • MILAN • DUBAI — BOOKING NOW',
    tagline: 'Editorial Presence. Commercial Precision.',
    bioLead:
      'Represented across Mumbai, Milan, and Dubai, Elena Vance brings sculptural stillness to luxury print editorials and crisp commercial precision to global fashion campaigns.',
    bioBody:
      'Trained in classical movement and fluent on high-pressure runway and studio sets, her work bridges Parisian minimalism, Middle Eastern couture houses, and contemporary Indian luxury. Every frame is engineered for art directors, beauty houses, and casting teams seeking commanding silhouette control without excess.',
    heroPortrait:
      'https://images.pexels.com/photos/29886306/pexels-photo-29886306.jpeg?auto=compress&cs=tinysrgb&w=1800',
    heroPortraitAlt:
      'Elena Vance in a sculpted black off-shoulder silk bodice against deep charcoal studio lighting',
    heroObjectPosition: '50% 16%',
    aboutPortrait:
      'https://images.unsplash.com/photo-1632227628098-5631db622b8f?auto=format&fit=crop&w=1400&q=85',
    aboutPortraitAlt:
      'Black and white editorial portrait of Elena Vance with arms arched overhead',
  },

  representation: {
    directEmail: 'bookings@elenavance.com',
    motherAgency: {
      label: 'Mother Agency',
      name: 'Atrium Talent Management',
      cities: 'Mumbai • New Delhi',
      agent: 'Rhea Kapoor — Senior Booker',
      phone: '+91 22 4890 1120',
      email: 'rhea@atriumtalent.example',
    },
    international: {
      label: 'Europe & MENA Desk',
      name: 'Maison Aura Models',
      cities: 'Milan • Paris • Dubai',
      agent: 'Laurent Mercier — Direct Bookings',
      phone: '+39 02 8974 2210',
      email: 'bookings@elenavance.com',
    },
    socials: [
      { label: 'Instagram', handle: '@elenavance', href: 'https://instagram.com' },
      { label: 'Models.com', handle: 'Elena Vance', href: 'https://models.com' },
      { label: 'Direct Email', handle: 'bookings@elenavance.com', href: 'mailto:bookings@elenavance.com' },
    ],
  },

  quickStrip: [
    '178 CM • 5\'10"',
    'BUST 84',
    'WAIST 60',
    'HIPS 89',
    'SHOES EU 39.5',
  ],

  measurements: [
    { id: 'height', label: 'Height', cm: '178 CM', imperial: '5\' 10"' },
    { id: 'bust', label: 'Bust', cm: '84 CM', imperial: '33"' },
    { id: 'waist', label: 'Waist', cm: '60 CM', imperial: '23.5"' },
    { id: 'hips', label: 'Hips', cm: '89 CM', imperial: '35"' },
    { id: 'dress', label: 'Dress Size', cm: 'EU 34 / UK 6', imperial: 'US 2' },
    { id: 'shoes', label: 'Shoe Size', cm: 'EU 39.5', imperial: 'UK 6.5 / US 9' },
    { id: 'eyes', label: 'Eyes', cm: 'Dark Espresso', imperial: 'Dark Espresso' },
    { id: 'hair', label: 'Hair', cm: 'Deep Chestnut', imperial: 'Deep Chestnut' },
    { id: 'hairLength', label: 'Hair Length', cm: 'Waist-Length', imperial: 'Waist-Length' },
    { id: 'tattoos', label: 'Tattoos / Piercings', cm: 'Tattoos: None • Minimal Ear', imperial: 'Tattoos: None • Minimal Ear' },
    { id: 'travel', label: 'Passport & Travel', cm: 'Ready — Schengen / UAE / IN', imperial: 'Ready — Schengen / UAE / IN' },
  ],

  pressMarquee: [
    { name: 'VOGUE', style: 'serif' },
    { name: "HARPER'S BAZAAR", style: 'serif' },
    { name: 'ELLE', style: 'sans' },
    { name: "L'OFFICIEL", style: 'serif' },
    { name: 'ZARA STUDIO', style: 'sans' },
    { name: 'DIOR BEAUTY', style: 'serif' },
    { name: 'MANISH MALHOTRA', style: 'sans' },
    { name: 'SAINT LAURENT', style: 'sans' },
  ],

  categories: ['All', 'Editorial', 'Campaigns', 'Runway', 'Beauty'],

  portfolioItems: [
    {
      id: 'nocturne-silhouette',
      title: 'Nocturne Silhouette',
      category: 'Editorial',
      client: 'Vogue Italia',
      photographer: 'Matteo Bellini',
      stylist: 'Camille Laurent',
      location: 'Milan',
      year: '2026',
      image:
        'https://images.pexels.com/photos/29886306/pexels-photo-29886306.jpeg?auto=compress&cs=tinysrgb&w=1600',
      objectPosition: '50% 16%',
      aspect: 'tall',
    },
    {
      id: 'palazzo-tailoring',
      title: 'Palazzo Tailoring',
      category: 'Campaigns',
      client: 'Max Mara Autumn',
      photographer: 'Lorenzo Riva',
      stylist: 'Elena Conti',
      location: 'Rome',
      year: '2026',
      image:
        'https://images.pexels.com/photos/38290948/pexels-photo-38290948.jpeg?auto=compress&cs=tinysrgb&w=1600',
      objectPosition: '50% 18%',
      aspect: 'portrait',
    },
    {
      id: 'obsidian-lumiere',
      title: 'Obsidian Lumière',
      category: 'Beauty',
      client: 'Dior Beauty',
      photographer: 'Sébastien Clair',
      stylist: 'Nadia Moreau',
      location: 'Paris',
      year: '2026',
      image:
        'https://images.pexels.com/photos/22742255/pexels-photo-22742255/free-photo-of-model-in-strapless-black-top.jpeg?auto=compress&cs=tinysrgb&w=1600',
      objectPosition: '50% 18%',
      aspect: 'portrait',
    },
    {
      id: 'monolith-leather',
      title: 'Monolith Leather',
      category: 'Editorial',
      client: "Harper's Bazaar",
      photographer: 'Vikramaditya Sen',
      stylist: 'Anaita Shroff',
      location: 'AlUla',
      year: '2026',
      image:
        'https://images.unsplash.com/photo-1635488638891-691030b497cc?auto=format&fit=crop&w=1600&q=85',
      objectPosition: '50% 15%',
      aspect: 'tall',
    },
    {
      id: 'milan-finale',
      title: 'Milan FW26 Finale',
      category: 'Runway',
      client: 'Milan Fashion Week',
      photographer: 'Alessandro Moretti',
      stylist: 'House Atelier',
      location: 'Milan',
      year: '2026',
      image:
        'https://images.pexels.com/photos/16234533/pexels-photo-16234533.jpeg?auto=compress&cs=tinysrgb&w=1600',
      objectPosition: '50% 12%',
      aspect: 'portrait',
    },
    {
      id: 'desert-archway',
      title: 'Desert Archway',
      category: 'Campaigns',
      client: "L'Officiel Arabia",
      photographer: 'Tariq Al-Mansoor',
      stylist: 'Salma Darwish',
      location: 'Dubai',
      year: '2026',
      image:
        'https://images.pexels.com/photos/30376524/pexels-photo-30376524/free-photo-of-stylish-woman-in-dark-room-with-unique-decor.jpeg?auto=compress&cs=tinysrgb&w=1600',
      objectPosition: '50% 25%',
      aspect: 'portrait',
    },
    {
      id: 'gilded-gaze',
      title: 'Gilded Gaze',
      category: 'Beauty',
      client: 'YSL Beauté',
      photographer: 'Clara Vermeulen',
      stylist: 'Lucie Martin',
      location: 'Paris',
      year: '2025',
      image:
        'https://images.unsplash.com/photo-1788886989861-5f8c5868f587?auto=format&fit=crop&w=1600&q=85',
      objectPosition: '50% 20%',
      aspect: 'portrait',
    },
    {
      id: 'form-in-silver',
      title: 'Form in Silver',
      category: 'Editorial',
      client: 'Elle Editorial',
      photographer: 'Gabriella Marino',
      stylist: 'Sofia Ricci',
      location: 'Lake Como',
      year: '2025',
      image:
        'https://images.unsplash.com/photo-1632227628098-5631db622b8f?auto=format&fit=crop&w=1600&q=85',
      objectPosition: '50% 15%',
      aspect: 'tall',
    },
    {
      id: 'solstice-atelier',
      title: 'Solstice Atelier',
      category: 'Runway',
      client: 'Paris Couture Showcase',
      photographer: 'Henri Delacroix',
      stylist: 'Maison Direction',
      location: 'Paris',
      year: '2026',
      image:
        'https://images.pexels.com/photos/9509647/pexels-photo-9509647.jpeg?auto=compress&cs=tinysrgb&w=1600',
      objectPosition: '50% 22%',
      aspect: 'landscape',
    },
    {
      id: 'royal-heritage',
      title: 'Royal Heritage Couture',
      category: 'Campaigns',
      client: 'Manish Malhotra Bridal',
      photographer: 'Rohan Shrestha',
      stylist: 'Meera Kapoor',
      location: 'Mumbai',
      year: '2026',
      image:
        'https://images.pexels.com/photos/14806356/pexels-photo-14806356.jpeg?auto=compress&cs=tinysrgb&w=1600',
      objectPosition: '50% 15%',
      aspect: 'portrait',
    },
    {
      id: 'riviera-noir',
      title: 'Riviera Noir',
      category: 'Editorial',
      client: 'Zara Studio Collection',
      photographer: 'Marcello Rossi',
      stylist: 'Beatrice Longo',
      location: 'Portofino',
      year: '2025',
      image:
        'https://images.pexels.com/photos/27902336/pexels-photo-27902336/free-photo-of-fashion-editorial-portrait.jpeg?auto=compress&cs=tinysrgb&w=1600',
      objectPosition: '50% 15%',
      aspect: 'portrait',
    },
    {
      id: 'chiaroscuro-study',
      title: 'Chiaroscuro Study',
      category: 'Beauty',
      client: 'Armani Luminous Silk',
      photographer: 'Dario Pellegrini',
      stylist: 'Giulia Ferri',
      location: 'Milan',
      year: '2026',
      image:
        'https://images.pexels.com/photos/34921744/pexels-photo-34921744.jpeg?auto=compress&cs=tinysrgb&w=1600',
      objectPosition: '50% 16%',
      aspect: 'portrait',
    },
  ],

  // Asymmetric 2D Parallax Lookbook (Warm Parchment Editorial Spread)
  lookbookLeftColumn: [
    {
      id: 'lb-1',
      title: 'Sculptural Monochrome',
      publication: 'Vogue Italia',
      photographer: 'Matteo Bellini',
      year: '2026',
      ratio: 'aspect-[3/4]',
      image:
        'https://images.unsplash.com/photo-1722252267018-925ea550a13b?auto=format&fit=crop&w=1400&q=85',
      objectPosition: '50% 14%',
    },
    {
      id: 'lb-3',
      title: 'Monolith Leather',
      publication: "Harper's Bazaar",
      photographer: 'Vikramaditya Sen',
      year: '2026',
      ratio: 'aspect-[4/5]',
      image:
        'https://images.unsplash.com/photo-1635488638891-691030b497cc?auto=format&fit=crop&w=1600&q=85',
      objectPosition: '50% 15%',
    },
    {
      id: 'lb-5',
      title: 'Oversized Architecture',
      publication: 'Zara Studio',
      photographer: 'Marcello Rossi',
      year: '2025',
      ratio: 'aspect-[3/4]',
      image:
        'https://images.unsplash.com/photo-1762343249415-1a1863fe98ff?auto=format&fit=crop&w=1400&q=85',
      objectPosition: '50% 15%',
    },
  ],
  lookbookRightColumn: [
    {
      id: 'lb-2',
      title: 'Crimson Tailoring',
      publication: 'Max Mara Milano',
      photographer: 'Lorenzo Riva',
      year: '2026',
      ratio: 'aspect-[4/5]',
      image:
        'https://images.pexels.com/photos/38290948/pexels-photo-38290948.jpeg?auto=compress&cs=tinysrgb&w=1600',
      objectPosition: '50% 16%',
    },
    {
      id: 'lb-4',
      title: 'Evening Shadow Study',
      publication: 'Saint Laurent Capsule',
      photographer: 'Sébastien Clair',
      year: '2026',
      ratio: 'aspect-[3/4]',
      image:
        'https://images.unsplash.com/photo-1768386773947-c6340a7c498f?auto=format&fit=crop&w=1400&q=85',
      objectPosition: '50% 25%',
    },
    {
      id: 'lb-6',
      title: 'Noir Evening Column',
      publication: 'Elle India',
      photographer: 'Dario Pellegrini',
      year: '2025',
      ratio: 'aspect-[4/5]',
      image:
        'https://images.pexels.com/photos/1655841/pexels-photo-1655841.jpeg?auto=compress&cs=tinysrgb&w=1400',
      objectPosition: '50% 15%',
    },
  ],

  // Horizontal Scroll-Pinned Campaigns (5 Signature Luxury Campaigns)
  signatureCampaigns: [
    {
      index: '01',
      season: 'AUTUMN / WINTER 2026',
      brand: 'SAINT LAURENT RIVE DROITE',
      title: 'Midnight Tailoring',
      location: 'Paris • Place Vendôme',
      creativeDirector: 'Dir. Camille Laurent',
      summary:
        'Monochrome studio plates sculpted with stark rim lighting and structured wool silhouettes.',
      image:
        'https://images.pexels.com/photos/29886306/pexels-photo-29886306.jpeg?auto=compress&cs=tinysrgb&w=1600',
      objectPosition: '50% 16%',
    },
    {
      index: '02',
      season: 'RESORT COUTURE 2026',
      brand: 'MAX MARA MILANO',
      title: 'Roman Stone & Cashmere',
      location: 'Rome • Palazzo della Civiltà',
      creativeDirector: 'Dir. Lorenzo Riva',
      summary:
        'Architectural outerwear campaign captured on large-format medium film across travertine colonnades.',
      image:
        'https://images.pexels.com/photos/38290948/pexels-photo-38290948.jpeg?auto=compress&cs=tinysrgb&w=1600',
      objectPosition: '50% 16%',
    },
    {
      index: '03',
      season: 'HAUTE BEAUTÉ 2026',
      brand: 'DIOR BEAUTY',
      title: 'Obsidian Lumière',
      location: 'Paris • Studio Marceau',
      creativeDirector: 'Dir. Sébastien Clair',
      summary:
        'Macro skin luminosity and metallic eye pigment study created for global flagship beauty counters.',
      image:
        'https://images.unsplash.com/photo-1788886989861-5f8c5868f587?auto=format&fit=crop&w=1600&q=85',
      objectPosition: '50% 20%',
    },
    {
      index: '04',
      season: 'BRIDAL COUTURE 2026',
      brand: 'MANISH MALHOTRA',
      title: 'Imperial Zardozi',
      location: 'Mumbai • Taj Mahal Palace',
      creativeDirector: 'Dir. Rohan Shrestha',
      summary:
        'Hand-embroidered heritage couture and diamond uncut polki jewellery featured across South Asia.',
      image:
        'https://images.pexels.com/photos/14806356/pexels-photo-14806356.jpeg?auto=compress&cs=tinysrgb&w=1600',
      objectPosition: '50% 14%',
    },
    {
      index: '05',
      season: 'RUNWAY SHOWCASE 2026',
      brand: 'PARIS COUTURE WEEK',
      title: 'Amber Runway Finale',
      location: 'Paris • Palais de Tokyo',
      creativeDirector: 'Dir. Henri Delacroix',
      summary:
        'Opening and closing catwalk appearance bathed in warm amber architectural floodlights.',
      image:
        'https://images.pexels.com/photos/28587831/pexels-photo-28587831.jpeg?auto=compress&cs=tinysrgb&w=1600',
      objectPosition: '50% 45%',
    },
  ],

  // Unretouched Digitals / Polaroids (Warm Parchment Theme)
  digitalsUpdatedAt: 'Updated Nov 2026',
  digitals: [
    {
      id: 'dig-1',
      code: '01 / HEADSHOT',
      title: 'Front Natural Light',
      note: 'Zero retouch • Minimal skincare • Daylight studio',
      image:
        'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=85',
      objectPosition: '50% 15%',
    },
    {
      id: 'dig-2',
      code: '02 / THREE-QUARTER',
      title: 'Three-Quarter Posture',
      note: 'Neutral studio grey • Fitted tank & tailored trouser',
      image:
        'https://images.pexels.com/photos/19122998/pexels-photo-19122998.jpeg?auto=compress&cs=tinysrgb&w=1200',
      objectPosition: '50% 15%',
    },
    {
      id: 'dig-3',
      code: '03 / PROFILE',
      title: 'Left Profile Study',
      note: 'Natural jawline & posture • Unedited raw frame',
      image:
        'https://images.pexels.com/photos/32593785/pexels-photo-32593785.jpeg?auto=compress&cs=tinysrgb&w=1200',
      objectPosition: '50% 18%',
    },
    {
      id: 'dig-4',
      code: '04 / FULL LENGTH',
      title: 'Full Silhouette Cast',
      note: 'Black bodysuit • Barefoot / heels casting standard',
      image:
        'https://images.pexels.com/photos/28986642/pexels-photo-28986642/free-photo-of-elegant-woman-posing-in-black-leotard.jpeg?auto=compress&cs=tinysrgb&w=1200',
      objectPosition: '50% 12%',
    },
    {
      id: 'dig-5',
      code: '05 / STUDIO SILHOUETTE',
      title: 'Evening Form Digital',
      note: 'Black fitted column • Full posture proportion check',
      image:
        'https://images.unsplash.com/photo-1784139021751-b70559d989a4?auto=format&fit=crop&w=1200&q=85',
      objectPosition: '50% 12%',
    },
    {
      id: 'dig-6',
      code: '06 / CLEAN CLOSE-UP',
      title: 'Over-Shoulder Hair Check',
      note: 'Natural movement • Hair density & length check',
      image:
        'https://images.pexels.com/photos/1146504/pexels-photo-1146504.jpeg?auto=compress&cs=tinysrgb&w=1200',
      objectPosition: '50% 16%',
    },
  ],

  compCardBackPhotos: [
    {
      caption: 'Editorial • Vogue Italia',
      image:
        'https://images.unsplash.com/photo-1632227628098-5631db622b8f?auto=format&fit=crop&w=1600&q=85',
    },
    {
      caption: 'Campaign • Max Mara',
      image:
        'https://images.pexels.com/photos/38290948/pexels-photo-38290948.jpeg?auto=compress&cs=tinysrgb&w=1600',
    },
    {
      caption: 'Beauty • Dior Lumière',
      image:
        'https://images.pexels.com/photos/22742255/pexels-photo-22742255/free-photo-of-model-in-strapless-black-top.jpeg?auto=compress&cs=tinysrgb&w=1600',
    },
    {
      caption: 'Digital • Casting Full',
      image:
        'https://images.pexels.com/photos/28986642/pexels-photo-28986642/free-photo-of-elegant-woman-posing-in-black-leotard.jpeg?auto=compress&cs=tinysrgb&w=1200',
    },
  ],

  credits: [
    {
      year: '2026',
      brand: 'Vogue Italia',
      category: 'Editorial Cover Story',
      location: 'Milan',
      preview:
        'https://images.pexels.com/photos/29886306/pexels-photo-29886306.jpeg?auto=compress&cs=tinysrgb&w=1600',
    },
    {
      year: '2026',
      brand: 'Dior Beauty',
      category: 'Global Skincare & Eye Campaign',
      location: 'Paris',
      preview:
        'https://images.pexels.com/photos/22742255/pexels-photo-22742255/free-photo-of-model-in-strapless-black-top.jpeg?auto=compress&cs=tinysrgb&w=1600',
    },
    {
      year: '2026',
      brand: 'Manish Malhotra',
      category: 'Bridal Couture Film & Print',
      location: 'Mumbai',
      preview:
        'https://images.pexels.com/photos/14806356/pexels-photo-14806356.jpeg?auto=compress&cs=tinysrgb&w=1600',
    },
    {
      year: '2026',
      brand: 'Milan Fashion Week',
      category: 'Ready-to-Wear Runway Walk',
      location: 'Milan',
      preview:
        'https://images.pexels.com/photos/16234533/pexels-photo-16234533.jpeg?auto=compress&cs=tinysrgb&w=1600',
    },
    {
      year: '2026',
      brand: "L'Officiel Arabia",
      category: 'Architectural Desert Spread',
      location: 'Dubai',
      preview:
        'https://images.pexels.com/photos/30376524/pexels-photo-30376524/free-photo-of-stylish-woman-in-dark-room-with-unique-decor.jpeg?auto=compress&cs=tinysrgb&w=1600',
    },
    {
      year: '2025',
      brand: "Harper's Bazaar",
      category: 'Outerwear & Minimalist Issue',
      location: 'AlUla',
      preview:
        'https://images.unsplash.com/photo-1635488638891-691030b497cc?auto=format&fit=crop&w=1600&q=85',
    },
    {
      year: '2025',
      brand: 'Zara Studio',
      category: 'Limited Edition Lookbook',
      location: 'Portofino',
      preview:
        'https://images.pexels.com/photos/27902336/pexels-photo-27902336/free-photo-of-fashion-editorial-portrait.jpeg?auto=compress&cs=tinysrgb&w=1600',
    },
    {
      year: '2025',
      brand: 'Elle India',
      category: 'Monochrome Movement Feature',
      location: 'Mumbai',
      preview:
        'https://images.unsplash.com/photo-1632227628098-5631db622b8f?auto=format&fit=crop&w=1600&q=85',
    },
  ],

  shootTypes: [
    'Editorial',
    'Commercial Campaign',
    'Runway / Show',
    'Lookbook / E-Comm',
    'Brand Ambassadorship',
  ],
};
