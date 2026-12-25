export const JOURNAL_CATEGORIES = [
  { id: 'town-hall', label: 'Town Hall', color: '#0B2545', bg: 'rgba(11, 37, 69, 0.1)' },
  { id: 'issue-report', label: 'Issue Report', color: '#0284C7', bg: 'rgba(2, 132, 199, 0.12)' },
  { id: 'public-comment', label: 'Public Comment', color: '#1565C0', bg: 'rgba(21, 101, 192, 0.12)' },
  { id: 'community-service', label: 'Community Service', color: '#0D9488', bg: 'rgba(13, 148, 136, 0.12)' },
  { id: 'voting', label: 'Voting & Elections', color: '#3B5BDB', bg: 'rgba(59, 91, 219, 0.12)' },
  { id: 'rep-outreach', label: 'Rep Outreach', color: '#1E40AF', bg: 'rgba(30, 64, 175, 0.12)' },
  { id: 'policy-note', label: 'Policy Note', color: '#0369A1', bg: 'rgba(3, 105, 161, 0.12)' }
];

export const OUTCOME_OPTIONS = [
  { id: 'follow-up', label: 'Follow-up Needed' },
  { id: 'pending', label: 'Pending Response' },
  { id: 'completed', label: 'Completed' },
  { id: 'resolved', label: 'Resolved' },
  { id: 'note', label: 'Reference Note' }
];

export const SERVICE_CATEGORIES = [
  { id: 'all', label: 'All Services' },
  { id: 'id-docs', label: 'ID & Records' },
  { id: 'property', label: 'Property & Utilities' },
  { id: 'roads', label: 'Roads & Transit' },
  { id: 'health', label: 'Health & Social' },
  { id: 'business', label: 'Business & Legal' }
];

export const GOV_SERVICE_CATEGORIES = [
  {
    id: 'grievances',
    title: 'Public Grievances & Civic Issues',
    shortLabel: '311 Grievances',
    tag: 'Live 311 Tracker',
    icon: 'alert',
    gradient: 'linear-gradient(135deg, #0B2545 0%, #0284C7 100%)',
    summary: 'File neighborhood complaints, report potholes, streetlight outages, drainage or sanitation issues, and track repair status.',
    description:
      'Use Harborview’s 311 Public Grievance desk to document non-emergency civic issues with photos, location notes, and priority levels. Every report receives a unique tracking ID, department routing, and a live status timeline synced with your personal CivNote journal.',
    highlights: [
      { label: 'Dispatch SLA', value: '24h – 7 days' },
      { label: 'Reporting Fee', value: 'Free' },
      { label: 'Emergency Line', value: 'Call 911' }
    ]
  },
  {
    id: 'meetings',
    title: 'Public Meetings & Citizen Participation',
    shortLabel: 'Public Meetings',
    tag: 'Get Involved',
    icon: 'users',
    gradient: 'linear-gradient(135deg, #1565C0 0%, #38BDF8 100%)',
    summary: 'Attend city council hearings, ward town halls, workshops, and school board listening sessions. RSVP and log testimony.',
    description:
      'Democratic decisions happen in public rooms and livestreams every week. Browse upcoming municipal hearings, preview published agendas, reserve your RSVP, submit written public testimony, and take structured notes right inside CivNote.',
    highlights: [
      { label: 'Format', value: 'In-Person & Live' },
      { label: 'Testimony Slot', value: '2 min / speaker' },
      { label: 'Notice Period', value: '48 hrs prior' }
    ]
  },
  {
    id: 'id-docs',
    title: 'ID & Vital Records',
    shortLabel: 'ID & Records',
    tag: 'City Clerk & DMV',
    icon: 'id',
    gradient: 'linear-gradient(135deg, #071C36 0%, #1E40AF 100%)',
    summary: 'Passport renewals, new applications, Real ID driver license upgrades, and official vital records preparation.',
    description:
      'Avoid repeat trips to City Hall or the DMV by reviewing current fees, processing timelines, and exact identity verification checklists ahead of your appointment.',
    highlights: [
      { label: 'Standard Passport', value: '4–6 weeks' },
      { label: 'Real ID Mail', value: '10–14 days' },
      { label: 'Appt. Hours', value: 'Mon–Sat' }
    ]
  },
  {
    id: 'property',
    title: 'Property, Utilities & Sanitation',
    shortLabel: 'Property & Utilities',
    tag: 'Utilities & Permits',
    icon: 'home',
    gradient: 'linear-gradient(135deg, #0369A1 0%, #0EA5E9 100%)',
    summary: 'Water billing assistance, winter rate relief, curbside bulk waste pickup, and residential building permits.',
    description:
      'Manage essential household services in one place—from lowering seasonal utility bills and scheduling free bulky trash collection to pulling permits for home solar, roofing, and deck projects.',
    highlights: [
      { label: 'Bulk Pickups', value: '4 free / yr' },
      { label: 'Utility Relief', value: 'Income-tiered' },
      { label: 'Permits Review', value: '7–15 days' }
    ]
  },
  {
    id: 'roads',
    title: 'Roads, Lighting & Transit',
    shortLabel: 'Roads & Transit',
    tag: 'Mobility',
    icon: 'bus',
    gradient: 'linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%)',
    summary: 'Streetlight repairs, crosswalk safety audits, traffic signal requests, and reduced-fare bus and rail passes.',
    description:
      'Work alongside Public Works and Harborview Transit Authority to keep intersections well lit, school zones safe, and daily commuting affordable for students, seniors, and working riders.',
    highlights: [
      { label: 'Signal Dispatch', value: '24/7 Line' },
      { label: 'Reduced Fare', value: '50% discount' },
      { label: 'Safety Audits', value: '15–30 days' }
    ]
  },
  {
    id: 'health',
    title: 'Health, Library & Social Care',
    shortLabel: 'Health & Social',
    tag: 'Community Care',
    icon: 'heart',
    gradient: 'linear-gradient(135deg, #0E7490 0%, #38BDF8 100%)',
    summary: 'Community clinics, seasonal vaccinations, free public library cards, Wi-Fi hotspots, and neighborhood tool lending.',
    description:
      'Harborview supports every household with sliding-scale preventive healthcare and seven neighborhood library branches offering museum passes, study rooms, repair tools, and free digital access.',
    highlights: [
      { label: 'Library Card', value: 'Free' },
      { label: 'Health Clinic', value: 'Walk-in / Next day' },
      { label: 'Branches', value: '7 locations' }
    ]
  },
  {
    id: 'business',
    title: 'Business Licensing & Open Records',
    shortLabel: 'Business & FOIA',
    tag: 'Transparency',
    icon: 'briefcase',
    gradient: 'linear-gradient(135deg, #0B2545 0%, #1565C0 100%)',
    summary: 'Small business licenses, home-office certificates, zoning guidance, and public records (FOIA) transparency requests.',
    description:
      'Launch a neighborhood business smoothly or request official municipal contracts, meeting minutes, and inspection reports to support informed civic engagement.',
    highlights: [
      { label: 'Micro-License', value: '$45 / year' },
      { label: 'FOIA Response', value: '5 business days' },
      { label: 'Digital Records', value: 'Free' }
    ]
  }
];

export const ISSUE_CATEGORIES = [
  'Pothole / Road Damage',
  'Streetlight Outage',
  'Missed Trash / Recycling',
  'Sidewalk / Crosswalk Safety',
  'Park / Tree Maintenance',
  'Water / Drainage Issue',
  'Noise / Code Concern',
  'Public Transit Stop'
];

export const INITIAL_PROFILE = {
  name: 'Maya Patel',
  city: 'Harborview City',
  ward: 'Ward 4 — Riverbend',
  neighborhood: 'Cedar Park',
  email: 'maya.patel@example.com',
  memberSince: '2026-08-14',
  yearlyGoal: 24,
  notifications: true,
  defaultPrivacy: 'Private'
};

export const INITIAL_JOURNAL_ENTRIES = [
  {
    id: 'j-101',
    title: 'Riverbend Budget Hearing — Sidewalk & Lighting Notes',
    date: '2026-12-22',
    category: 'town-hall',
    location: 'Civic Center Annex, Room 204',
    outcome: 'follow-up',
    impact: 5,
    bookmarked: true,
    relatedServiceId: 'svc-crosswalk',
    tags: ['budget', 'lighting', 'ward-4', 'accessibility'],
    notes:
      'Attended the FY2027 neighborhood capital budget session. About 45 residents spoke. Key takeaway: Ward 4 has $1.4M proposed for LED crosswalk beacons along Oak Ave and Maple St, but final prioritization closes January 15.\n\nSpoke for 2 minutes supporting safer lighting near Cedar Elementary bus stops. Staff asked residents to submit specific intersection photos before the revision draft is published.',
    checklist: [
      { id: 'c-1', text: 'Email intersection photos to Public Works liaison', done: true },
      { id: 'c-2', text: 'Submit written comment before Jan 15 deadline', done: false },
      { id: 'c-3', text: 'Share hearing summary with Cedar Park block group', done: false }
    ],
    photo: null
  },
  {
    id: 'j-102',
    title: 'Reported Dark Streetlights on Maple & 4th Ave',
    date: '2026-12-19',
    category: 'issue-report',
    location: 'Maple Ave & 4th St Intersection',
    outcome: 'pending',
    impact: 4,
    bookmarked: true,
    relatedServiceId: 'svc-streetlight',
    ticketId: 'CIV-2026-1042',
    tags: ['311', 'safety', 'lighting'],
    notes:
      'Two consecutive lamp posts on the east side of Maple Ave have been flickering and dark since the windstorm on Dec 17. Logged 311 ticket #CIV-2026-1042 and noted pole numbers #408B and #409B for the electrical crew.',
    checklist: [
      { id: 'c-4', text: 'Record pole numbers at dusk', done: true },
      { id: 'c-5', text: 'Verify repair crew inspection within 7 days', done: false }
    ],
    photo: null
  },
  {
    id: 'j-103',
    title: 'Winter Coat Drive & Community Center Shift',
    date: '2026-12-14',
    category: 'community-service',
    location: 'Riverbend Community Center',
    outcome: 'completed',
    impact: 5,
    bookmarked: false,
    relatedServiceId: 'svc-library',
    tags: ['volunteering', 'winter-drive', 'mutual-aid'],
    notes:
      'Volunteered 3 hours sorting donated coats, gloves, and winter boots with 14 neighbors. Sorted 180+ items by size for local shelter distribution. Coordinator mentioned they need bilingual flyers for the January health clinic.',
    checklist: [
      { id: 'c-6', text: 'Sign up for January pantry restock shift', done: true },
      { id: 'c-7', text: 'Help translate clinic flyer draft', done: false }
    ],
    photo: null
  },
  {
    id: 'j-104',
    title: 'Outreach Email to Council Member Morales — Library Hours',
    date: '2026-12-10',
    category: 'rep-outreach',
    location: 'Ward 4 Constituent Office',
    outcome: 'resolved',
    impact: 4,
    bookmarked: false,
    relatedServiceId: 'svc-library',
    tags: ['library', 'education', 'email'],
    notes:
      'Wrote to Council Member Elena Morales supporting extended Sunday study hours at the Riverbend Branch Library. Received a reply on Dec 12 confirming the library board placed a 6-month pilot extension on the Q1 agenda.',
    checklist: [
      { id: 'c-8', text: 'Send thank-you follow-up to office staff', done: true }
    ],
    photo: null
  },
  {
    id: 'j-105',
    title: 'Ballot Measure Research — Transit Rapid Bus Bond',
    date: '2026-12-06',
    category: 'policy-note',
    location: 'Home Desk / City Portal',
    outcome: 'note',
    impact: 3,
    bookmarked: false,
    relatedServiceId: 'svc-transit',
    tags: ['transit', 'bond', 'research'],
    notes:
      'Reviewed the executive summary for Proposed Measure B (Riverfront Rapid Bus Corridor). Capital cost is estimated at $48M over 10 years, matched 40% by state transit grants. Need to verify projected weekday headway improvements for Route 12.',
    checklist: [
      { id: 'c-9', text: 'Compare fiscal impact statement with last bond', done: true },
      { id: 'c-10', text: 'Attend January transit Q&A livestream', done: false }
    ],
    photo: null
  }
];

