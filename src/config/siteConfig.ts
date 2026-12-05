/**
 * ============================================================================
 * SONALUME CENTRALIZED EDITABLE STOREFRONT CONFIGURATION
 * ============================================================================
 * Edit any text, price, product image path, colour swatch, specification,
 * social media URL, testimonial, FAQ, or contact detail in this single file.
 *
 * Visitors/presenters can also adjust fields live using the "Edit Site Content"
 * drawer accessible from the footer, and export or reset their changes anytime.
 * ============================================================================
 */

export interface ProductColorVariant {
  id: string;
  name: string;
  swatchHex: string;
  image: string;
  alt: string;
  finishNote: string;
}

export interface ProductSpecification {
  id: string;
  label: string;
  value: string;
}

export interface ProductGalleryImage {
  id: string;
  label: string;
  image: string;
  alt: string;
}

export interface ThreeInOnePillar {
  id: 'speaker' | 'whitenoise' | 'lamp';
  number: string;
  title: string;
  summary: string;
  detail: string;
}

export interface WhyChooseReason {
  id: string;
  title: string;
  description: string;
}

export interface CustomerReview {
  id: string;
  name: string;
  role: string;
  rating: number;
  quote: string;
  avatarInitials: string;
  avatarBg: string;
  isSampleLabel?: string;
}

export interface SocialLink {
  platform: 'instagram' | 'tiktok' | 'facebook' | 'pinterest';
  label: string;
  handle: string;
  url: string;
}

export interface GalleryPost {
  id: string;
  image: string;
  alt: string;
  caption: string;
  handle: string;
}

export interface GalleryVideo {
  id: string;
  title: string;
  subtitle: string;
  src: string;
  poster?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SdgGoalItem {
  id: string;
  code: 'SDG 3' | 'SDG 7' | 'SDG 9' | 'SDG 11';
  title: string;
  relevance: 'Very High' | 'High' | 'Moderate';
  contribution: string;
  features: string[];
}

export interface SiteConfig {
  brand: {
    name: string;
    slogan: string;
    shortDescription: string;
    copyright: string;
  };
  promoBanner: {
    enabled: boolean;
    text: string;
    linkLabel: string;
    linkHref: string;
  };
  hero: {
    kicker: string;
    headline: string;
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    heroImage: string;
    heroImageAlt: string;
  };
  about: {
    kicker: string;
    heading: string;
    description: string;
    pillars: ThreeInOnePillar[];
  };
  product: {
    id: string;
    kicker: string;
    name: string;
    tagline: string;
    price: number;
    currencySymbol: string;
    shippingFee: number;
    freeShippingThreshold: number;
    availabilityLabel: string;
    ratingAverage: string;
    reviewCountText: string;
    description: string;
    colors: ProductColorVariant[];
    extraImages: ProductGalleryImage[];
    benefits: string[];
    engraving: {
      enabled: boolean;
      title: string;
      freeLabel: string;
      placeholder: string;
      maxLength: number;
      helperText: string;
    };
    specificationsNote: string;
    specifications: ProductSpecification[];
  };
  whyChoose: {
    kicker: string;
    heading: string;
    description: string;
    problemTitle: string;
    problemPoints: string[];
    solutionTitle: string;
    solutionSummary: string;
    comparisonHeading: string;
    comparisonRows: {
      feature: string;
      sonalume: string;
      separate: string;
    }[];
    reasons: WhyChooseReason[];
  };
  reviews: {
    kicker: string;
    heading: string;
    description: string;
    sampleNotice?: string;
    items: CustomerReview[];
  };
  social: {
    kicker: string;
    heading: string;
    description: string;
    followHeading: string;
    links: SocialLink[];
    videos: GalleryVideo[];
    gallery: GalleryPost[];
  };
  sustainability: {
    kicker: string;
    heading: string;
    description: string;
    summaryNote: string;
    goals: SdgGoalItem[];
  };
  contact: {
    kicker: string;
    heading: string;
    description: string;
    email: string;
    whatsappNumber: string;
    whatsappLabel: string;
    whatsappPrefill: string;
    responseNote: string;
    faqHeading: string;
    faqs: FaqItem[];
  };
  footer: {
    newsletterHeading: string;
    newsletterDescription: string;
    supportLinks: { label: string; href: string }[];
  };
}

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  brand: {
    name: 'SONALUME',
    slogan: 'Where Sound Meets Light · Sound Better. Sleep Better. Live Brighter.',
    shortDescription:
      'SONALUME — ECLIPSE Edition combines a powerful Bluetooth speaker, built-in white noise machine, and colour-changing night light in one screen-free bedside companion.',
    copyright: '© 2026 SONALUME — ECLIPSE Edition. All rights reserved.',
  },

