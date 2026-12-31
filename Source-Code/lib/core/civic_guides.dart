import '../models/civic_guide.dart';

const List<CivicGuide> kCivicGuides = [
  CivicGuide(
    id: 'voter-registration',
    title: 'Voter Registration',
    category: 'Elections',
    summary:
        'Registering on the electoral roll ensures you can vote in local, regional, and national elections and keep your address details accurate.',
    requirements: [
      'Meet the minimum legal voting age and citizenship requirements.',
      'Valid government-issued photo identification.',
      'Current proof of residential address (utility bill, lease, or bank statement).',
      'Recent passport-size photograph (if filing on paper or where requested).',
    ],
    steps: [
      'Check your current registration status on your official election authority portal.',
      'Confirm the registration deadline for the upcoming election.',
      'Complete the online or paper voter registration form with accurate personal details.',
      'Attach or upload required identity and address verification documents.',
      'Submit the application and save the acknowledgement or reference number.',
      'Verify your name and polling station once the updated electoral roll is published.',
    ],
    examples: [
      'Registering for the first time before a municipal election after turning eligible age.',
      'Updating your constituency address after moving to a new neighborhood.',
      'Correcting a misspelled name on an existing voter ID card.',
    ],
    references: [
      'Local or National Election Commission official portal',
      'Electoral Registration Office helpdesk / citizen service center',
    ],
    contact: 'Local Electoral Registration Office',
  ),
  CivicGuide(
    id: 'town-halls',
    title: 'Town Halls',
    category: 'Community Dialogue',
    summary:
        'Town halls are open public forums where residents hear updates from elected officials and raise questions about local priorities and projects.',
    requirements: [
      'Meeting date, time, venue, or virtual meeting link.',
      'A concise question or topic relevant to the agenda.',
      'Any supporting photos, notes, or local data (optional).',
    ],
    steps: [
      'Review the meeting notice and agenda published by the organizer.',
      'Prepare one or two clear, respectful questions focused on community impact.',
      'Arrive early or join the livestream ahead of time to sign up for the Q&A queue.',
      'Listen to updates and take notes on commitments, timelines, and responsible offices.',
      'When called, state your name/ward briefly and ask your question directly.',
      'Follow up afterward by email or civic tracker to confirm promised actions.',
    ],
    examples: [
      'Asking about street lighting upgrades during a ward-level safety town hall.',
      'Requesting a timeline for park drainage repairs after seasonal flooding.',
      'Sharing resident feedback on a proposed bus route change.',
    ],
    references: [
      'Municipal calendar and public notices board',
      'Ward representative office newsletters and social channels',
    ],
    contact: 'Ward / District Representative Office',
  ),
  CivicGuide(
    id: 'public-comments',
    title: 'Public Comments',
    category: 'Policy & Planning',
    summary:
        'Public comment periods let residents submit written or spoken feedback on proposed budgets, bylaws, zoning changes, and infrastructure plans before decisions are finalized.',
    requirements: [
      'The draft policy, bill, zoning notice, or docket number.',
      'Submission deadline and accepted channel (portal, email, mail, or in-person).',
      'Your contact details if required for the official record.',
    ],
    steps: [
      'Read the summary and key sections of the proposed rule or project.',
      'Identify specific impacts on your household, neighborhood, or local services.',
      'Outline your position clearly (support, concern, or suggested amendment).',
      'Back up your points with concise facts, local observations, or examples.',
      'Submit before the deadline and retain a copy or confirmation receipt.',
      'Check the final agency report to see how public feedback was addressed.',
    ],
    examples: [
      'Submitting written feedback on a proposed municipal annual budget allocation.',
      'Commenting on a bike-lane redesign during a city transport consultation.',
      'Suggesting quieter construction hours in a residential zoning proposal.',
    ],
    references: [
      'City/agency public consultation portal',
      'Draft policy docket and official gazette notices',
    ],
    contact: 'Municipal Clerk / Policy Consultation Desk',
  ),
  CivicGuide(
    id: 'rti-public-records',
    title: 'RTI / Public Records',
    category: 'Transparency',
    summary:
        'Right to Information (RTI) and public records laws give citizens the right to request non-exempt government documents, budgets, contracts, and decision records.',
    requirements: [
      'Name and contact address for receiving the response.',
      'Specific description of the record, department, and date range requested.',
      'Applicable filing fee or proof of fee waiver (where required by law).',
    ],
    steps: [
      'Check whether the record is already published on the department open-data portal.',
      'Identify the correct Public Information Officer (PIO) or records custodian.',
      'Draft a clear, narrow request asking for specific documents rather than broad questions.',
      'Submit the request online or in writing with any required fee.',
      'Record your filing date and reference number to track the statutory response window.',
      'If denied or delayed without valid grounds, file a timely first appeal or review request.',
    ],
    examples: [
      'Requesting road repair contract copies and completion certificates for a ward.',
      'Obtaining water quality testing reports from a municipal utility.',
      'Asking for itemized expenditure records for a local community center project.',
    ],
    references: [
      'National/State Right to Information Act or Freedom of Information portal',
      'Department Public Information Officer (PIO) directory',
    ],
    contact: 'Public Information Officer (PIO)',
  ),
  CivicGuide(
    id: 'local-council-meetings',
    title: 'Local Council Meetings',
    category: 'Local Governance',
    summary:
        'Attending local council meetings helps residents observe how municipal decisions are debated, voted on, and funded, and provides formal slots for citizen input.',
    requirements: [
      'Published meeting schedule, agenda packet, and minutes of the previous session.',
      'Registration form if you plan to speak during the public delegation period.',
      'Government ID if required for building entry.',
    ],
    steps: [
      'Download the meeting agenda and supporting reports a few days in advance.',
      'Highlight agenda items affecting your ward, taxes, zoning, or public services.',
      'Sign up to speak before the cutoff time if public comment is permitted.',
      'Attend in person or watch the official livestream and observe meeting rules.',
      'Record motion outcomes, vote counts, and assigned follow-up dates.',
      'Share a short summary with neighbors or community groups after the session.',
    ],
    examples: [
      'Speaking for two minutes in support of expanding neighborhood library hours.',
      'Observing the council vote on a local waste-management contract.',
      'Checking recorded minutes to verify a maintenance budget amendment passed.',
    ],
    references: [
      'City Council agendas, livestreams, and archived minutes page',
      'Council rules of procedure for public delegations',
    ],
    contact: 'City Council Clerk Office',
  ),
  CivicGuide(
    id: 'community-volunteering',
    title: 'Community Volunteering',
    category: 'Civic Action',
    summary:
        'Community volunteering connects residents with local initiatives such as cleanups, tutoring, disaster preparedness, and neighborhood support networks.',
    requirements: [
      'Available time commitment (one-off event or recurring schedule).',
      'Basic registration or safety waiver for organized civic programs.',
      'Relevant skills, tools, or background checks for roles involving vulnerable groups.',
    ],
    steps: [
      'Identify a local cause that matches your interests, skills, and availability.',
      'Research reputable neighborhood associations, nonprofits, or municipal programs.',
      'Contact the volunteer coordinator to confirm role expectations and safety guidelines.',
      'Complete any required orientation, training, or sign-up documentation.',
      'Participate reliably and document hours or outcomes if needed for community logs.',
      'Invite neighbors and share feedback to help improve future events.',
    ],
    examples: [
      'Joining a weekend rainwater drain and park cleanup drive.',
      'Assisting at a local blood donation camp or food distribution center.',
      'Mentoring students at a community library literacy session.',
    ],
    references: [
      'Municipal volunteer registry and neighborhood association directories',
      'Local nonprofit and civil-defense volunteer portals',
    ],
    contact: 'Local Volunteer Coordinator / Community Center',
  ),
];