export const GOV_SERVICES = [
  {
    id: 'svc-passport',
    name: 'Passport Renewal & New Applications',
    department: 'City Clerk & Vital Services',
    category: 'id-docs',
    processingTime: '4–6 weeks (standard)',
    fee: '$130 adult renewal / $165 new',
    hours: 'Mon–Fri, 8:30 AM – 4:30 PM',
    phone: '(555) 201-4400',
    location: 'City Hall, Window 3',
    onlineAvailable: true,
    summary: 'Schedule an acceptance appointment, renew an expiring passport by mail, or request expedited travel processing.',
    documents: [
      'Completed application form (DS-11 or DS-82)',
      'Proof of citizenship (original birth certificate or prior passport)',
      'Valid government-issued photo ID + photocopy',
      'One recent 2×2 inch color passport photo',
      'Payment check or card fee receipt'
    ]
  },
  {
    id: 'svc-real-id',
    name: 'Driver License & Real ID Upgrade',
    department: 'Department of Motor Vehicles',
    category: 'id-docs',
    processingTime: '10–14 business days by mail',
    fee: '$38 standard / $52 Real ID',
    hours: 'Mon–Sat, 8:00 AM – 5:00 PM',
    phone: '(555) 201-7200',
    location: 'Eastside Service Center, 410 Harbor Rd',
    onlineAvailable: true,
    summary: 'Renew driver licenses, replace lost IDs, update mailing address, or upgrade to a federal Real ID compliant card.',
    documents: [
      'Current driver license or state ID',
      'Two proofs of residential address (utility bill, lease, or bank statement)',
      'Social Security verification document',
      'Appointment confirmation QR code'
    ]
  },
  {
    id: 'svc-water',
    name: 'Water & Sewer Billing Assistance',
    department: 'Municipal Utilities Authority',
    category: 'property',
    processingTime: 'Instant online / 3 days review',
    fee: 'No service fee (income discounts available)',
    hours: 'Mon–Fri, 7:30 AM – 5:30 PM',
    phone: '(555) 201-3310',
    location: 'Utilities Plaza, 88 River St',
    onlineAvailable: true,
    summary: 'View monthly usage, pay utility bills, request a leak credit inspection, or apply for the winter rate relief program.',
    documents: [
      'Water account number from recent statement',
      'Photo ID of account holder',
      'Proof of household income (for assistance tier only)'
    ]
  },
  {
    id: 'svc-bulk-trash',
    name: 'Bulk Waste & Yard Debris Pickup',
    department: 'Sanitation & Recycling',
    category: 'property',
    processingTime: 'Scheduled within 5 business days',
    fee: 'Free (up to 4 pickups per year)',
    hours: 'Mon–Fri, 7:00 AM – 4:00 PM',
    phone: '(555) 201-3110',
    location: 'Curbside — Residential Zones',
    onlineAvailable: true,
    summary: 'Book curbside collection for furniture, mattresses, large appliances, or storm-damaged tree branches.',
    documents: [
      'Residential street address verification',
      'List of items and approximate count',
      'Curb placement photo (optional)'
    ]
  },
  {
    id: 'svc-permit',
    name: 'Home Renovation & Building Permits',
    department: 'Department of Planning & Zoning',
    category: 'property',
    processingTime: '7–15 business days',
    fee: 'From $75 (scales by project value)',
    hours: 'Mon–Fri, 8:30 AM – 4:00 PM',
    phone: '(555) 201-5520',
    location: 'City Hall, 2nd Floor Permits Desk',
    onlineAvailable: true,
    summary: 'Apply for residential solar, deck, roof, electrical, or ADU permits and schedule field inspections online.',
    documents: [
      'Site plan or scaled project drawing',
      'Contractor license number (if hiring)',
      'Property owner authorization form'
    ]
  },
  {
    id: 'svc-streetlight',
    name: 'Streetlight & Traffic Signal Repair',
    department: 'Public Works — Electrical',
    category: 'roads',
    processingTime: '3–7 business days (urgent: 24h)',
    fee: 'Free municipal service',
    hours: '24/7 Dispatch Line',
    phone: '311 or (555) 201-3111',
    location: 'Citywide Public Streets',
    onlineAvailable: true,
    summary: 'Report dark, flickering, or damaged streetlights, pedestrian signals, or fallen lamp poles for crew dispatch.',
    documents: [
      'Nearest street intersection or house address',
      'Metal pole tag number (if visible)',
      'Brief description or dusk photo'
    ]
  },
  {
    id: 'svc-crosswalk',
    name: 'Crosswalk & Road Safety Audit Request',
    department: 'Transportation & Mobility',
    category: 'roads',
    processingTime: '15–30 days engineering review',
    fee: 'Free resident request',
    hours: 'Mon–Fri, 8:00 AM – 5:00 PM',
    phone: '(555) 201-6140',
    location: 'Mobility Office, 210 Civic Blvd',
    onlineAvailable: true,
    summary: 'Request speed humps, faded crosswalk repainting, accessible curb ramps, or daylighting near schools and parks.',
    documents: [
      'Intersection map pin or street names',
      'Peak time safety observation notes',
      'Optional neighbor signatures (strengthens priority)'
    ]
  },
  {
    id: 'svc-transit',
    name: 'Reduced-Fare Transit Pass',
    department: 'Harborview Transit Authority',
    category: 'roads',
    processingTime: 'Same day at kiosk / 7 days mail',
    fee: '$0 card fee (50% fare discount)',
    hours: 'Mon–Sat, 7:00 AM – 7:00 PM',
    phone: '(555) 201-8800',
    location: 'Central Station Mobility Desk',
    onlineAvailable: true,
    summary: 'Apply for discounted bus and rail passes for students, seniors (65+), veterans, and qualifying riders.',
    documents: [
      'Proof of age, student enrollment, or eligibility',
      'Government photo ID',
      'Digital headshot photo for smart card'
    ]
  },
  {
    id: 'svc-library',
    name: 'Public Library Card & Tool Lending',
    department: 'Harborview Public Library',
    category: 'health',
    processingTime: 'Immediate activation',
    fee: 'Free for residents',
    hours: 'Tue–Sun, 9:30 AM – 7:00 PM',
    phone: '(555) 201-9100',
    location: 'All 7 Neighborhood Branches',
    onlineAvailable: true,
    summary: 'Borrow books, e-books, museum passes, Wi-Fi hotspots, repair tools, and reserve free community study rooms.',
    documents: [
      'Photo ID with current address',
      'Proof of residency (if address differs on ID)'
    ]
  },
  {
    id: 'svc-clinic',
    name: 'Community Health & Vaccination Clinic',
    department: 'Department of Public Health',
    category: 'health',
    processingTime: 'Walk-in or next-day slot',
    fee: 'Free / sliding scale',
    hours: 'Mon–Fri, 8:00 AM – 6:00 PM',
    phone: '(555) 201-6670',
    location: 'Riverbend Clinic, 520 Oak Ave',
    onlineAvailable: true,
    summary: 'Access seasonal immunizations, blood pressure screenings, nutrition counseling, and uninsured care navigation.',
    documents: [
      'Insurance card (optional — not required)',
      'Prior immunization record if available'
    ]
  },
  {
    id: 'svc-foia',
    name: 'Public Records Request (FOIA)',
    department: 'Office of Transparency & Records',
    category: 'business',
    processingTime: '5 business days acknowledgment',
    fee: 'Free digital copies (standard fee >100 pages)',
    hours: 'Mon–Fri, 9:00 AM – 4:30 PM',
    phone: '(555) 201-1905',
    location: 'City Hall, Room 118',
    onlineAvailable: true,
    summary: 'Request municipal contracts, meeting minutes, traffic study reports, budget spreadsheets, and inspection logs.',
    documents: [
      'Specific description of record or date range',
      'Contact email for electronic delivery',
      'Fee waiver justification (optional)'
    ]
  },
  {
    id: 'svc-business',
    name: 'Small Business License & Home Office',
    department: 'Economic Development Desk',
    category: 'business',
    processingTime: '5–10 business days',
    fee: '$45 annual (micro-business)',
    hours: 'Mon–Fri, 8:30 AM – 4:30 PM',
    phone: '(555) 201-5090',
    location: 'City Hall Annex, Suite 102',
    onlineAvailable: true,
    summary: 'Register a new local business, renew your annual operating certificate, or request free zoning compliance guidance.',
    documents: [
      'Business name registration / EIN',
      'Operating street address',
      'Basic activity classification code'
    ]
  }
];