  promoBanner: {
    enabled: true,
    text: 'Early Bird Price RM 99.90 · Complimentary Name Engraving · Free shipping above RM 150',
    linkLabel: 'Order ECLIPSE',
    linkHref: '#shop',
  },

  hero: {
    kicker: 'Sound Better. Sleep Better. Live Brighter.',
    headline: 'More Than a Speaker. Your Everyday Comfort Companion.',
    intro:
      'SONALUME unites a wireless Bluetooth speaker, a built-in white noise machine, and a soft ambient bedside lamp—crafted to bring calm, clarity, and warmth to your personal space.',
    primaryCta: 'Shop Now',
    secondaryCta: 'Discover SONALUME',
    heroImage: '/src/assets/images/hero_sonalume_bedside_1796302553039.jpg',
    heroImageAlt: 'SONALUME ECLIPSE 3-in-1 bedside speaker and warm amber lamp resting on an oak nightstand',
  },

  about: {
    kicker: 'SONALUME — ECLIPSE Edition · 3-in-1 Interactive Experience',
    heading: 'Three bedtime essentials, unified into one calm touch.',
    description:
      'Test our built-in white noise profiles and ambient light colour modes live—completely screen-free and distraction-free.',
    pillars: [
      {
        id: 'speaker',
        number: '01',
        title: 'Bluetooth Speaker',
        summary: 'Stream music, podcasts, and audiobooks wirelessly with rich bedside clarity.',
        detail:
          'Connect seamlessly whenever you want your own playlists, or leave your phone outside the bedroom and switch straight to built-in sleep audio.',
      },
      {
        id: 'whitenoise',
        number: '02',
        title: 'Built-in White Noise',
        summary: '4 preview tracks online · 20 built-in soundscapes in total—zero notifications.',
        detail:
          'Preview Heavy Rain, Ocean Waves, Cooling Fan, and Forest Ambience right here. SONALUME — ECLIPSE includes 20 calming soundscapes in total—purchase to unlock all 16 additional tracks with a 30, 60, or 90-minute auto-off timer.',
      },
      {
        id: 'lamp',
        number: '03',
        title: 'Ambient Night Light',
        summary: 'Available in 7 ambient lighting colours with soft eye-care glow.',
        detail:
          'Cool-to-the-touch LED illumination available in 7 soothing colours—transition effortlessly from crisp reading brightness to gentle warm sleep light.',
      },
    ],
  },

