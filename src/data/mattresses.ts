import { Mattress, MattressSize, Review, SizeOption } from '../types';

import heroImg from '../assets/images/dream_haven_hero_1786322882525.jpg';
import layersImg from '../assets/images/mattress_layers_1786322896095.jpg';
import hybridImg from '../assets/images/haven_hybrid_photo_1786322928591.jpg';
import latexImg from '../assets/images/eco_latex_photo_1786322940456.jpg';

export const SIZE_OPTIONS: SizeOption[] = [
  { name: 'Twin', dimensions: '38" x 75"', priceMultiplier: 0.70 },
  { name: 'Twin XL', dimensions: '38" x 80"', priceMultiplier: 0.75 },
  { name: 'Full', dimensions: '54" x 75"', priceMultiplier: 0.88 },
  { name: 'Queen', dimensions: '60" x 80"', priceMultiplier: 1.00 },
  { name: 'King', dimensions: '76" x 80"', priceMultiplier: 1.25 },
  { name: 'Cal King', dimensions: '72" x 84"', priceMultiplier: 1.25 },
];

export const MATTRESSES: Mattress[] = [
  {
    id: 'haven-cloud-hybrid',
    name: 'The Haven Cloud Hybrid',
    tagline: 'Our #1 best-selling luxury balance of pressure relief and responsive coil support.',
    badge: 'Best Seller',
    basePrice: 1099,
    originalPrice: 1499,
    firmnessRating: 6.5,
    firmnessLevel: 'Medium Firm',
    primaryMaterial: 'Hybrid Coil',
    heightInches: 13,
    trialDays: 100,
    warrantyYears: 10,
    rating: 4.9,
    reviewCount: 1420,
    image: hybridImg,
    secondaryImages: [layersImg, heroImg],
    features: [
      'Targeted 5-Zone Lumbar Support',
      'Breathable Phase-Change Gel Memory Foam',
      '800+ Individually Wrapped Pocket Coils',
      'Reinforced Firm Edge Guard System',
      'Hypoallergenic Organic Cotton Cover'
    ],
    layersDescription: [
      { name: 'Organic Cooling Cover', description: 'Ultra-breathable knitted organic cotton infused with cooling fibers.' },
      { name: 'Phase-Change Gel Foam', description: '2" response gel layer draws heat away and relieves shoulder/hip pressure.' },
      { name: 'Ergonomic Support Foam', description: '1.5" high-density transition layer prevents sinking into coils.' },
      { name: 'Zoned Pocket Coils', description: '8" pocketed steel coils provide buoyant contouring and zero motion transfer.' },
      { name: 'Dense Base Stability Core', description: '1.5" heavy-duty base layer ensures lifetime structural integrity.' }
    ],
    motionIsolation: 5,
    coolingScore: 4.8,
    edgeSupport: 4.7,
    idealPositions: ['Side', 'Back', 'Combination'],
    idealForBackPain: true,
    idealForHotSleepers: true,
    inStock: true
  },
  {
    id: 'luxe-contour-memory',
    name: 'Luxe Contour Memory Foam',
    tagline: 'Deep, cloud-like pressure relief for side sleepers seeking deep muscle relaxation.',
    badge: 'Top Rated for Side Sleepers',
    basePrice: 899,
    originalPrice: 1199,
    firmnessRating: 4.5,
    firmnessLevel: 'Medium Soft',
    primaryMaterial: 'Memory Foam',
    heightInches: 11,
    trialDays: 100,
    warrantyYears: 10,
    rating: 4.8,
    reviewCount: 890,
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&q=80&w=800',
    secondaryImages: [layersImg],
    features: [
      'Adaptive Slow-Response Body Contouring',
      'Open-Cell Gel Infusion to Prevent Sinking Heat',
      'Zero Motion Transfer for Undisturbed Partner Sleep',
      'Removable & Machine-Washable Cushion Cover',
      'CertiPUR-US® Certified Non-Toxic Foams'
    ],
    layersDescription: [
      { name: 'Soft Cashmere-Blend Top', description: 'Silky smooth cover engineered for maximum softness.' },
      { name: 'Cooling Gel Memory Foam', description: '3" memory foam layer contours to every curve.' },
      { name: 'Dynamic Relief Layer', description: '2" adaptive pressure-relieving middle layer.' },
      { name: 'Support Core', description: '6" high-resilience base foam for lasting durability.' }
    ],
    motionIsolation: 5,
    coolingScore: 4.2,
    edgeSupport: 4.0,
    idealPositions: ['Side', 'Combination'],
    idealForBackPain: false,
    idealForHotSleepers: false,
    inStock: true
  },
  {
    id: 'pure-eco-latex',
    name: 'Pure Eco Natural Latex',
    tagline: '100% GOLS-Certified organic latex for buoyant, chemical-free ergonomic alignment.',
    badge: '100% Organic',
    basePrice: 1499,
    originalPrice: 1899,
    firmnessRating: 7.0,
    firmnessLevel: 'Medium Firm',
    primaryMaterial: 'Natural Latex',
    heightInches: 12,
    trialDays: 100,
    warrantyYears: 15,
    rating: 4.9,
    reviewCount: 610,
    image: latexImg,
    secondaryImages: [heroImg],
    features: [
      'Sustainably Sourced Dunlop Latex Core',
      'Naturally Hypoallergenic & Dust-Mite Resistant',
      'Organic New Zealand Wool Fire Barrier',
      'Naturally Temperature Neutral & Self-Ventilating',
      '15-Year Heavy-Duty Warranty Guarantee'
    ],
    layersDescription: [
      { name: 'GOTS Organic Cotton Cover', description: 'Pure unbleached organic cotton, soft and cool.' },
      { name: 'Organic New Zealand Wool', description: 'Natural temperature regulator and natural flame barrier.' },
      { name: 'Pure Dunlop Latex Core', description: '9" buoyant latex provides springy support without synthetic coils.' }
    ],
    motionIsolation: 4.2,
    coolingScore: 4.9,
    edgeSupport: 4.6,
    idealPositions: ['Back', 'Stomach', 'Combination'],
    idealForBackPain: true,
    idealForHotSleepers: true,
    inStock: true
  },
  {
    id: 'grand-reserve-pillowtop',
    name: 'Grand Reserve Micro-Coil Pillowtop',
    tagline: 'Ultra-luxurious hotel pillowtop plushness combined with dual micro-coil support.',
    badge: 'Luxury Hotel Edition',
    basePrice: 1799,
    originalPrice: 2299,
    firmnessRating: 5.5,
    firmnessLevel: 'Medium',
    primaryMaterial: 'Hybrid Coil',
    heightInches: 15,
    trialDays: 100,
    warrantyYears: 15,
    rating: 5.0,
    reviewCount: 420,
    image: heroImg,
    secondaryImages: [hybridImg, layersImg],
    features: [
      'Hand-Tufted Euro Pillowtop Cushioning',
      'Dual Coil System (Micro-Coils + Zoned Pocket Coils)',
      'Silk & Gel Micro-Fiber Temperature Control',
      'Commercial-Grade Edge Perimeter Support',
      'White Glove In-Home Delivery Included'
    ],
    layersDescription: [
      { name: 'Hand-Tufted Silk Cover', description: 'Plush luxury quilted top layer.' },
      { name: 'Euro Pillowtop Cushion', description: '2.5" responsive gel micro-cushion.' },
      { name: 'Micro-Coil Layer', description: '1000+ flexible micro-coils for pinpoint weight distribution.' },
      { name: 'Heavy-Duty Zoned Coils', description: '8" pocketed coils supporting hips and shoulders.' }
    ],
    motionIsolation: 4.8,
    coolingScore: 4.9,
    edgeSupport: 5.0,
    idealPositions: ['Side', 'Back', 'Combination'],
    idealForBackPain: true,
    idealForHotSleepers: true,
    inStock: true
  },
  {
    id: 'ortho-relief-firm',
    name: 'Orthopedic Relief Firm',
    tagline: 'Maximum spinal alignment and lumbar stability recommended by orthopedic physical therapists.',
    badge: 'Doctor Recommended',
    basePrice: 1199,
    originalPrice: 1599,
    firmnessRating: 8.5,
    firmnessLevel: 'Firm',
    primaryMaterial: 'Hybrid Coil',
    heightInches: 12,
    trialDays: 100,
    warrantyYears: 10,
    rating: 4.8,
    reviewCount: 512,
    image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=800',
    secondaryImages: [layersImg],
    features: [
      'Extra-Rigid Lumbar Support Matrix',
      'No-Sag High Density Base Architecture',
      'Anti-Microbial Fabric Treatment',
      'Promotes Neutral Spine Alignment for Back & Stomach Sleepers',
      'Reinforced Steel Frame Edge Guards'
    ],
    layersDescription: [
      { name: 'Cooling Tencel Top', description: 'Moisture wicking woven cover.' },
      { name: 'Firm Transition Foam', description: '2" dense foam preventing spinal curvature.' },
      { name: 'Orthopedic Coil Core', description: 'Heavy gauge steel coils engineered for heavy support.' }
    ],
    motionIsolation: 4.3,
    coolingScore: 4.6,
    edgeSupport: 4.9,
    idealPositions: ['Back', 'Stomach'],
    idealForBackPain: true,
    idealForHotSleepers: true,
    inStock: true
  },
  {
    id: 'aerocool-breeze-gel',
    name: 'AeroCool Breeze Ultra',
    tagline: 'Advanced phase-change crystal cooling that lowers sleep temperature by up to 7°F.',
    badge: 'Ultimate Cooling',
    basePrice: 1299,
    originalPrice: 1699,
    firmnessRating: 6.0,
    firmnessLevel: 'Medium',
    primaryMaterial: 'Gel Foam',
    heightInches: 12,
    trialDays: 100,
    warrantyYears: 10,
    rating: 4.9,
    reviewCount: 780,
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=800',
    secondaryImages: [hybridImg],
    features: [
      'Phase-Change Molecule Top Cover Tech',
      'Active-Airflow Channel Core Architecture',
      'Pressure-Free Shoulder Comfort Zones',
      'Hypoallergenic & Dust-Free Seal',
      'Sustained Cool-to-the-Touch Surface'
    ],
    layersDescription: [
      { name: 'Breeze Cool-Touch Fiber', description: 'Instantly draws heat away upon contact.' },
      { name: 'Phase-Change Gel Layer', description: 'Actively absorbs excess body thermal energy.' },
      { name: 'Airflow Channels', description: '3D laser-perforated channels circulate cool room air.' }
    ],
    motionIsolation: 4.7,
    coolingScore: 5.0,
    edgeSupport: 4.5,
    idealPositions: ['Side', 'Back', 'Combination'],
    idealForBackPain: false,
    idealForHotSleepers: true,
    inStock: true
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    mattressId: 'haven-cloud-hybrid',
    author: 'Sarah M.',
    rating: 5,
    date: '3 days ago',
    verified: true,
    position: 'Side',
    title: 'Goodbye lower back stiffness!',
    comment: 'My husband and I were skeptical about buying a mattress online, but the Haven Cloud Hybrid completely transformed our sleep. I wake up with zero lower back tension, and he doesn\'t wake me up when he tosses turning!',
    helpfulCount: 42
  },
  {
    id: 'rev-2',
    mattressId: 'haven-cloud-hybrid',
    author: 'David K.',
    rating: 5,
    date: '1 week ago',
    verified: true,
    position: 'Back',
    title: 'Super supportive without feeling like a brick',
    comment: 'The 6.5 firmness rating is spot on. Enough cushion for my shoulders when side-sleeping, but firm enough lumbar support when sleeping on my back. 10/10 recommend.',
    helpfulCount: 19
  },
  {
    id: 'rev-3',
    mattressId: 'luxe-contour-memory',
    author: 'Elena R.',
    rating: 5,
    date: '2 weeks ago',
    verified: true,
    position: 'Side',
    title: 'Like floating on a cloud',
    comment: 'If you have hip pain or shoulder soreness as a side sleeper, get this one. It cradles your body without feeling like quicksand.',
    helpfulCount: 28
  },
  {
    id: 'rev-4',
    mattressId: 'pure-eco-latex',
    author: 'Michael T.',
    rating: 5,
    date: '1 month ago',
    verified: true,
    position: 'Combination',
    title: 'Worth every penny for organic materials',
    comment: 'No chemical off-gassing smell at all! Natural latex is bouncy in the best way — easy to turn over at night and super breathable.',
    helpfulCount: 35
  },
  {
    id: 'rev-5',
    mattressId: 'aerocool-breeze-gel',
    author: 'Marcus L.',
    rating: 5,
    date: '5 days ago',
    verified: true,
    position: 'Side',
    title: 'Finally stopped night sweats',
    comment: 'I am an extremely hot sleeper. The AeroCool actually stays cool all night. Amazing technology.',
    helpfulCount: 18
  }
];