export const INITIAL_REQUESTS = [
  {
    id: 'CIV-2026-1042',
    category: 'Streetlight Outage',
    location: 'Maple Ave & 4th St (Poles #408B, #409B)',
    urgency: 'High',
    status: 'In Progress',
    createdAt: '2026-12-19',
    updatedAt: '2026-12-23',
    department: 'Public Works — Electrical',
    description: 'Two consecutive lamp posts are completely out on the east crosswalk side near the evening bus stop.',
    updates: [
      { date: '2026-12-19', text: 'Ticket submitted via CivNote 311 reporter.' },
      { date: '2026-12-21', text: 'Assigned to Ward 4 night electrical crew.' },
      { date: '2026-12-23', text: 'Ballast replacement scheduled for Dec 27–28.' }
    ]
  },
  {
    id: 'CIV-2026-0987',
    category: 'Sidewalk / Crosswalk Safety',
    location: 'Oak Ave in front of Cedar Elementary',
    urgency: 'Medium',
    status: 'Assigned',
    createdAt: '2026-12-08',
    updatedAt: '2026-12-15',
    department: 'Transportation & Mobility',
    description: 'Painted zebra bars are heavily faded and hard to see on rainy mornings during school drop-off.',
    updates: [
      { date: '2026-12-08', text: 'Ticket submitted with peak-hour safety note.' },
      { date: '2026-12-15', text: 'Reviewed by traffic engineering for Q1 restriping batch.' }
    ]
  },
  {
    id: 'CIV-2026-0914',
    category: 'Park / Tree Maintenance',
    location: 'Riverbend Trail, South Entrance',
    urgency: 'Low',
    status: 'Resolved',
    createdAt: '2026-11-26',
    updatedAt: '2026-12-03',
    department: 'Parks & Forestry',
    description: 'Fallen oak branch partially blocking the bike lane beside mile marker 1.2.',
    updates: [
      { date: '2026-11-26', text: 'Ticket submitted by resident.' },
      { date: '2026-12-01', text: 'Forestry crew cleared debris and inspected canopy.' },
      { date: '2026-12-03', text: 'Marked resolved after path safety check.' }
    ]
  }
];

export const CIVIC_EVENTS = [
  {
    id: 'ev-1',
    title: 'FY2027 Capital Budget Public Hearing',
    date: '2027-01-07',
    time: '6:00 PM – 8:00 PM',
    location: 'City Hall Council Chambers + Livestream',
    type: 'Public Hearing',
    host: 'Harborview City Council',
    rsvpCount: 68,
    summary: 'Final public comment session covering street lighting, park upgrades, sidewalk repairs, and library operating hours.',
    agenda: ['Opening budget overview (15m)', 'Public testimony (2 min per speaker)', 'Council Q&A and next milestones']
  },
  {
    id: 'ev-2',
    title: 'Riverbend Winter Trail Cleanup',
    date: '2027-01-10',
    time: '9:30 AM – 12:00 PM',
    location: 'Riverbend Park North Pavilion',
    type: 'Community Service',
    host: 'Cedar Park Neighbors Assoc.',
    rsvpCount: 34,
    summary: 'Help clear winter litter, storm twigs, and clogged trail drains. Gloves, grabbers, and hot cider provided.',
    agenda: ['Safety briefing & supply pickup', 'Two-hour trail team sweep', 'Group photo & service hour sign-off']
  },
  {
    id: 'ev-3',
    title: 'Ward 4 Town Hall with Council Member Morales',
    date: '2027-01-14',
    time: '7:00 PM – 8:30 PM',
    location: 'Riverbend Branch Library Meeting Room',
    type: 'Town Hall',
    host: 'Office of Ward 4',
    rsvpCount: 52,
    summary: 'Open Q&A covering Sunday library hours, Route 12 rapid bus stops, and local housing permitting reforms.',
    agenda: ['Ward 4 Q4 project scorecard', 'School crosswalk grant update', 'Open resident microphone']
  },
  {
    id: 'ev-4',
    title: 'Transit Corridor Measure B Info Session',
    date: '2027-01-21',
    time: '6:30 PM – 7:45 PM',
    location: 'Central Station Atrium & Zoom',
    type: 'Workshop',
    host: 'Harborview Transit Authority',
    rsvpCount: 41,
    summary: 'Review route maps, projected travel-time savings, federal grant matches, and tax impact estimates for Measure B.',
    agenda: ['Corridor map walkthrough', 'Independent fiscal breakdown', 'Resident Q&A']
  },
  {
    id: 'ev-5',
    title: 'School Board Open Listening Session',
    date: '2027-01-28',
    time: '6:00 PM – 7:30 PM',
    location: 'Cedar Elementary Auditorium',
    type: 'Board Meeting',
    host: 'Harborview School District',
    rsvpCount: 29,
    summary: 'Community feedback on safe routes to school, after-school arts funding, and spring calendar adjustments.',
    agenda: ['Safe Routes presentation', 'Parent & student comments', 'Board follow-up commitments']
  }
];

export const REPRESENTATIVES = [
  {
    id: 'rep-1',
    name: 'Elena Morales',
    role: 'City Council Member — Ward 4',
    level: 'Local',
    office: 'City Hall, Suite 304',
    email: 'e.morales@harborview.gov',
    phone: '(555) 201-4004',
    hours: 'Tue & Thu, 2:00 PM – 5:00 PM',
    committees: ['Public Works', 'Library & Parks', 'Transportation'],
    initials: 'EM'
  },
  {
    id: 'rep-2',
    name: 'Marcus Bennett',
    role: 'Mayor of Harborview',
    level: 'Local',
    office: 'City Hall, 4th Floor',
    email: 'mayor@harborview.gov',
    phone: '(555) 201-1001',
    hours: 'Monthly Open Office Hours (1st Friday)',
    committees: ['Executive Budget', 'Civic Resilience'],
    initials: 'MB'
  },
  {
    id: 'rep-3',
    name: 'Dr. Priya Nair',
    role: 'School Board Trustee — District 2',
    level: 'Local',
    office: 'District Admin, 112 Maple Ave',
    email: 'p.nair@hvschools.edu',
    phone: '(555) 201-6202',
    hours: 'Wed, 4:00 PM – 6:00 PM (by appt)',
    committees: ['Safe Routes', 'Student Wellness'],
    initials: 'PN'
  },
  {
    id: 'rep-4',
    name: 'David Chen',
    role: 'State Representative — House 18',
    level: 'State',
    office: 'State Capitol, Room 219',
    email: 'rep.chen@state.gov',
    phone: '(555) 412-0818',
    hours: 'Mon–Fri, 9:00 AM – 5:00 PM',
    committees: ['Housing & Urban Affairs', 'Transit Funding'],
    initials: 'DC'
  },
  {
    id: 'rep-5',
    name: 'Sandra Holloway',
    role: 'State Senator — District 9',
    level: 'State',
    office: 'State Capitol, Room 406',
    email: 'sen.holloway@state.gov',
    phone: '(555) 412-0909',
    hours: 'Mon–Fri, 9:00 AM – 5:00 PM',
    committees: ['Energy & Climate', 'Appropriations'],
    initials: 'SH'
  }
];

export const INITIAL_POLLS = [
  {
    id: 'poll-1',
    question: 'Which Ward 4 capital project should be prioritized first in 2027?',
    closes: '2027-01-15',
    options: [
      { id: 'a', label: 'LED Crosswalk Beacons near Schools', votes: 142 },
      { id: 'b', label: 'Extended Sunday Library Hours', votes: 118 },
      { id: 'c', label: 'Riverbend Protected Bike Lane', votes: 96 },
      { id: 'd', label: 'Pocket Park Shade Structures', votes: 54 }
    ]
  },
  {
    id: 'poll-2',
    question: 'Preferred format for quarterly neighborhood town halls?',
    closes: '2027-01-20',
    options: [
      { id: 'a', label: 'Hybrid (in-person + live stream)', votes: 189 },
      { id: 'b', label: 'Weekday evening in-person', votes: 61 },
      { id: 'c', label: 'Saturday morning coffee chat', votes: 84 }
    ]
  }
];

export const INITIAL_PETITIONS = [
  {
    id: 'pet-1',
    title: 'Restore Sunday Hours at Riverbend Branch Library',
    sponsor: 'Friends of Riverbend Library',
    signatures: 614,
    goal: 750,
    deadline: '2027-01-31',
    summary: 'Add 12 PM – 5 PM Sunday access to give students, working families, and seniors full weekend study and computer hours.'
  },
  {
    id: 'pet-2',
    title: 'Install Speed Tables Along Oak Ave School Zone',
    sponsor: 'Cedar Elementary Parents Group',
    signatures: 382,
    goal: 500,
    deadline: '2027-02-10',
    summary: 'Calm rush-hour cut-through traffic between 3rd St and 8th St with raised crosswalks and high-visibility signage.'
  }
];

export const BALLOT_MEASURES = [
  {
    id: 'bm-1',
    code: 'Measure A',
    title: 'Neighborhood Parks & Shade Canopy Renewal',
    summary: 'Renews the existing 0.15% local parks levy for 8 years to plant 2,500 street trees, repair playgrounds, and maintain public trails.',
    fiscalNote: 'Approx. $4.20/month for median household; renews existing rate.',
    defaultPros: 'Replaces aging equipment; reduces summer heat islands; no rate increase.',
    defaultCons: 'Locks revenue to parks rather than general road repair fund.'
  },
  {
    id: 'bm-2',
    code: 'Measure B',
    title: 'Riverfront Rapid Bus Corridor Bond',
    summary: 'Authorizes $48M in municipal bonds (matched with state grants) for signal priority, sheltered stops, and 10-minute peak bus service.',
    fiscalNote: 'Estimated $2.85/month property tax impact over 15 years.',
    defaultPros: 'Faster commutes on Route 12; lowers emissions; attracts 40% state match.',
    defaultCons: 'Long-term debt obligation; construction lane shifts for 18 months.'
  }
];

export const VOTER_CHECKLIST_ITEMS = [
  { id: 'vc-1', label: 'Verify active voter registration address' },
  { id: 'vc-2', label: 'Confirm Ward 4 polling location & hours' },
  { id: 'vc-3', label: 'Review sample ballot & Measure A / B notes' },
  { id: 'vc-4', label: 'Prepare acceptable ID (if required)' },
  { id: 'vc-5', label: 'Set reminder for Election Day or mail-in drop-off' }
];

export const CIVIC_DEADLINES = [
  {
    id: 'dl-1',
    title: 'FY2027 Capital Budget Comments Close',
    date: '2027-01-15',
    type: 'Public Comment',
    urgency: 'High',
    actionLabel: 'Write Note'
  },
  {
    id: 'dl-2',
    title: 'Municipal Primary Voter Registration',
    date: '2027-02-08',
    type: 'Election',
    urgency: 'High',
    actionLabel: 'Voter Checklist'
  },
  {
    id: 'dl-3',
    title: 'Winter Rate Relief Application Window',
    date: '2027-01-31',
    type: 'Gov Service',
    urgency: 'Medium',
    actionLabel: 'View Service'
  }
];