  product: {
    id: 'sonalume-eclipse',
    kicker: 'Early Bird Price · RM 99.90',
    name: 'SONALUME — ECLIPSE Edition',
    tagline: '3-in-1 Bluetooth Speaker · 20 Built-in Sounds · 7 Ambient Light Colours',
    price: 99.9,
    currencySymbol: 'RM ',
    shippingFee: 10,
    freeShippingThreshold: 150,
    availabilityLabel: 'Early Bird Price · In Stock',
    ratingAverage: '4.9',
    reviewCountText: 'Beta tester rating',
    description:
      'A minimalist, space-saving 3-in-1 bedside companion dressed in woven acoustic textile and crowned with a softly glowing ambient light dome. Effortlessly transition from focused daytime audio to calm evening lighting and restful white noise.',
    colors: [
      {
        id: 'eclipse-signature',
        name: 'SONALUME ECLIPSE (7 Light Colours)',
        swatchHex: '#2C241E',
        image: '/assets/aistudio/0D5BD69D-65F3-463C-A0DE-5AD4BF95A69F_59b939d2.png',
        alt: 'SONALUME — ECLIPSE Edition 3-in-1 wireless speaker and ambient lamp studio view',
        finishNote: 'Signature smoked-glass acoustic dome available in 7 ambient lighting colours.',
      },
    ],
    extraImages: [
      {
        id: 'eclipse-controls',
        label: 'Front Tactile Controls',
        image: '/assets/aistudio/IMG_6003_40c3ee18.png',
        alt: 'Close-up of SONALUME ECLIPSE tactile power, volume, playback, and light buttons',
      },
      {
        id: 'eclipse-usbc',
        label: 'USB-C Charging Port',
        image: '/assets/aistudio/IMG_6004_f53f5cd7.png',
        alt: 'Close-up of SONALUME ECLIPSE rear USB-C charging port and sculpted base feet',
      },
      {
        id: 'eclipse-details-grid',
        label: '360° Hardware Details',
        image: '/assets/aistudio/AAABD003-96F3-4461-A42F-1B37D98A56F2_09fe8f27.png',
        alt: 'SONALUME ECLIPSE six-panel hardware, top acoustic grille, USB-C, and RGB glow details',
      },
      {
        id: 'eclipse-nightstand',
        label: 'ECLIPSE Nightstand Glow',
        image: '/assets/aistudio/7fb9342b-1c7f-49cc-a531-1d0b8b45aa72_c7357431.jpeg',
        alt: 'SONALUME ECLIPSE glowing beside a bed on a modern nightstand',
      },
      {
        id: 'eclipse-touch',
        label: 'Sleep & Touch Control',
        image: '/assets/aistudio/6E23DEE1-ECAE-45FC-B5B4-D8E938133594_2013e3ab.png',
        alt: 'SONALUME ECLIPSE warm bedside glow with touch control and sleep features',
      },
      {
        id: 'eclipse-relax-couple',
        label: 'Evening Lounge Mode',
        image: '/assets/aistudio/658D8B4C-8111-40DB-B117-48B8FD61FAFD_53a14bc7.png',
        alt: 'SONALUME ECLIPSE creating a peaceful evening atmosphere with ambient light',
      },
      {
        id: 'eclipse-solo-calm',
        label: 'Relax & Focus Mode',
        image: '/assets/aistudio/429908A4-F302-4BAF-9DBA-12C1069BF336_99136049.png',
        alt: 'SONALUME ECLIPSE White Noise, Bluetooth Speaker, and Ambient Light showcase',
      },
    ],
    benefits: [
      'Replaces three separate bedside devices with one uncluttered silhouette',
      'Wireless Bluetooth playback for music, study playlists, and podcasts',
      '20 built-in calming soundscapes independent of your phone (4 previewed online)',
      'Available in 7 ambient lighting colours tailored for calm evening routines',
      'Complimentary personalised name engraving on the speaker base',
    ],
    engraving: {
      enabled: true,
      title: 'Custom Name Engraving',
      freeLabel: 'Free of Charge',
      placeholder: 'Enter name or initials (e.g. Aisyah)',
      maxLength: 16,
      helperText: 'Optional personalised engraving on the speaker base at zero extra cost.',
    },
    specificationsNote:
      'Key specifications for SONALUME — ECLIPSE Edition. Additional dimensions and packaging details can be edited anytime.',
    specifications: [
      {
        id: 'spec-functions',
        label: 'Core Functions',
        value: '3-in-1 (Bluetooth Speaker, Built-in White Noise, 7-Colour Night Light)',
      },
      {
        id: 'spec-sounds',
        label: 'Built-in White Noise Tracks',
        value: '20 calming tracks in total (4 previewed online · 16 more unlocked on purchase)',
      },
      {
        id: 'spec-lighting',
        label: 'Ambient Lighting',
        value: 'Available in 7 soothing colours (Cool-touch eye-care LED)',
      },
      {
        id: 'spec-timer',
        label: 'Auto-Off Sleep Timer',
        value: '30-minute, 60-minute, and 90-minute gentle fade-out presets',
      },
      {
        id: 'spec-battery',
        label: 'Battery & Charging',
        value: 'USB-C Rechargeable · Up to 8–10 hours continuous use (or use plugged in)',
      },
      {
        id: 'spec-safety',
        label: 'Design & Safety',
        value: 'Smooth rounded edges, eye-care glow, durable nursery-safe build',
      },
    ],
  },

