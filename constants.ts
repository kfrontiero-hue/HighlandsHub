import { Department, Employee, Event, Task, Announcement, IntegrationLink, TrainingModule, ShoutOut } from "./types";

export const EMPLOYEES: Employee[] = [
  {
    id: '1',
    name: 'Katie Frontiero',
    role: 'General Manager',
    department: Department.ADMIN,
    phone: '530-966-9400',
    email: 'katie@highlandsranchresort.com',
    avatar: 'https://ui-avatars.com/api/?name=Katie+Frontiero&background=233323&color=fff',
    points: 1250,
    badges: ['Leadership Legend', 'Problem Solver']
  },
  {
    id: '2',
    name: 'Josh Wyckoff',
    role: 'Chef/Kitchen Manager',
    department: Department.KITCHEN,
    phone: '805-264-0094',
    email: 'chefjosh@highlandsranchresort.com',
    avatar: 'https://ui-avatars.com/api/?name=Josh+Wyckoff&background=233323&color=fff',
    points: 980,
    badges: ['Menu Master']
  },
  {
    id: '3',
    name: 'Kari Krajcimk',
    role: 'Innkeeper',
    department: Department.FRONT_DESK,
    phone: '530-592-6148',
    email: 'kari@highlandsranchresort.com',
    avatar: 'https://ui-avatars.com/api/?name=Kari+Krajcimk&background=233323&color=fff',
    points: 1100,
    badges: ['Guest Service Star']
  },
  {
    id: '4',
    name: 'Sean Beaucher',
    role: 'Lead Maintenance',
    department: Department.MAINTENANCE,
    phone: '239-306-1041',
    email: 'seansean082205@gmail.com',
    avatar: 'https://ui-avatars.com/api/?name=Sean+Beaucher&background=233323&color=fff',
    points: 850,
    badges: ['Fix-It Felon']
  },
  {
    id: '5',
    name: 'Albany Coyle',
    role: 'FOH Server',
    department: Department.FRANKS,
    phone: '530-333-5720',
    email: 'albanycoyle2016@gmail.com',
    avatar: 'https://ui-avatars.com/api/?name=Albany+Coyle&background=233323&color=fff',
    points: 450,
    badges: []
  },
  {
    id: '6',
    name: 'Dan Spears',
    role: 'FOH BAR',
    department: Department.FRANKS,
    phone: '530-816-1359',
    email: 'dragonalthor@gmail.com',
    avatar: 'https://ui-avatars.com/api/?name=Dan+Spears&background=233323&color=fff',
    points: 620,
    badges: ['Mixology Master']
  }
];

export const UPCOMING_EVENTS: Event[] = [
  {
    id: '1',
    title: 'Deep Clean + Decorating Party',
    date: '2025-11-24T09:00:00',
    type: 'OPERATIONAL',
    color: 'bg-red-100 text-red-800',
    details: 'MANDATORY. 9:00 AM - 6:00 PM. Christmas Decorating & Deep Clean.'
  },
  {
    id: '2',
    title: 'Miller Wedding',
    date: '2025-12-01T15:00:00',
    type: 'WEDDING',
    color: 'bg-pink-100 text-pink-800',
    details: 'Meadow Package. 120 Guests. Buffet Service.'
  },
  {
    id: '3',
    title: 'Weekly Schedule Posted',
    date: '2025-11-26T12:00:00',
    type: 'OPERATIONAL',
    color: 'bg-blue-100 text-blue-800',
    details: 'Check WhatsApp/Office for updates.'
  }
];

export const INTEGRATION_LINKS: IntegrationLink[] = [
  {
    name: '7Shifts',
    url: '#',
    icon: 'Clock',
    description: 'Scheduling & Payroll'
  },
  {
    name: 'Toast Tab',
    url: '#',
    icon: 'Utensils',
    description: 'POS & Inventory'
  },
  {
    name: 'Cloudbeds',
    url: '#',
    icon: 'Bed',
    description: 'Property Management'
  },
  {
    name: 'Whistle',
    url: '#',
    icon: 'MessageCircle',
    description: 'Guest Messaging'
  }
];

