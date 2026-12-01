import {
  Home,
  Building2,
  Sparkles,
  Truck,
  CookingPot,
  Bath,
  Flame,
  AppWindow,
  Shirt,
  PawPrint,
} from 'lucide-react';

export const SERVICES = [
  {
    id: 'house',
    name: 'House Cleaning',
    short: 'House',
    base: 130,
    icon: Home,
    blurb:
      'A dependable top-to-bottom refresh for the rooms you live in: kitchens, bathrooms, bedrooms and living spaces.',
    points: ['Dusting & all reachable surfaces', 'Kitchen & bathroom wipe-down', 'Floors vacuumed & mopped'],
    panel: 'from-navy-600 via-navy-500 to-sky-400',
    art: 'house',
  },
  {
    id: 'office',
    name: 'Office Cleaning',
    short: 'Office',
    base: 160,
    icon: Building2,
    blurb:
      'Clean desks, kitchens and restrooms that make a good first impression on clients and keep the team comfortable.',
    points: ['Workstations & common areas', 'Breakroom & restrooms', 'Bins emptied & relined'],
    panel: 'from-navy-900 via-navy-700 to-teal-500',
    art: 'office',
  },
  {
    id: 'deep',
    name: 'Deep Cleaning',
    short: 'Deep',
    base: 210,
    icon: Sparkles,
    blurb:
      'The detailed clean for build-up: baseboards, fixtures, grout lines and the spots a regular visit skips.',
    points: ['Baseboards & door frames', 'Fixtures & grout detailing', 'Behind & under the movables'],
    panel: 'from-leaf-600 via-teal-500 to-navy-500',
    art: 'deep',
  },
  {
    id: 'move',
    name: 'Move-In / Move-Out',
    short: 'Move',
    base: 230,
    icon: Truck,
    blurb:
      'Empty-home cleaning that gets a property ready for keys, walk-throughs and whoever moves in next.',
    points: ['Inside cabinets & closets', 'Appliances inside & out', 'Walk-through ready finish'],
    panel: 'from-navy-800 via-indigo-600 to-sky-500',
    art: 'move',
  },
];

export const ADDONS = [
  { id: 'kitchen', name: 'Kitchen deep scrub', note: 'Cabinet fronts, backsplash, degreased hob', price: 35, icon: CookingPot },
  { id: 'bath', name: 'Bathroom sanitization', note: 'Disinfected fixtures, grout & glass', price: 25, icon: Bath, perRoom: true },
  { id: 'oven', name: 'Oven interior', note: 'Racks, glass & interior cavity', price: 30, icon: Flame },
  { id: 'windows', name: 'Windows interior', note: 'Glass, sills & tracks inside', price: 40, icon: AppWindow },
  { id: 'laundry', name: 'Laundry & folding', note: 'One load washed, dried & folded', price: 20, icon: Shirt },
  { id: 'pet', name: 'Pet hair treatment', note: 'Upholstery, rugs & corners', price: 25, icon: PawPrint },
];

export const FREQUENCIES = [
  { id: 'once', label: 'One-time', discount: 0 },
  { id: 'weekly', label: 'Weekly', discount: 0.15 },
  { id: 'biweekly', label: 'Bi-weekly', discount: 0.1 },
  { id: 'monthly', label: 'Monthly', discount: 0.05 },
];

export const TOWNS = [
  { name: 'Middletown', x: 232, y: 300, hq: true },
  { name: 'Cromwell', x: 214, y: 246 },
  { name: 'Portland', x: 318, y: 272 },
  { name: 'Berlin', x: 122, y: 206 },
  { name: 'New Britain', x: 78, y: 140 },
  { name: 'Hartford', x: 196, y: 52 },
  { name: 'Rocky Hill', x: 228, y: 184 },
  { name: 'Wethersfield', x: 196, y: 118 },
  { name: 'Glastonbury', x: 318, y: 112 },
  { name: 'Meriden', x: 70, y: 300 },
];

export const REVIEWS = [
  {
    quote:
      'They followed the same checklist on every visit, so I stopped walking around afterwards looking for missed spots. The bathrooms honestly look better than when we moved in.',
    name: 'Danielle R.',
    town: 'Middletown',
    service: 'Bi-weekly house cleaning',
  },
  {
    quote:
      'Getting a price online took a minute, not three voicemails. The move-out clean was finished before the walk-through and the landlord had nothing to flag.',
    name: 'Marcus T.',
    town: 'Glastonbury',
    service: 'Move-out cleaning',
  },
  {
    quote:
      'Our office kitchen and restrooms were the first thing visitors noticed, and not in a good way. Now they are spotless every Monday morning without anyone chasing it.',
    name: 'Priya S.',
    town: 'Cromwell',
    service: 'Weekly office cleaning',
  },
];

export const FAQS = [
  {
    q: 'Do you bring your own cleaning supplies and equipment?',
    a: 'Yes. The team arrives with the supplies and equipment needed for your clean. If you prefer specific products, for example fragrance-free or ones you already own, add a note to your quote and it becomes part of your checklist.',
  },
  {
    q: 'Is there a discount for recurring cleans?',
    a: 'Yes. Recurring visits are priced lower because the home stays in better shape between cleans: weekly saves 15%, bi-weekly saves 10% and monthly saves 5%. Build Your Clean applies the discount automatically so you can compare.',
  },
  {
    q: 'Which areas do you cover?',
    a: 'We are based in Middletown and serve homes and offices across Hartford County and nearby towns, including Cromwell, Portland, Berlin, New Britain, Hartford, Rocky Hill, Wethersfield, Glastonbury and Meriden. If your town is not listed, ask in your quote request.',
  },
  {
    q: 'Are you insured and bonded? (Please confirm before booking.)',
    a: 'This is an important question to ask any cleaning company. On this concept preview we are not stating coverage details: please confirm insurance and bonding directly with Local Quality Cleaners when you request your quote, and the live site would show the confirmed details here.',
  },
  {
    q: 'What if I need to reschedule a visit?',
    a: 'Plans change. Let us know as early as you can and we will move your clean to the next suitable slot. The exact notice window is confirmed when you book, so there are no surprises.',
  },
];