  whyChoose: {
    kicker: 'Problem & Solution · Why SONALUME ECLIPSE',
    heading: 'End bedside clutter and phone-screen sleep disruptions.',
    description:
      'Your nightstand should feel like a sanctuary—not a tangled charging station buzzing with late-night notifications.',
    problemTitle: 'The Everyday Bedside Problem',
    problemPoints: [
      'Cluttered nightstands crowded with tangled cables, separate lamps, and bulky speakers.',
      'Playing rain sounds on YouTube before bed exposes you to bright screens and disruptive notifications.',
      'Leaving a separate lamp or speaker running all night drains power unnecessarily.',
    ],
    solutionTitle: 'The SONALUME — ECLIPSE Solution',
    solutionSummary:
      'SONALUME ECLIPSE consolidates a wireless Bluetooth speaker, built-in white noise machine, and colour-changing night light into one sleek device—completely screen-free and distraction-free.',
    comparisonHeading: 'SONALUME ECLIPSE vs. Separate Devices',
    comparisonRows: [
      {
        feature: 'Space-Saving Design',
        sonalume: '1 compact 3-in-1 bedside device',
        separate: '3 cluttered items + multiple tangled cables',
      },
      {
        feature: 'Phone-Free & Zero Notifications',
        sonalume: 'Built-in tracks · 100% screen-free rest',
        separate: 'Requires YouTube/phone · Blue light & pings',
      },
      {
        feature: 'Cost-Effectiveness',
        sonalume: 'RM 99.90 all-in-one (+ Free Engraving)',
        separate: 'Higher combined cost for 3 separate gadgets',
      },
      {
        feature: 'Built-in Auto-Off Timer',
        sonalume: '30 / 60 / 90-min gentle fade-out included',
        separate: 'Manual switch-off or phone drains overnight',
      },
    ],
    reasons: [
      {
        id: 'multifunctional',
        title: '3-in-1 Multifunctional Design',
        description:
          'Combines speaker, white noise machine, and colour-changing night light in one cohesive object.',
      },
      {
        id: 'space-saving',
        title: 'Space-Saving Bedside Companion',
        description:
          'A compact silhouette leaves generous room on dorm desks, nursery tables, and minimalist nightstands.',
      },
      {
        id: 'wireless-music',
        title: 'Wireless Bluetooth Audio',
        description:
          'Stream your favourite playlists, podcasts, or audiobooks effortlessly from any Bluetooth device.',
      },
      {
        id: 'white-noise',
        title: 'Phone-Free Built-in White Noise',
        description:
          'Heavy Rain, Ocean Waves, Cooling Fan, and Forest Ambience built right in—zero notifications at night.',
      },
      {
        id: 'ambient-light',
        title: '3 Mood Lighting Modes',
        description:
          'Switch between Crisp White, soothing Warm Amber, or Colour-Changing ambience to suit every hour.',
      },
      {
        id: 'nursery-safe',
        title: 'Eye-Care & Nursery Safe',
        description:
          'Cool-to-the-touch LED with smooth rounded edges and durable materials safe for nurseries and kids.',
      },
    ],
  },

  reviews: {
    kicker: 'Early Beta Tester Reviews',
    heading: 'Real feedback from parents, students & professionals.',
    description:
      'See how SONALUME — ECLIPSE Edition helps early users reclaim calmer, screen-free nights.',
    items: [
      {
        id: 'rev-1',
        name: 'Nurul Aisyah',
        role: 'Mother of a Toddler · Shah Alam',
        rating: 5,
        quote:
          'No more leaving my phone beside the baby cot. One tap gives warm amber light and steady rain—my little one settles so much faster.',
        avatarInitials: 'NA',
        avatarBg: '#E6D6C3',
      },
      {
        id: 'rev-2',
        name: 'Arjun Subramaniam',
        role: 'Medical Student · Kuala Lumpur',
        rating: 5,
        quote:
          'Hostel corridors get super noisy past midnight and my desk barely fits my laptop. SONALUME ECLIPSE replaced both my study lamp and speaker. I set the Cooling Fan track on the 60-minute timer and sleep straight through without waking up to turn anything off.',
        avatarInitials: 'AS',
        avatarBg: '#D8C3AA',
      },
      {
        id: 'rev-3',
        name: 'Mei Ling Wong',
        role: 'Finance Analyst · Petaling Jaya',
        rating: 5,
        quote:
          'I struggled with insomnia for months because opening YouTube for rain sounds always pulled me back into messages and blue light. Having built-in Ocean Waves and soft amber glow completely fixed my bedtime routine.',
        avatarInitials: 'MW',
        avatarBg: '#CDB398',
      },
      {
        id: 'rev-4',
        name: 'Daniel Miller',
        role: 'Product Designer · Mont Kiara',
        rating: 5,
        quote:
          'Clean minimalist look on the nightstand, crisp Bluetooth sound during the day, and the colour-changing light creates a really relaxing evening atmosphere.',
        avatarInitials: 'DM',
        avatarBg: '#DECAB2',
      },
    ],
  },