export function calculatePrice(basePrice: number, size: MattressSize): number {
  const sizeObj = SIZE_OPTIONS.find(s => s.name === size);
  if (!sizeObj) return basePrice;
  return Math.round(basePrice * sizeObj.priceMultiplier);
}

// Sleep Quiz Recommendation Engine
export function getQuizRecommendations(answers: {
  sleepPosition?: string;
  firmnessPreference?: string;
  budgetRange?: string;
  hasBackPain?: boolean;
  isHotSleeper?: boolean;
  hasPartner?: boolean;
}): { mattress: Mattress; matchScore: number; matchReasons: string[] }[] {
  return MATTRESSES.map(mattress => {
    let score = 70; // baseline
    const matchReasons: string[] = [];

    // Position check
    if (answers.sleepPosition && mattress.idealPositions.includes(answers.sleepPosition as any)) {
      score += 15;
      matchReasons.push(`Engineered specifically for ${answers.sleepPosition} sleepers`);
    }

    // Back pain check
    if (answers.hasBackPain && mattress.idealForBackPain) {
      score += 10;
      matchReasons.push('Targeted lumbar support designed to relieve back & joint pain');
    }

    // Cooling check
    if (answers.isHotSleeper && mattress.coolingScore >= 4.5) {
      score += 10;
      matchReasons.push('Advanced phase-change cooling features for hot sleepers');
    }

    // Partner/Motion Isolation check
    if (answers.hasPartner && mattress.motionIsolation >= 4.5) {
      score += 5;
      matchReasons.push('Superior motion isolation so partners sleep undisturbed');
    }

    // Firmness check
    if (answers.firmnessPreference && answers.firmnessPreference !== 'Unsure') {
      if (answers.firmnessPreference === mattress.firmnessLevel) {
        score += 10;
        matchReasons.push(`Matches your preferred ${mattress.firmnessLevel} feel`);
      }
    }

    // Budget check
    if (answers.budgetRange === 'budget' && mattress.basePrice <= 1000) {
      score += 5;
    } else if (answers.budgetRange === 'luxury' && mattress.basePrice >= 1400) {
      score += 5;
    }

    // Cap at 99% max
    score = Math.min(99, Math.max(72, score));

    return {
      mattress,
      matchScore: score,
      matchReasons
    };
  }).sort((a, b) => b.matchScore - a.matchScore);
}