export const INITIAL_TASKS: Task[] = [
  { id: '1', title: 'Review Deep Clean assignments', isCompleted: false, assignedTo: 'ALL' },
  { id: '2', title: 'Restock firewood at Fire Pit', isCompleted: true, assignedTo: Department.MAINTENANCE },
  { id: '3', title: 'Update 86 List in Toast', isCompleted: false, assignedTo: Department.FRANKS },
  { id: '4', title: 'Check cabin spa chemicals', isCompleted: false, assignedTo: Department.MAINTENANCE },
];

export const ANNOUNCEMENTS: Announcement[] = [
  {
    id: '1',
    title: 'MANDATORY: Deep Clean Day',
    content: 'Sunday Nov 24th is the Deep Clean + Christmas Decorating Party. All staff must attend. 9am-6pm.',
    isUrgent: true,
    date: new Date().toISOString()
  },
  {
    id: '2',
    title: 'Winter Uniform Policy',
    content: 'Please ensure you have your Highlands shirt and closed-toe shoes. Check SOP for details.',
    isUrgent: false,
    date: new Date(Date.now() - 86400000).toISOString()
  }
];

export const TRAINING_MODULES: TrainingModule[] = [
  {
    id: '1',
    title: 'General Orientation',
    role: 'All Staff',
    totalUnits: 5,
    completedUnits: 5,
    pointsReward: 100,
    badgeReward: 'Highlands Rookie',
    units: [
      { id: '1-1', title: 'Tour of Restaurant & Dumpster Safety', isCompleted: true },
      { id: '1-2', title: 'Clock-In Procedures (7Shifts)', isCompleted: true },
      { id: '1-3', title: 'Cell Phone & Break Policy', isCompleted: true },
      { id: '1-4', title: 'Uniform Standards', isCompleted: true },
      { id: '1-5', title: 'Resort FAQ Review', isCompleted: true },
    ]
  },
  {
    id: '2',
    title: 'Front of House Mastery',
    role: 'FOH',
    totalUnits: 8,
    completedUnits: 3,
    pointsReward: 250,
    badgeReward: 'Hospitality Hero',
    units: [
      { id: '2-1', title: 'Table Setting & Clearing', isCompleted: true },
      { id: '2-2', title: 'Menu Knowledge (Allergy/Ingredients)', isCompleted: true },
      { id: '2-3', title: 'Yelp Waitlist App Training', isCompleted: true },
      { id: '2-4', title: 'Proper Greeting & Seating Flow', isCompleted: false },
      { id: '2-5', title: 'Toast POS Training', isCompleted: false },
      { id: '2-6', title: 'Wine & Beer Pour Standards', isCompleted: false },
      { id: '2-7', title: 'Cottage Check Presentation', isCompleted: false },
      { id: '2-8', title: 'Closing Sidework Checklist', isCompleted: false },
    ]
  },
  {
    id: '3',
    title: 'Housekeeping Excellence',
    role: 'Housekeeping',
    totalUnits: 6,
    completedUnits: 0,
    pointsReward: 300,
    badgeReward: 'Cleanliness Captain',
    units: [
      { id: '3-1', title: 'Cart Stocking Procedure', isCompleted: false },
      { id: '3-2', title: 'Bed Making: Duvet Insertion Method', isCompleted: false },
      { id: '3-3', title: 'Bathroom Deep Clean Protocol', isCompleted: false },
      { id: '3-4', title: 'Laundry Sorting & Stain Treatment', isCompleted: false },
      { id: '3-5', title: 'Lost & Found Logging', isCompleted: false },
      { id: '3-6', title: 'Final Room Inspection Checklist', isCompleted: false },
    ]
  }
];

export const MOCK_SHOUT_OUTS: ShoutOut[] = [
  {
    id: '1',
    from: 'Katie Frontiero',
    to: 'Sean Beaucher',
    message: 'Huge thanks for fixing the heater in Cabin 4 so quickly during the storm! The guests were so grateful.',
    date: '2 hrs ago',
    likes: 12
  },
  {
    id: '2',
    from: 'Dan Spears',
    to: 'Albany Coyle',
    message: 'You absolutely crushed the dinner rush tonight. Great teamwork on the patio tables.',
    date: 'Yesterday',
    likes: 8
  },
  {
    id: '3',
    from: 'Kari Krajcimk',
    to: 'Housekeeping Team',
    message: 'The rooms looked flawless for the wedding party. Amazing attention to detail with the welcome baskets.',
    date: '2 days ago',
    likes: 24
  }
];