  social: {
    kicker: 'Community & Lifestyle',
    heading: 'SONALUME in real spaces.',
    description:
      'Explore calm bedroom corners, evening routines, and studio desks styled with warm neutral tones. Replace these links with your official brand handles anytime.',
    followHeading: 'Follow Us',
    links: [
      {
        platform: 'instagram',
        label: 'Instagram',
        handle: '@sonalume.my',
        url: 'https://www.instagram.com/sonalume.my/',
      },
      {
        platform: 'tiktok',
        label: 'TikTok',
        handle: '@sonalume.my',
        url: 'https://www.tiktok.com/@sonalume.my',
      },
    ],
    videos: [
      {
        id: 'vid-teaser',
        title: 'ECLIPSE Launch Film',
        subtitle: 'Where Sound Meets Light — 360° ambient lighting & built-in acoustic glow.',
        src: '/assets/aistudio/Speaker_product_launch_teaser_f3e1dd5d_2_0f8866d2.mp4',
      },
      {
        id: 'vid-unboxing',
        title: 'First Look & Unboxing',
        subtitle: 'Inside the box: SONALUME — ECLIPSE Edition, charging cable, and quick guide.',
        src: '/assets/aistudio/Unboxing_wireless_speaker_video_6aac004e_2_dc877a38.mp4',
      },
    ],
    gallery: [
      {
        id: 'gal-1',
        image: '/assets/aistudio/7fb9342b-1c7f-49cc-a531-1d0b8b45aa72_c7357431.jpeg',
        alt: 'SONALUME ECLIPSE — Where Sound Meets Light on bedside nightstand',
        caption: 'SONALUME ECLIPSE · Where Sound Meets Light',
        handle: '@sonalume.my',
      },
      {
        id: 'gal-2',
        image: '/assets/aistudio/6E23DEE1-ECAE-45FC-B5B4-D8E938133594_2013e3ab.png',
        alt: 'SONALUME ECLIPSE gentle warm amber glow and sleep timer',
        caption: 'Gentle touch control · White Noise & Sleep Timer',
        handle: '@sonalume.my',
      },
      {
        id: 'gal-3',
        image: '/assets/aistudio/658D8B4C-8111-40DB-B117-48B8FD61FAFD_53a14bc7.png',
        alt: 'SONALUME ECLIPSE evening relaxation with Bluetooth speaker and ambient light',
        caption: 'Evening unwind · RGB Ambient Light & Bluetooth Audio',
        handle: '@sonalume.my',
      },
      {
        id: 'gal-4',
        image: '/assets/aistudio/429908A4-F302-4BAF-9DBA-12C1069BF336_99136049.png',
        alt: 'SONALUME ECLIPSE Sleep & Relax Mode showcase',
        caption: 'Sleep & Relax Mode · Calming bedside atmosphere',
        handle: '@sonalume.my',
      },
    ],
  },

