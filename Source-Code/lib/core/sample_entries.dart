import '../models/civic_entry.dart';

final List<CivicEntry> kSampleCivicEntries = [
  CivicEntry(
    id: 'entry-001',
    title: 'Ward 4 Voter Roll Update',
    description:
        'Confirm updated residential address appears in the published draft electoral roll.',
    category: 'Elections',
    location: 'Ward 4 Citizen Center',
    createdAt: DateTime(2026, 12, 18),
    followUpDate: DateTime(2027, 1, 5),
    status: CivicStatus.open,
    notes: 'Submitted online correction form; keep reference #VR-2026-418 handy.',
  ),
  CivicEntry(
    id: 'entry-002',
    title: 'Stormwater Drain Inspection Town Hall',
    description:
        'Attend neighborhood town hall to review monsoon drainage maintenance schedules.',
    category: 'Community Dialogue',
    location: 'Greenfield Community Hall',
    createdAt: DateTime(2026, 12, 20),
    followUpDate: DateTime(2027, 1, 12),
    status: CivicStatus.inProgress,
    notes: 'Prepare two questions on blocked culverts near 3rd Cross Road.',
  ),
  CivicEntry(
    id: 'entry-003',
    title: 'Draft Mobility Plan Public Comment',
    description:
        'Submit written feedback supporting protected pedestrian crossings near schools.',
    category: 'Policy & Planning',
    location: 'City Transport Portal',
    createdAt: DateTime(2026, 12, 15),
    followUpDate: DateTime(2027, 1, 10),
    status: CivicStatus.inProgress,
    notes: 'Draft saved locally; attach peak-hour crossing count before filing.',
  ),
  CivicEntry(
    id: 'entry-004',
    title: 'Streetlight Contract RTI Request',
    description:
        'Requested work order details and maintenance SLA for Ward 7 LED streetlights.',
    category: 'Transparency',
    location: 'Municipal Engineering Office',
    createdAt: DateTime(2026, 12, 10),
    followUpDate: DateTime(2027, 1, 9),
    status: CivicStatus.open,
    notes: 'Filed with Public Information Officer; 30-day statutory window active.',
  ),
  CivicEntry(
    id: 'entry-005',
    title: 'Council Vote on Park Lighting Budget',
    description:
        'Reviewed council agenda item allocating funds for evening lighting in Central Park.',
    category: 'Local Governance',
    location: 'City Council Chamber',
    createdAt: DateTime(2026, 12, 5),
    followUpDate: DateTime(2026, 12, 28),
    status: CivicStatus.resolved,
    notes: 'Motion passed 9–2; check minutes once posted for contractor start date.',
  ),
  CivicEntry(
    id: 'entry-006',
    title: 'Weekend Canal Cleanup Drive',
    description:
        'Completed volunteer registration and shift log for the neighborhood cleanup.',
    category: 'Civic Action',
    location: 'Riverside Park Gate 2',
    createdAt: DateTime(2026, 12, 1),
    followUpDate: DateTime(2026, 12, 14),
    status: CivicStatus.closed,
    notes: '18 volunteers participated; coordinator shared waste-diversion summary.',
  ),
];