export const OUTREACH_TEMPLATES = [
  {
    id: 'support',
    label: 'Support an Initiative',
    subject: 'Resident Support: [Topic Name] in Ward 4',
    body: 'Dear [Rep Name],\n\nAs a resident of [Neighborhood], I am writing to express my strong support for [Topic Name]. This initiative matters to our community because...\n\nThank you for your leadership and for representing our neighborhood.\n\nSincerely,\n[Your Name]'
  },
  {
    id: 'service',
    label: 'Request a Service Fix',
    subject: 'Service Follow-Up Request: [Location / Issue]',
    body: 'Dear [Rep Name],\n\nI am reaching out regarding an ongoing neighborhood service issue at [Location]. I logged a 311 request and wanted to share a brief update with your office in case constituent support can help keep it on track.\n\nThank you for your time and assistance.\n\nBest regards,\n[Your Name]'
  },
  {
    id: 'testimony',
    label: 'Share Hearing Testimony',
    subject: 'Written Public Testimony: [Hearing / Agenda Item]',
    body: 'Dear [Rep Name],\n\nI am submitting brief written testimony ahead of the upcoming hearing on [Agenda Item]. As a neighbor in [Ward], here is what I have observed directly...\n\nI appreciate your thoughtful consideration.\n\nRespectfully,\n[Your Name]'
  },
  {
    id: 'thanks',
    label: 'Thank You Note',
    subject: 'Thank You for Supporting [Community Issue]',
    body: 'Dear [Rep Name],\n\nThank you and your staff for your recent work on [Community Issue]. Neighbors really appreciate the transparency and timely follow-through.\n\nWarm regards,\n[Your Name]'
  }
];

export const EXPLORE_CATEGORIES = [
  { id: 'all', label: 'All Topics' },
  { id: 'governance', label: 'Local Government' },
  { id: 'voting', label: 'Voting & Elections' },
  { id: 'neighborhood', label: 'Neighborhood & 311' },
  { id: 'advocacy', label: 'Advocacy & Outreach' },
  { id: 'services', label: 'Public Services' }
];