  sustainability: {
    kicker: 'Purpose & Impact',
    heading: "SONALUME's Sustainable Development Goals.",
    description:
      'Thoughtful bedside hardware designed to elevate daily rest, conserve household energy, and bring mindful calm to modern urban living.',
    summaryNote:
      'Aligned with United Nations Sustainable Development Goals (SDGs 3, 7, 9, and 11) through intentional 3-in-1 engineering.',
    goals: [
      {
        id: 'sdg-3',
        code: 'SDG 3',
        title: 'Good Health and Well-being',
        relevance: 'Very High',
        contribution:
          'Nurtures deeper relaxation, mental well-being, and restorative bedtime routines through soothing acoustic soundscapes and gentle eye-care lighting.',
        features: [
          'Relaxing built-in sound options',
          'Adjustable soft light brightness',
          'Built-in auto-off sleep timer',
        ],
      },
      {
        id: 'sdg-7',
        code: 'SDG 7',
        title: 'Affordable and Clean Energy',
        relevance: 'High',
        contribution:
          'Encourages mindful, efficient energy consumption every night through low-power acoustic hardware and long-life energy-saving LED illumination.',
        features: [
          'Energy-efficient LED lighting',
          'Automatic shut-off sleep timer',
          'Low-power speaker architecture',
        ],
      },
      {
        id: 'sdg-9',
        code: 'SDG 9',
        title: 'Industry, Innovation and Infrastructure',
        relevance: 'Very High',
        contribution:
          'Exemplifies purposeful product innovation by consolidating a wireless speaker, ambient sleep light, and calming sound machine into a single enduring device.',
        features: [
          'Unified three-in-one product design',
          'Customisable sound and lighting settings',
          'Seamlessly integrated smart technology',
        ],
      },
      {
        id: 'sdg-11',
        code: 'SDG 11',
        title: 'Sustainable Cities and Communities',
        relevance: 'Moderate',
        contribution:
          'Supports healthier, more tranquil indoor environments—especially for residents in busy urban homes seeking a quiet personal sanctuary to unwind.',
        features: [
          'Compact and space-saving footprint',
          'Tailored for urban apartments and bedrooms',
          'Creates a calming everyday home sanctuary',
        ],
      },
    ],
  },

  contact: {
    kicker: 'Contact & Support',
    heading: 'Questions about SONALUME?',
    description:
      'Reach out for product inquiries, early bird orders, or retail partnerships via our contact form, official email, or direct WhatsApp below.',
    email: 'sonalumeofficial@gmail.com',
    whatsappNumber: '+601126770268',
    whatsappLabel: 'Chat on WhatsApp',
    whatsappPrefill: 'Hi SONALUME team! I would like to learn more about the 3-in-1 bedside speaker lamp.',
    responseNote: 'Direct customer support via sonalumeofficial@gmail.com & WhatsApp.',
    faqHeading: 'Frequently Asked Questions',
    faqs: [
      {
        id: 'faq-1',
        question: 'Do I need to connect my phone via Bluetooth to use the white noise feature?',
        answer:
          'Not at all. All white noise tracks (rain, ocean waves, fan, forest) are built directly into SONALUME ECLIPSE. You can simply press a button on the speaker and drift off without phone notifications or blue-light screen distractions. Bluetooth is only needed if you want to stream your own music, podcasts, or audio from your device.',
      },
      {
        id: 'faq-2',
        question: 'Can I use the night light without the sound, or the sound without the light?',
        answer:
          'Yes. The light and audio controls are completely independent. You can use it purely as a bedside night light, listen to white noise in total darkness, or combine both to match your comfort.',
      },
      {
        id: 'faq-3',
        question: 'Is there an auto-off timer so it doesn’t drain the battery overnight?',
        answer:
          'Yes. SONALUME ECLIPSE features a built-in auto-off timer with 30-minute, 60-minute, and 90-minute settings. Both the light and sound will gently fade out once you’re fast asleep.',
      },
      {
        id: 'faq-4',
        question: 'How long does the battery last on a full charge?',
        answer:
          'On a single full charge via USB-C, the speaker lasts up to 8 to 10 hours of continuous use (depending on volume and brightness levels). It can also be used while plugged in if you prefer it running all night.',
      },
      {
        id: 'faq-5',
        question: 'Is it safe to place in a baby’s nursery or a child’s bedroom?',
        answer:
          'Completely safe. Our LED lighting emits a soft, eye-care warm glow that stays cool to the touch even after hours of use. The ECLIPSE edition is also designed with smooth, rounded edges and durable, kid-friendly materials.',
      },
      {
        id: 'faq-6',
        question: 'What lighting color options are available?',
        answer:
          'It offers multiple lighting modes to suit your mood—ranging from Crisp White and soothing Warm Light for winding down and sleeping, to a Colour-Changing mode to elevate your room’s ambiance.',
      },
    ],
  },

  footer: {
    newsletterHeading: 'Join the calm bedside journal',
    newsletterDescription:
      'Receive launch updates, bedroom styling notes, and early access news.',
    supportLinks: [
      { label: 'Product Details', href: '#shop' },
      { label: '3-in-1 Features', href: '#features' },
      { label: 'Sustainability & SDGs', href: '#sustainability' },
      { label: 'Customer Reviews', href: '#reviews' },
      { label: 'FAQs & Support', href: '#contact' },
    ],
  },
};