export const EXPLORE_TOPICS = [
  {
    id: 'topic-budget',
    title: 'FY2027 Budget & Town Halls',
    category: 'governance',
    tag: 'Public Input',
    readTime: '4 min guide',
    impact: 'High Impact',
    illustration: 'town-hall',
    summary: 'Learn how municipal budget hearings work and how 2-minute resident testimony shapes street, park, and library spending.',
    introduction:
      'Every year, municipal governments adopt a capital and operating budget that determines how local tax dollars fund roads, lighting, libraries, parks, and public safety. Town halls and public hearings give residents a formal opportunity to review draft allocations and testify before final votes are cast.',
    description:
      'City capital budgets decide which sidewalks get LED crosswalk beacons, which parks are upgraded, and whether libraries stay open on Sundays. Attending even one public hearing—or submitting written testimony—puts neighborhood priorities directly into the official council record.',
    importancePoints: [
      'Direct influence over how millions in local infrastructure funds are prioritized.',
      'Creates an official public record of neighborhood safety and accessibility needs.',
      'Strengthens accountability by tracking whether promised projects reach construction.'
    ],
    eligibility: [
      'Open to all local residents, renters, homeowners, students, and business owners.',
      'No citizenship requirement or registration fee to attend or submit written comment.',
      'Virtual livestream testimony is available for residents unable to travel to City Hall.'
    ],
    requirements: [
      'Agenda item number from the published meeting packet (48 hours prior).',
      'Concise 2-minute spoken statement or written comment email.',
      'Optional speaker sign-up card submitted before the hearing starts.',
      'Supporting photos or intersection details (for infrastructure requests).'
    ],
    references: [
      { title: 'USA.gov — State & Local Government', url: 'https://www.usa.gov/state-local-governments', desc: 'Official directory of local government agencies and civic resources.' },
      { title: 'USA.gov — Contact Elected Officials', url: 'https://www.usa.gov/elected-officials', desc: 'Find your municipal, county, state, and federal representatives.' },
      { title: 'GovInfo — Official Public Documents', url: 'https://www.govinfo.gov/', desc: 'Browse authentic federal laws, budgets, and hearing records.' }
    ],
    relatedTopicIds: ['topic-reps', 'topic-records', 'topic-311'],
    keyFacts: [
      { label: 'Proposed Ward 4 Fund', value: '$1.4M' },
      { label: 'Public Comment Window', value: 'Closes Jan 15' },
      { label: 'Speaker Time', value: '2 min / resident' }
    ],
    steps: [
      'Review the agenda packet 48 hours before the meeting to note item numbers.',
      'Draft 3 concise points: your neighborhood location, the real-life impact, and a clear ask.',
      'Sign up for in-person or virtual testimony, or email written comments to the City Clerk.',
      'Log commitments and follow-up dates in your CivNote Journal immediately afterward.'
    ],
    relatedServiceIds: ['svc-crosswalk', 'svc-foia'],
    ctaScreen: 'engage',
    ctaSubTab: 'events',
    ctaLabel: 'Browse Public Hearings'
  },
  {
    id: 'topic-voting',
    title: 'Voting & Ballot Measures Guide',
    category: 'voting',
    tag: 'Elections',
    readTime: '5 min guide',
    impact: 'Essential',
    illustration: 'voting',
    summary: 'Compare local ballot measures, verify your polling place, and keep private pros-and-cons notes before Election Day.',
    introduction:
      'Voting is the most direct tool residents have to shape leadership, public school funding, transit investments, and local ballot measures. Preparing your registration status and researching each measure in advance makes Election Day fast and confident.',
    description:
      'Local elections often have the biggest everyday effect on schools, transit, parks, and housing—and are frequently decided by just a few hundred votes. Prepare ahead by reviewing neutral summaries, fiscal impacts, and your voter readiness checklist.',
    importancePoints: [
      'Local races and bond measures directly affect daily transit, schools, and property taxes.',
      'High voter turnout ensures neighborhood councils reflect the entire community.',
      'Informed voters avoid last-minute confusion on complex ballot wording.'
    ],
    eligibility: [
      'Must be a U.S. citizen and meet your state residency requirement.',
      'Must be at least 18 years old on or before Election Day.',
      'Must be registered by your state or municipal registration deadline.'
    ],
    requirements: [
      'Verified voter registration with current residential address.',
      'Acceptable photo or non-photo ID (depending on state rules).',
      'Confirmed polling precinct location or valid mail-in ballot envelope.',
      'Sample ballot or personal measure notes for reference inside the booth.'
    ],
    references: [
      { title: 'Vote.gov — Register & Check Status', url: 'https://vote.gov/', desc: 'Official federal portal to register to vote and confirm deadlines.' },
      { title: 'USA.gov — How to Vote & Find Polling Place', url: 'https://www.usa.gov/voting-and-elections', desc: 'Step-by-step official election guides, early voting, and absentee info.' },
      { title: 'EAC.gov — Election Assistance Commission', url: 'https://www.eac.gov/voters', desc: 'Official voter accessibility, mail ballot, and election security resources.' }
    ],
    relatedTopicIds: ['topic-budget', 'topic-community', 'topic-transit'],
    keyFacts: [
      { label: 'Ballot Measures', value: 'Measures A & B' },
      { label: 'Registration Deadline', value: 'Feb 8, 2027' },
      { label: 'Polling Hours', value: '7 AM – 8 PM' }
    ],
    steps: [
      'Confirm your current address on the voter registration roll.',
      'Read both the fiscal impact summary and pro/con statements for Measures A and B.',
      'Record your own questions or stances privately inside the CivNote Voter Guide.',
      'Set a calendar reminder for early drop-off or Election Day polling hours.'
    ],
    relatedServiceIds: ['svc-real-id', 'svc-transit'],
    ctaScreen: 'engage',
    ctaSubTab: 'voter',
    ctaLabel: 'Open Voter Toolkit'
  },
  {
    id: 'topic-311',
    title: 'Street Safety & 311 Reporting',
    category: 'neighborhood',
    tag: 'Neighborhood',
    readTime: '3 min guide',
    impact: 'Quick Win',
    illustration: 'street-311',
    summary: 'Submit effective 311 reports for streetlights, potholes, and crosswalks that get routed to crews faster.',
    introduction:
      'Municipal 311 services connect residents directly with Public Works, Sanitation, Parks, and Transportation crews for non-emergency neighborhood repairs. A well-documented report speeds up maintenance and builds a reliable record of street safety issues.',
    description:
      'Clear, specific 311 tickets dramatically speed up city repairs. Including the exact cross street, pole number, or a daytime photo helps dispatchers assign the right Public Works crew on the first visit—and creates a documented record if escalation is needed.',
    importancePoints: [
      'Prevents pedestrian injuries, cyclist crashes, and vehicle damage from road hazards.',
      'Creates timestamped evidence used to prioritize capital safety grants.',
      'Gives neighbors a transparent ticket number for follow-up with city officials.'
    ],
    eligibility: [
      'Any resident, commuter, student, or visitor can file a non-emergency 311 request.',
      'No account fee or property ownership required to report public-right-of-way issues.',
      'For immediate life-safety emergencies, always call 911 instead of 311.'
    ],
    requirements: [
      'Exact street address, nearest intersection, or landmark.',
      'Metal pole tag number or mile marker (when reporting lights or trails).',
      'Clear, concise description of the hazard and when it was observed.',
      'Optional daylight or dusk photo for faster crew verification.'
    ],
    references: [
      { title: 'NHTSA.gov — Pedestrian & Road Safety', url: 'https://www.nhtsa.gov/road-safety/pedestrian-safety', desc: 'Official federal safety standards for crosswalks and street lighting.' },
      { title: 'DOT.gov — Safe Streets & Roads for All', url: 'https://www.transportation.gov/grants/SS4A', desc: 'Federal grant program supporting local vision-zero street upgrades.' },
      { title: 'USA.gov — Report a Local Issue', url: 'https://www.usa.gov/local-governments', desc: 'Locate municipal service portals and 311 dispatch directories.' }
    ],
    relatedTopicIds: ['topic-transit', 'topic-budget', 'topic-reps'],
    keyFacts: [
      { label: 'Avg. Lighting Dispatch', value: '3–7 days' },
      { label: 'Urgent Hazards', value: 'Within 24 hrs' },
      { label: 'Auto-Logging', value: 'Synced to Journal' }
    ],
    steps: [
      'Note the exact street intersection, nearest house number, or metal pole tag.',
      'Capture a clear safety photo when safe to do so.',
      'Submit the ticket inside CivNote 311 Reporter to generate a tracking ID.',
      'Add a follow-up note or share the ticket number with your council office if delayed.'
    ],
    relatedServiceIds: ['svc-streetlight', 'svc-crosswalk', 'svc-bulk-trash'],
    ctaScreen: 'services',
    ctaSubTab: 'requests',
    ctaLabel: 'Track 311 Requests'
  },
  {
    id: 'topic-records',
    title: 'Public Records & Transparency (FOIA)',
    category: 'services',
    tag: 'Open Data',
    readTime: '4 min guide',
    impact: 'High Impact',
    illustration: 'records',
    summary: 'Request municipal contracts, traffic studies, and inspection logs to ground neighborhood advocacy in real data.',
    introduction:
      'Open-records laws—including the federal Freedom of Information Act (FOIA) and state/local sunshine statutes—give every person the right to inspect non-exempt government documents, contracts, budgets, and traffic studies.',
    description:
      'Residents have the right to inspect public records including meeting minutes, traffic counts, grant agreements, and vendor contracts. Well-scoped requests with date ranges and department names are usually answered fastest and at zero cost for digital copies.',
    importancePoints: [
      'Promotes transparent governance and helps residents verify official claims.',
      'Provides hard evidence (traffic counts, inspection logs) for community petitions.',
      'Strengthens local journalism, neighborhood associations, and budget oversight.'
    ],
    eligibility: [
      'Generally open to any person, resident, researcher, or organization.',
      'You do not need to state a personal reason to request public records.',
      'Some sensitive records (personal privacy, active investigations) may be redacted.'
    ],
    requirements: [
      'Specific description of the record (title, topic, or contract number).',
      'Department name and approximate date range to narrow the search.',
      'Valid contact email address for electronic delivery.',
      'Fee-waiver statement if requesting large paper batches for public benefit.'
    ],
    references: [
      { title: 'FOIA.gov — Freedom of Information Act Portal', url: 'https://www.foia.gov/', desc: 'Official U.S. guide to filing and tracking federal FOIA requests.' },
      { title: 'Data.gov — Open Government Data', url: 'https://data.gov/', desc: 'Free public datasets across transit, climate, health, and infrastructure.' },
      { title: 'USAspending.gov — Public Contracts & Grants', url: 'https://www.usaspending.gov/', desc: 'Official portal to inspect federal spending and municipal grants.' }
    ],
    relatedTopicIds: ['topic-budget', 'topic-services', 'topic-reps'],
    keyFacts: [
      { label: 'Acknowledgment', value: '5 business days' },
      { label: 'Digital Copy Fee', value: 'Free' },
      { label: 'Office', value: 'City Hall Rm 118' }
    ],
    steps: [
      'Identify the specific department and approximate date range for the document.',
      'Write a focused one-paragraph description rather than broad keyword searches.',
      'Request electronic delivery via email to avoid printing charges.',
      'Archive key findings inside your CivNote Journal to cite at hearings.'
    ],
    relatedServiceIds: ['svc-foia', 'svc-permit'],
    ctaScreen: 'services',
    ctaSubTab: 'directory',
    ctaLabel: 'Open FOIA Service Guide'
  },
  {
    id: 'topic-reps',
    title: 'Contacting Elected Officials Effectively',
    category: 'advocacy',
    tag: 'Advocacy',
    readTime: '3 min guide',
    impact: 'High Impact',
    illustration: 'community',
    summary: 'Reach local and state representatives with clear, respectful messages that staff actually log and escalate.',
    introduction:
      'Constituent communication helps elected representatives understand what is actually happening on neighborhood blocks. Short, respectful messages tied to a specific issue, bill, or city service request are logged and reviewed by legislative staff every week.',
    description:
      'Constituent offices tally resident messages by topic every week. Concise, personal notes that mention your neighborhood, a specific bill or intersection, and a clear request carry far more weight than generic copy-paste blasts.',
    importancePoints: [
      'Staff tally constituent views to brief council members before key votes.',
      'Constituent offices can help escalate delayed city permits or 311 tickets.',
      'Respectful thank-you notes build long-term trust with civic staff.'
    ],
    eligibility: [
      'Every resident—including students and non-voting community members—may contact officials.',
      'Constituent casework typically requires residing within that official’s district.'
    ],
    requirements: [
      'Your full name and neighborhood/ZIP code to confirm residency.',
      'Clear subject line naming the bill, hearing item, or street location.',
      'One concise personal paragraph stating the impact and your specific ask.',
      'Reference ticket ID (e.g., #CIV-2026-1042) if following up on a service issue.'
    ],
    references: [
      { title: 'USA.gov — Find Elected Officials', url: 'https://www.usa.gov/elected-officials', desc: 'Official lookup for federal, state, and local representatives.' },
      { title: 'Congress.gov — Legislation Tracker', url: 'https://www.congress.gov/', desc: 'Read bills, votes, and legislative schedules directly from the source.' },
      { title: 'USA.gov — How Laws Are Made', url: 'https://www.usa.gov/how-laws-are-made', desc: 'Official overview of the legislative process and public input points.' }
    ],
    relatedTopicIds: ['topic-budget', 'topic-311', 'topic-community'],
    keyFacts: [
      { label: 'Directory Coverage', value: 'Local & State' },
      { label: 'Ready Templates', value: '4 templates' },
      { label: 'Typical Reply', value: '3–5 business days' }
    ],
    steps: [
      'Confirm which representative serves your ward or legislative district.',
      'Choose a focused template inside CivNote (Support, Service Fix, Testimony, or Thanks).',
      'Add one personal sentence explaining why the issue matters on your block.',
      'Log the sent message in your journal with a reminder to follow up in a week.'
    ],
    relatedServiceIds: ['svc-library', 'svc-water'],
    ctaScreen: 'engage',
    ctaSubTab: 'reps',
    ctaLabel: 'Message Representatives'
  },
  {
    id: 'topic-transit',
    title: 'Transit, Mobility & Safe Streets',
    category: 'neighborhood',
    tag: 'Mobility',
    readTime: '4 min guide',
    impact: 'Medium Impact',
    illustration: 'transit',
    summary: 'Understand Measure B rapid bus upgrades, reduced-fare passes, and how to request neighborhood traffic calming.',
    introduction:
      'Accessible public transit and safe sidewalks expand economic opportunity, lower household commuting costs, and cut local traffic congestion. Residents can participate through corridor planning sessions, reduced-fare programs, and school-zone safety audits.',
    description:
      'Safer crosswalks and faster buses connect residents to schools, jobs, and clinics. Explore how Measure B funds signal priority on Route 12, check reduced-fare pass eligibility, and organize neighbor signatures for school-zone safety audits.',
    importancePoints: [
      'Shortens daily commute times for workers, students, and older adults.',
      'Improves air quality and reduces carbon emissions across busy corridors.',
      'Protects children and wheelchair users at high-volume intersections.'
    ],
    eligibility: [
      'Reduced-fare transit passes are open to students, seniors (65+), veterans, and qualifying riders.',
      'Traffic calming and crosswalk audit requests may be submitted by any neighborhood resident.'
    ],
    requirements: [
      'Government-issued photo ID and proof of eligibility (for reduced-fare pass).',
      'Digital headshot photo for smart transit card issuance.',
      'Peak-hour safety observation notes or intersection map pin (for audit requests).',
      'Optional neighbor support signatures to strengthen priority ranking.'
    ],
    references: [
      { title: 'Transit.dot.gov — Federal Transit Admin', url: 'https://www.transit.dot.gov/', desc: 'Official public transit standards, safety, and grant resources.' },
      { title: 'DOT.gov — Active Transportation Safety', url: 'https://www.transportation.gov/mission/health/active-transportation', desc: 'Guidance on walkable neighborhoods, bike lanes, and safe routes.' },
      { title: 'ADA.gov — Accessibility Standards', url: 'https://www.ada.gov/', desc: 'Official requirements for accessible curb ramps, buses, and sidewalks.' }
    ],
    relatedTopicIds: ['topic-311', 'topic-voting', 'topic-services'],
    keyFacts: [
      { label: 'Proposed Corridor Bond', value: '$48M (40% match)' },
      { label: 'Discounted Pass', value: '50% off fares' },
      { label: 'Audit Timeline', value: '15–30 days' }
    ],
    steps: [
      'Check eligibility for the Reduced-Fare Transit Pass if you are a student or senior.',
      'Document peak-hour speeding or blocked crosswalks with times and locations.',
      'Join the Measure B info session to review route maps and fiscal numbers.',
      'Endorse the Oak Ave School Zone Speed Table petition in the Engage tab.'
    ],
    relatedServiceIds: ['svc-transit', 'svc-crosswalk'],
    ctaScreen: 'engage',
    ctaSubTab: 'voice',
    ctaLabel: 'View Polls & Petitions'
  },
  {
    id: 'topic-community',
    title: 'Volunteering & Neighborhood Polls',
    category: 'advocacy',
    tag: 'Community Voice',
    readTime: '3 min guide',
    impact: 'Quick Win',
    illustration: 'community',
    summary: 'Turn civic curiosity into action through trail cleanups, coat drives, local petitions, and pulse polls.',
    introduction:
      'Civic participation extends beyond Election Day. Local volunteering, neighborhood polls, and community petitions build social trust and surface shared priorities long before formal policy proposals reach City Council.',
    description:
      'Strong neighborhoods start with residents showing up together. From seasonal cleanup sweeps to quick pulse polls that guide association priorities, small consistent contributions add up across the year.',
    importancePoints: [
      'Maintains shared parks, trails, and libraries while welcoming new neighbors.',
      'Gives local groups measurable support totals when presenting petitions.',
      'Tracks verifiable community service hours for students and civic leaders.'
    ],
    eligibility: [
      'Open to all ages and backgrounds (youth volunteers may need guardian consent for field events).',
      'Local pulse polls welcome feedback from all neighborhood residents.'
    ],
    requirements: [
      'RSVP confirmation so organizers can prepare gloves, tools, or flyers.',
      'Weather-appropriate clothing and closed-toe shoes for outdoor cleanups.',
      'Optional service-hour sign-off sheet if tracking volunteer credit.'
    ],
    references: [
      { title: 'AmeriCorps.gov — Volunteer Opportunities', url: 'https://americorps.gov/serve', desc: 'Official national portal for community service and local volunteering.' },
      { title: 'EPA.gov — Community Cleanup Resources', url: 'https://www.epa.gov/cleanups', desc: 'Environmental guidance for safe neighborhood and trail stewardship.' },
      { title: 'Ready.gov — Community Preparedness', url: 'https://www.ready.gov/get-involved', desc: 'Find local CERT teams and neighborhood resilience volunteering.' }
    ],
    relatedTopicIds: ['topic-reps', 'topic-voting', 'topic-budget'],
    keyFacts: [
      { label: 'Active Petitions', value: '2 open' },
      { label: 'Live Pulse Polls', value: '2 polls' },
      { label: 'Upcoming Cleanups', value: 'Jan 10' }
    ],
    steps: [
      'Vote in the active Ward 4 capital priority poll.',
      'Endorse a local petition that aligns with your neighborhood needs.',
      'RSVP for the Riverbend Winter Trail Cleanup or another local event.',
      'Record your service hours and reflections to unlock milestone badges.'
    ],
    relatedServiceIds: ['svc-library', 'svc-clinic'],
    ctaScreen: 'engage',
    ctaSubTab: 'voice',
    ctaLabel: 'Vote in Polls'
  },
  {
    id: 'topic-services',
    title: 'Everyday City Services & Permits',
    category: 'services',
    tag: 'Gov Services',
    readTime: '4 min guide',
    impact: 'Essential',
    illustration: 'records',
    summary: 'Save time at City Hall with step-by-step checklists for passports, Real ID, utility relief, and home permits.',
    introduction:
      'Government services touch everyday milestones—from renewing a passport or upgrading to Real ID to applying for winter utility relief or pulling residential home-improvement permits. Proper document preparation eliminates wasted trips and delays.',
    description:
      'Nothing stalls an errand faster than missing one proof of address or photocopied ID. Use CivNote’s interactive document checklists to prepare every required item before visiting City Hall, the DMV, or Utilities Plaza.',
    importancePoints: [
      'Reduces repeat appointments and prevents rejected permit or ID applications.',
      'Helps qualifying households claim utility discounts and free library resources.',
      'Keeps renewal dates, fees, and confirmation records organized offline.'
    ],
    eligibility: [
      'Passport, Real ID, and vital record rules vary by citizenship and residency status.',
      'Utility rate relief programs use household income tiers verified yearly.',
      'Building permits apply to residential property owners or licensed contractors.'
    ],
    requirements: [
      'Valid government-issued photo ID and proof of residential address.',
      'Completed official application form (e.g., DS-11/DS-82 for passports).',
      'Project site drawing or contractor license (for home renovation permits).',
      'Applicable payment receipt or income-relief verification documents.'
    ],
    references: [
      { title: 'Travel.State.gov — Official U.S. Passports', url: 'https://travel.state.gov/content/travel/en/passports.html', desc: 'Official forms, fees, photo rules, and passport processing times.' },
      { title: 'DHS.gov — REAL ID Information', url: 'https://www.dhs.gov/real-id', desc: 'Official federal compliance dates and acceptable ID requirements.' },
      { title: 'USA.gov — Government Benefits & Services', url: 'https://www.usa.gov/benefits', desc: 'Find official housing, utility, healthcare, and financial assistance.' }
    ],
    relatedTopicIds: ['topic-records', 'topic-311', 'topic-transit'],
    keyFacts: [
      { label: 'Catalogued Services', value: '12 guides' },
      { label: 'Online Options', value: '12 available' },
      { label: 'Checklist Sync', value: 'Saved offline' }
    ],
    steps: [
      'Search the Services Directory for your task (passport, water bill, permit, or clinic).',
      'Bookmark frequently used departments so they appear in your Saved hub.',
      'Check off required documents one by one inside the interactive prep modal.',
      'Send your completed checklist to the Journal if you need a confirmation record.'
    ],
    relatedServiceIds: ['svc-passport', 'svc-real-id', 'svc-water', 'svc-permit'],
    ctaScreen: 'services',
    ctaSubTab: 'directory',
    ctaLabel: 'Browse All Services'
  }
];

export const FEATURED_TOPICS = EXPLORE_TOPICS.slice(0, 6).map((t) => ({
  id: t.id,
  title: t.title,
  tag: t.tag,
  description: t.summary,
  targetScreen: 'explore',
  targetSubTab: t.id,
  stat: t.readTime,
  gradient:
    t.illustration === 'voting'
      ? 'linear-gradient(135deg, #0B2545 0%, #1565C0 100%)'
      : t.illustration === 'street-311'
      ? 'linear-gradient(135deg, #0284C7 0%, #38BDF8 100%)'
      : t.illustration === 'records'
      ? 'linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%)'
      : t.illustration === 'transit'
      ? 'linear-gradient(135deg, #0B2545 0%, #0284C7 100%)'
      : t.illustration === 'community'
      ? 'linear-gradient(135deg, #0369A1 0%, #0EA5E9 100%)'
      : 'linear-gradient(135deg, #071C36 0%, #1565C0 100%)',
  icon:
    t.illustration === 'voting'
      ? 'vote'
      : t.illustration === 'street-311'
      ? 'alert'
      : t.illustration === 'records'
      ? 'file'
      : t.illustration === 'transit'
      ? 'megaphone'
      : t.illustration === 'community'
      ? 'users'
      : 'landmark'
}));

export const REQUIREMENT_CATEGORIES = [
  { id: 'all', label: 'All Kits' },
  { id: 'id-docs', label: 'ID & Records' },
  { id: 'voting', label: 'Voting' },
  { id: 'property', label: 'Property & Utilities' },
  { id: 'roads', label: 'Transit' },
  { id: 'governance', label: 'Open Records' },
  { id: 'business', label: 'Business' }
];

export const REQUIREMENT_KITS = [
  {
    id: 'req-passport',
    title: 'Passport Application & Renewal',
    category: 'id-docs',
    department: 'City Clerk & Vital Services',
    processingTime: '4–6 weeks standard',
    fee: '$130 renewal / $165 new',
    eligibility: [
      'U.S. citizen by birth or naturalization.',
      'Valid prior passport undamaged (required for mail-in DS-82 renewal).',
      'First-time and minor applicants must apply in person.'
    ],
    documents: [
      { id: 'pp-1', label: 'Completed DS-11 (new) or DS-82 (renewal) application form', required: true },
      { id: 'pp-2', label: 'Original proof of citizenship (birth certificate or prior passport)', required: true },
      { id: 'pp-3', label: 'Valid government photo ID + front/back photocopy', required: true },
      { id: 'pp-4', label: 'One recent 2×2 inch color passport photo (white background)', required: true },
      { id: 'pp-5', label: 'Check, money order, or card payment receipt for fees', required: true },
      { id: 'pp-6', label: 'Expedited travel proof (optional, for 2-week rush)', required: false }
    ]
  },
  {
    id: 'req-real-id',
    title: 'Real ID & Driver License Upgrade',
    category: 'id-docs',
    department: 'Department of Motor Vehicles',
    processingTime: '10–14 business days',
    fee: '$38 standard / $52 Real ID',
    eligibility: [
      'Current resident of the state with a verifiable home address.',
      'Legal presence or lawful status documentation required for Real ID.',
      'Must visit an Eastside Service Center in person for first-time upgrade.'
    ],
    documents: [
      { id: 'ri-1', label: 'Current driver license or state ID card', required: true },
      { id: 'ri-2', label: 'Original identity document (passport or certified birth certificate)', required: true },
      { id: 'ri-3', label: 'Social Security card, W-2, or official SSN verification', required: true },
      { id: 'ri-4', label: 'Two proofs of residential address (utility bill, lease, bank statement)', required: true },
      { id: 'ri-5', label: 'DMV appointment confirmation QR code', required: false }
    ]
  },
  {
    id: 'req-voter',
    title: 'Voter Registration & Election Day',
    category: 'voting',
    department: 'Board of Elections',
    processingTime: 'Active in 5–10 days',
    fee: 'Free civic right',
    eligibility: [
      'U.S. citizen residing in the voting precinct.',
      'At least 18 years old on or before Election Day.',
      'Registered before the municipal deadline (Feb 8, 2027).'
    ],
    documents: [
      { id: 'vt-1', label: 'Verified residential address on voter roll', required: true },
      { id: 'vt-2', label: 'Acceptable photo ID or proof of residency (if required)', required: true },
      { id: 'vt-3', label: 'Confirmed Ward 4 polling location & hours (7 AM – 8 PM)', required: true },
      { id: 'vt-4', label: 'Reviewed sample ballot & Measure A / B notes', required: false },
      { id: 'vt-5', label: 'Signed mail-in envelope & postmark reminder (if voting by mail)', required: false }
    ]
  },
  {
    id: 'req-utility-relief',
    title: 'Water & Utility Rate Relief',
    category: 'property',
    department: 'Municipal Utilities Authority',
    processingTime: '3 business days review',
    fee: 'Free application',
    eligibility: [
      'Named residential account holder at the service address.',
      'Household income within published winter assistance tier.',
      'Must renew eligibility verification once per calendar year.'
    ],
    documents: [
      { id: 'ur-1', label: 'Recent water/sewer statement showing account number', required: true },
      { id: 'ur-2', label: 'Government-issued photo ID of account holder', required: true },
      { id: 'ur-3', label: 'Proof of household income (pay stubs, tax return, or benefit letter)', required: true },
      { id: 'ur-4', label: 'Leak inspection receipt (optional, for bill credit)', required: false }
    ]
  },
  {
    id: 'req-permit',
    title: 'Home Renovation & Building Permit',
    category: 'property',
    department: 'Department of Planning & Zoning',
    processingTime: '7–15 business days',
    fee: 'From $75',
    eligibility: [
      'Property owner or authorized licensed contractor for the parcel.',
      'Project must conform to local residential zoning & setback limits.',
      'Required for electrical, plumbing, roof, solar, deck, or ADU work.'
    ],
    documents: [
      { id: 'bp-1', label: 'Scaled site plan or architectural project drawing', required: true },
      { id: 'bp-2', label: 'Property owner authorization signature form', required: true },
      { id: 'bp-3', label: 'Contractor license & insurance certificate (if hiring)', required: false },
      { id: 'bp-4', label: 'Scope of work summary & estimated project valuation', required: true },
      { id: 'bp-5', label: 'Field inspection contact phone number', required: true }
    ]
  },
  {
    id: 'req-transit-pass',
    title: 'Reduced-Fare Transit Pass',
    category: 'roads',
    department: 'Harborview Transit Authority',
    processingTime: 'Same day / 7 days mail',
    fee: '$0 card (50% fare off)',
    eligibility: [
      'Enrolled K–12 or college students, seniors (65+), veterans, or qualifying riders.',
      'Must be renewed every 2 years or upon graduation.'
    ],
    documents: [
      { id: 'tp-1', label: 'Government photo ID with date of birth', required: true },
      { id: 'tp-2', label: 'Eligibility proof (student ID, Medicare card, or veteran card)', required: true },
      { id: 'tp-3', label: 'Clear digital headshot photo for smart transit card', required: true },
      { id: 'tp-4', label: 'Completed reduced-fare application form', required: true }
    ]
  },
  {
    id: 'req-foia',
    title: 'Public Records Request (FOIA)',
    category: 'governance',
    department: 'Office of Transparency & Records',
    processingTime: '5 business days ack.',
    fee: 'Free digital copies',
    eligibility: [
      'Open to any person, resident, journalist, or community group.',
      'No personal justification required to inspect public records.',
      'Sensitive personal privacy or active legal items may be redacted.'
    ],
    documents: [
      { id: 'fo-1', label: 'Clear description of requested record, contract, or report', required: true },
      { id: 'fo-2', label: 'Target city department & approximate date range', required: true },
      { id: 'fo-3', label: 'Valid email address for free digital delivery', required: true },
      { id: 'fo-4', label: 'Public-benefit fee waiver note (if requesting paper copies)', required: false }
    ]
  },
  {
    id: 'req-business',
    title: 'Small Business / Home Office License',
    category: 'business',
    department: 'Economic Development Desk',
    processingTime: '5–10 business days',
    fee: '$45 annual (micro)',
    eligibility: [
      'Operating a commercial, freelance, or home-based business within city limits.',
      'Home occupations must comply with quiet-hours & parking guidelines.'
    ],
    documents: [
      { id: 'bl-1', label: 'Business name registration or federal EIN', required: true },
      { id: 'bl-2', label: 'Operating street address & zoning compliance check', required: true },
      { id: 'bl-3', label: 'Basic industry / activity classification code', required: true },
      { id: 'bl-4', label: 'Annual licensing fee payment confirmation', required: true }
    ]
  }
];

export const CIVIC_GUIDES = [
  {
    id: 'guide-town-hall',
    title: 'How to Speak at a Town Hall',
    tag: 'Public Input',
    duration: '10 min walkthrough',
    summary: 'Follow 5 simple steps to prepare, attend, and share your voice at a city council or budget hearing.',
    ctaScreen: 'engage',
    ctaSubTab: 'events',
    ctaLabel: 'Browse Meetings',
    steps: [
      {
        title: 'Find the Meeting & Agenda',
        explanation:
          'Check the upcoming public hearing schedule and download the published agenda packet at least 48 hours before the meeting. Write down the exact item number related to your topic.',
        tip: 'Most municipal meetings offer both in-person seating and a live video stream.',
        duration: '2 min'
      },
      {
        title: 'Organize 3 Clear Talking Points',
        explanation:
          'Structure a short statement that fits within the typical 2-minute speaker limit: state your neighborhood, explain how the issue affects daily life, and finish with one specific request.',
        tip: 'Read your draft aloud once with a phone timer so you do not get cut off.',
        duration: '3 min'
      },
      {
        title: 'Sign Up to Speak Early',
        explanation:
          'Arrive 15 minutes early (or join the virtual queue) to submit a speaker card with your name and agenda item number. Prefer not to speak aloud? Email written testimony to the City Clerk.',
        tip: 'Written comments submitted before the deadline carry equal weight in the official record.',
        duration: '2 min'
      },
      {
        title: 'Deliver Your Testimony Calmly',
        explanation:
          'When called, walk to the microphone, greet the council members, state your name and ward, and speak clearly at a steady pace. Thank them for their time when finished.',
        tip: 'Even a respectful 60-second statement makes a strong impression.',
        duration: '2 min'
      },
      {
        title: 'Log Notes & Track Follow-Up',
        explanation:
          'Immediately record any promises, revision deadlines, or staff contact names inside your CivNote Journal so you can check back before the final vote.',
        tip: 'Share your short summary with neighbors so more voices join the next session.',
        duration: '1 min'
      }
    ]
  },
  {
    id: 'guide-311',
    title: 'How to Report a 311 Civic Issue',
    tag: 'Neighborhood',
    duration: '6 min walkthrough',
    summary: 'Step-by-step instructions to submit clear non-emergency reports that get fixed faster.',
    ctaScreen: 'services',
    ctaSubTab: 'requests',
    ctaLabel: 'Open 311 Tracker',
    steps: [
      {
        title: 'Confirm It Is Non-Emergency',
        explanation:
          'Use 311 for potholes, dark streetlights, faded crosswalks, fallen branches, and missed trash pickup. If there is an active danger, fire, or medical emergency, always call 911 instead.',
        tip: 'Downed live power lines should always be treated as an emergency.',
        duration: '1 min'
      },
      {
        title: 'Pinpoint the Exact Location',
        explanation:
          'Write down the nearest street address or cross streets. For streetlight outages or trail issues, look for the metal pole tag number or mile marker.',
        tip: 'Specific locations let crews locate and repair the problem on the first trip.',
        duration: '1 min'
      },
      {
        title: 'Capture a Helpful Photo',
        explanation:
          'When it is safe to do so, snap a clear photo showing the size or severity of the issue along with surrounding street context.',
        tip: 'Take streetlight photos at dusk when both the outage and pole are visible.',
        duration: '1 min'
      },
      {
        title: 'Submit Your 311 Ticket',
        explanation:
          'Open Report 311 in CivNote, pick the issue category, choose a priority level, attach your photo, and submit. Save the generated tracking number (like #CIV-2026-1043).',
        tip: 'Leave the auto-journal checkbox on to keep a permanent copy in your notes.',
        duration: '2 min'
      },
      {
        title: 'Follow Progress & Escalate if Needed',
        explanation:
          'Check status updates over the next 3–7 business days. If a safety hazard remains unresolved past its target window, share your ticket ID with your Ward representative.',
        tip: 'Use CivNote’s Service Fix outreach template to send a polite status check.',
        duration: '1 min'
      }
    ]
  },
  {
    id: 'guide-voting',
    title: 'How to Register & Prepare to Vote',
    tag: 'Elections',
    duration: '8 min walkthrough',
    summary: 'Walk through verifying your registration, researching ballot measures, and voting with confidence.',
    ctaScreen: 'engage',
    ctaSubTab: 'voter',
    ctaLabel: 'Open Voter Guide',
    steps: [
      {
        title: 'Check Your Registration Status',
        explanation:
          'Confirm that your full legal name and current residential address match your state voter roll—especially if you moved, changed names, or recently turned 18.',
        tip: 'Verify at least 30 days before Election Day to beat registration cutoffs.',
        duration: '2 min'
      },
      {
        title: 'Confirm Your Polling Place & Hours',
        explanation:
          'Look up your assigned precinct location, early voting sites, and official ballot drop-off boxes. Note opening and closing times so you can plan around work or class.',
        tip: 'Early voting days typically have much shorter lines than Election Day evenings.',
        duration: '1 min'
      },
      {
        title: 'Review Sample Ballot & Measures',
        explanation:
          'Read neutral summaries, fiscal impacts, and pro/con arguments for local ballot measures like Measure A and Measure B ahead of time.',
        tip: 'Jot down your private stances inside CivNote’s Voter Guide.',
        duration: '3 min'
      },
      {
        title: 'Prepare Required ID & Plan',
        explanation:
          'Check whether your precinct asks for photo or residency ID, place it in your bag the night before, and choose a specific time window to cast your vote.',
        tip: 'If voting by mail, double-check your signature matches your registration record.',
        duration: '1 min'
      },
      {
        title: 'Cast Your Vote & Save Reminder',
        explanation:
          'Vote in person or drop off your sealed ballot before the deadline. Record your participation in your CivNote Journal to celebrate the milestone.',
        tip: 'Ask a friend or neighbor to join you—shared reminders boost turnout.',
        duration: '1 min'
      }
    ]
  },
  {
    id: 'guide-foia',
    title: 'How to Request Public Records (FOIA)',
    tag: 'Open Data',
    duration: '7 min walkthrough',
    summary: 'Learn the exact process for requesting official city budgets, traffic studies, and contracts.',
    ctaScreen: 'services',
    ctaSubTab: 'directory',
    ctaLabel: 'View FOIA Service',
    steps: [
      {
        title: 'Identify the Record & Department',
        explanation:
          'Name the specific government department that holds the record (e.g., Transportation, Planning, or City Clerk) and check if the document is already posted online.',
        tip: 'Narrow requests with clear dates are answered much faster.',
        duration: '2 min'
      },
      {
        title: 'Write a Focused Description',
        explanation:
          'Describe the contract, traffic count, or inspection report in one clear paragraph including a start and end date range instead of broad search terms.',
        tip: 'Ask for digital PDF or spreadsheet delivery to avoid printing fees.',
        duration: '2 min'
      },
      {
        title: 'Submit & Save Confirmation',
        explanation:
          'Send your request through the Office of Transparency & Records portal or email. Record the submission date and reference number in CivNote.',
        tip: 'Most municipal offices must acknowledge receipt within 5 business days.',
        duration: '1 min'
      },
      {
        title: 'Review & Archive Key Findings',
        explanation:
          'When documents arrive, summarize key numbers or dates inside your journal so you can cite accurate facts at hearings or share updates with neighbors.',
        tip: 'Highlight any missing dates if you need to request a quick follow-up.',
        duration: '2 min'
      }
    ]
  },
  {
    id: 'guide-documents',
    title: 'How to Apply for Passport or Real ID',
    tag: 'ID & Records',
    duration: '6 min walkthrough',
    summary: 'Prepare every required proof of identity and address so your appointment goes smoothly.',
    ctaScreen: 'requirements',
    ctaSubTab: null,
    ctaLabel: 'Open Checklists',
    steps: [
      {
        title: 'Choose the Right Application Type',
        explanation:
          'Decide whether you qualify for a mail-in passport renewal (DS-82) or need an in-person appointment (DS-11 for new passports or first-time Real ID upgrades).',
        tip: 'Always apply 2–3 months ahead of planned international or domestic travel.',
        duration: '1 min'
      },
      {
        title: 'Gather Original Documents',
        explanation:
          'Collect original proof of citizenship/identity, Social Security verification, and two recent proofs of residential address (utility bill, lease, or bank statement).',
        tip: 'Bring front-and-back photocopies alongside every original document.',
        duration: '2 min'
      },
      {
        title: 'Check Off Every Requirement',
        explanation:
          'Open the CivNote Requirements section to tick off each item and verify your passport photo, form signatures, and payment method before leaving home.',
        tip: 'Wait to sign DS-11 until the acceptance clerk asks you to sign in person.',
        duration: '2 min'
      },
      {
        title: 'Book Appointment & Track Delivery',
        explanation:
          'Reserve your slot at City Hall or the DMV, save your QR confirmation code, and track mail delivery (typically 10–14 days for Real ID, 4–6 weeks for standard passports).',
        tip: 'Save your renewal year in your journal so you never get caught with an expired ID.',
        duration: '1 min'
      }
    ]
  }
];

export const EXAMPLE_CATEGORIES = [
  { id: 'all', label: 'All Scenarios' },
  { id: 'safety', label: 'Street Safety & 311' },
  { id: 'community', label: 'Community & Services' },
  { id: 'voting', label: 'Elections & Policy' },
  { id: 'transparency', label: 'Open Records' }
];

export const CIVIC_EXAMPLES = [
  {
    id: 'ex-streetlights',
    title: 'Dark Streetlights Outside an Evening Bus Stop',
    category: 'safety',
    tag: '311 & Lighting',
    location: 'Maple Ave & 4th St',
    timeframe: 'Resolved in 6 days',
    impact: 'High Safety Impact',
    illustration: 'street-311',
    summary: 'Two consecutive lamp posts went dark after a windstorm, leaving evening commuters walking in shadows.',
    problem:
      'For three evenings in a row after a windstorm, two streetlamps directly beside the east crosswalk on Maple Ave stayed completely dark. Commuters stepping off Route 12 after 6:00 PM had trouble spotting turning cars and uneven pavement.',
    whyItMatters:
      'Well-lit bus stops and crosswalks dramatically reduce pedestrian near-misses during winter evenings and make transit safer for shift workers, students, and older adults.',
    possibleActions: [
      {
        title: 'Log a Precise 311 Ticket',
        effort: '3 mins',
        detail: 'Record the exact intersection, metal pole numbers (#408B & #409B), and attach a dusk photo so electrical crews can bring the right ballast parts.'
      },
      {
        title: 'Share Ticket ID with Neighbors',
        effort: '5 mins',
        detail: 'Post the #CIV tracking number in your block chat so others can confirm the outage without filing duplicate tickets or losing momentum.'
      },
      {
        title: 'Send a Brief Ward Office Note',
        effort: '5 mins',
        detail: 'Email your council member’s constituent liaison referencing the ticket ID if the safety hazard remains open beyond 5 business days.'
      }
    ],
    outcome:
      'The ticket was assigned to the Ward 4 night electrical crew within 48 hours and both ballasts were replaced on day 6. Residents confirmed bright, even crosswalk lighting that same evening.',
    lessons: [
      'Including the metal pole tag number eliminates guesswork for dispatch.',
      'Tracking the ticket ID in your journal makes polite follow-up effortless.'
    ],
    ctaScreen: 'services',
    ctaSubTab: 'requests',
    ctaLabel: 'File or Track 311 Ticket'
  },
  {
    id: 'ex-library',
    title: 'Saving Sunday Hours at a Neighborhood Library',
    category: 'community',
    tag: 'Community Advocacy',
    location: 'Riverbend Branch Library',
    timeframe: '6-month pilot won',
    impact: 'Broad Community Impact',
    illustration: 'community',
    summary: 'Working families and students organized to restore Sunday study and computer access at their local branch.',
    problem:
      'Due to staffing shortages and draft budget shifts, Riverbend Branch Library dropped Sunday opening hours. Students preparing for exams and households relying on free Wi-Fi and printers lost their only full weekend access day.',
    whyItMatters:
      'Branch libraries act as free learning centers, job-search hubs, and safe cooling/warming spaces for residents across every income level.',
    possibleActions: [
      {
        title: 'Start or Endorse a Local Petition',
        effort: '10 mins',
        detail: 'Collect measurable neighborhood signatures showing clear weekend demand from parents, teens, and seniors.'
      },
      {
        title: 'Email Your Council Member',
        effort: '5 mins',
        detail: 'Send a short, personal note describing how Sunday hours help your household or students on your block.'
      },
      {
        title: 'Speak at the Library Board Hearing',
        effort: '15 mins',
        detail: 'Share a respectful 2-minute story during public testimony and bring your petition count.'
      }
    ],
    outcome:
      'After 600+ resident endorsements and 18 testimonies, the Library Board approved a funded 6-month Sunday pilot extension running 12:00 PM – 5:00 PM.',
    lessons: [
      'Pairing personal stories with a signature count persuades boards quickly.',
      'Sending a thank-you note after a win strengthens relationships for future budgets.'
    ],
    ctaScreen: 'engage',
    ctaSubTab: 'voice',
    ctaLabel: 'View Petitions & Polls'
  },
  {
    id: 'ex-crosswalk',
    title: 'Faded Crosswalk Outside an Elementary School',
    category: 'safety',
    tag: 'Safe Streets',
    location: 'Oak Ave & Cedar Elementary',
    timeframe: 'Added to Q1 striping',
    impact: 'Child Safety Impact',
    illustration: 'transit',
    summary: 'Parents noticed drivers speeding past a nearly invisible school-zone zebra crossing during morning drop-off.',
    problem:
      'Heavy rain and rush-hour traffic had worn down the white zebra bars on Oak Ave right outside Cedar Elementary. Drivers frequently rolled through the crosswalk because markings were barely visible on overcast mornings.',
    whyItMatters:
      'Children crossing busy neighborhood corridors need high-contrast paint, daylighted sightlines, and slower vehicle speeds to reach school safely.',
    possibleActions: [
      {
        title: 'Document Peak Drop-Off Times',
        effort: '5 mins',
        detail: 'Note exact times (e.g., 7:45–8:20 AM) and take a safe sidewalk photo showing how faded the paint appears from driver eye level.'
      },
      {
        title: 'Request a Road Safety Audit',
        effort: '10 mins',
        detail: 'Submit a Crosswalk & Road Safety Audit request through Transportation & Mobility asking for high-visibility thermoplastic striping.'
      },
      {
        title: 'Coordinate Parent Support',
        effort: '10 mins',
        detail: 'Share your notes with the PTA and School Board Trustee so school safety stays on the Q1 capital agenda.'
      }
    ],
    outcome:
      'Traffic engineering reviewed the peak-hour notes and placed the intersection into the Q1 high-visibility restriping batch, plus evaluated LED flashing beacons under the FY2027 budget.',
    lessons: [
      'Time-specific safety observations help engineers prioritize school zones.',
      'Combining 311 requests with School Board outreach unlocks capital funding.'
    ],
    ctaScreen: 'guidance',
    ctaSubTab: 'guide-311',
    ctaLabel: 'Follow 311 Guide'
  },
  {
    id: 'ex-transit-bond',
    title: 'Fact-Checking a Local Transit Bond Measure',
    category: 'voting',
    tag: 'Ballot Research',
    location: 'Citywide — Measure B',
    timeframe: '1 evening review',
    impact: 'Informed Vote',
    illustration: 'voting',
    summary: 'A commuter compared tax costs, grant matches, and weekday bus headways before voting on Measure B.',
    problem:
      'Yard signs and online debates around Proposed Measure B (Riverfront Rapid Bus Corridor) made conflicting claims about cost and construction delays, leaving many voters unsure what the bond would actually fund.',
    whyItMatters:
      'Bond measures commit municipal budgets for 10–15 years. Checking primary fiscal statements lets residents weigh everyday transit gains against tax impacts calmly.',
    possibleActions: [
      {
        title: 'Read the Official Fiscal Impact Summary',
        effort: '10 mins',
        detail: 'Review the neutral city breakdown showing the estimated $2.85/month household impact and the 40% state matching grant.'
      },
      {
        title: 'Attend the Measure B Info Session',
        effort: '45 mins',
        detail: 'Watch the transit authority corridor walkthrough livestream and ask how Route 12 wait times will change during peak hours.'
      },
      {
        title: 'Record Private Pros & Cons',
        effort: '5 mins',
        detail: 'Save your unbiased notes inside CivNote’s Voter Guide so you can revisit them right before Election Day.'
      }
    ],
    outcome:
      'By verifying official numbers instead of social media slogans, the resident felt confident explaining Measure B trade-offs accurately at a neighborhood coffee chat.',
    lessons: [
      'Primary fiscal statements clarify real monthly cost quickly.',
      'Keeping personal pros/cons notes prevents last-minute confusion in the booth.'
    ],
    ctaScreen: 'engage',
    ctaSubTab: 'voter',
    ctaLabel: 'Open Voter Toolkit'
  },
  {
    id: 'ex-foia-park',
    title: 'Checking Delays on a Neighborhood Park Repair',
    category: 'transparency',
    tag: 'Open Records',
    location: 'Riverbend Trail South',
    timeframe: 'Delivered in 5 days',
    impact: 'Accountability',
    illustration: 'records',
    summary: 'Residents requested the maintenance schedule and contract timeline after a trail bridge remained closed.',
    problem:
      'A popular wooden footbridge along Riverbend Trail stayed fenced off for four months with no posted completion date, frustrating cyclists, joggers, and dog walkers who had to take a long road detour.',
    whyItMatters:
      'Transparent project timelines keep trust high between residents and city agencies—and help communities spot permitting or vendor bottlenecks early.',
    possibleActions: [
      {
        title: 'File a Focused FOIA Request',
        effort: '5 mins',
        detail: 'Ask specifically for the repair inspection log and contractor milestone schedule covering the past 6 months.'
      },
      {
        title: 'Request Electronic Delivery',
        effort: '1 min',
        detail: 'Opt for free PDF/email copies to avoid paper printing fees and get the fastest response.'
      },
      {
        title: 'Summarize Dates for Neighbors',
        effort: '10 mins',
        detail: 'Archive the confirmed reopening window in your CivNote Journal and share a clear update at the next park cleanup.'
      }
    ],
    outcome:
      'City records arrived digitally in 5 business days revealing a delayed lumber shipment and a confirmed reopening date three weeks out—eliminating months of rumor.',
    lessons: [
      'Focused date-range requests are usually answered fast and free.',
      'Sharing verified facts keeps community conversations constructive.'
    ],
    ctaScreen: 'guidance',
    ctaSubTab: 'guide-foia',
    ctaLabel: 'Follow FOIA Guide'
  },
  {
    id: 'ex-budget-testimony',
    title: 'Speaking Up at the Annual Capital Budget Hearing',
    category: 'community',
    tag: 'Town Hall',
    location: 'Civic Center Annex, Room 204',
    timeframe: 'Before Jan 15 deadline',
    impact: 'Long-Term Funding',
    illustration: 'town-hall',
    summary: 'A first-time attendee turned daily walking notes into clear 2-minute testimony for safer sidewalks.',
    problem:
      'Many residents avoid public budget hearings because they feel intimidating or too technical. As a result, neighborhoods that rarely attend often miss out on multi-year sidewalk and shade-tree funding.',
    whyItMatters:
      'Showing up with concrete local examples puts everyday safety needs directly in front of the officials deciding next year’s spending priorities.',
    possibleActions: [
      {
        title: 'Review the Ward 4 Budget Line Item',
        effort: '10 mins',
        detail: 'Spot the proposed $1.4M LED crosswalk beacon fund in the agenda packet before the hearing.'
      },
      {
        title: 'Draft a 2-Minute Testimony',
        effort: '10 mins',
        detail: 'Cover who you are, which two intersections need lighting most, and why early prioritization matters.'
      },
      {
        title: 'Follow Up With Photos',
        effort: '5 mins',
        detail: 'Email requested intersection photos to Public Works before the January 15 comment cutoff.'
      }
    ],
    outcome:
      'Staff explicitly thanked the resident for specific block photos and logged both intersections for engineering review ahead of the final budget draft.',
    lessons: [
      'You do not need to be a policy expert to give compelling testimony.',
      'Two minutes and one concrete example is often all it takes to be heard.'
    ],
    ctaScreen: 'guidance',
    ctaSubTab: 'guide-town-hall',
    ctaLabel: 'Follow Town Hall Guide'
  }
];

export function formatShortDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr + 'T00:00:00');
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function getCategoryMeta(id) {
  return JOURNAL_CATEGORIES.find((c) => c.id === id) || JOURNAL_CATEGORIES[0];
}

export function daysUntil(dateStr) {
  const target = new Date(dateStr + 'T00:00:00');
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.ceil((target - today) / (1000 * 60 * 60 * 24));
}
