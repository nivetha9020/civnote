export const STORAGE_KEY = 'civnote_app_state_v1';
export const SCHEMA_VERSION = 1;

function asArray(val, fallback) {
  return Array.isArray(val) ? val : fallback;
}

function asObject(val, fallback) {
  return val && typeof val === 'object' && !Array.isArray(val) ? val : fallback;
}

export function sanitizeState(raw, defaultState) {
  const src = asObject(raw, {});
  const defProfile = asObject(defaultState.profile, {});
  const srcProfile = asObject(src.profile, {});

  return {
    ...defaultState,
    schemaVersion: SCHEMA_VERSION,
    theme: src.theme === 'dark' ? 'dark' : 'light',
    language: src.language === 'ta' ? 'ta' : 'en',
    profile: {
      ...defProfile,
      ...srcProfile,
      name: String(srcProfile.name ?? defProfile.name ?? 'Resident').trim() || defProfile.name,
      city: String(srcProfile.city ?? defProfile.city ?? '').trim() || defProfile.city,
      ward: String(srcProfile.ward ?? defProfile.ward ?? '').trim() || defProfile.ward,
      neighborhood:
        String(srcProfile.neighborhood ?? defProfile.neighborhood ?? '').trim() ||
        defProfile.neighborhood,
      yearlyGoal: Math.min(365, Math.max(1, Number(srcProfile.yearlyGoal) || defProfile.yearlyGoal || 24)),
      notifications: srcProfile.notifications ?? true,
      meetingAlerts: srcProfile.meetingAlerts ?? true,
      deadlineAlerts: srcProfile.deadlineAlerts ?? true,
      ticketAlerts: srcProfile.ticketAlerts ?? true,
      hideDetails: Boolean(srcProfile.hideDetails),
      offlineOnly: srcProfile.offlineOnly ?? true,
      analyticsOptOut: srcProfile.analyticsOptOut ?? true,
      defaultPrivacy: ['Private', 'Local Only', 'Shareable Draft'].includes(srcProfile.defaultPrivacy)
        ? srcProfile.defaultPrivacy
        : 'Private'
    },
    entries: asArray(src.entries, defaultState.entries).filter(
      (e) => e && typeof e === 'object' && typeof e.title === 'string' && e.title.trim().length > 0
    ),
    requests: asArray(src.requests, defaultState.requests).filter(
      (r) => r && typeof r === 'object' && typeof r.id === 'string'
    ),
    collections: asArray(src.collections, defaultState.collections).filter(
      (c) => c && typeof c === 'object' && typeof c.name === 'string' && c.name.trim().length > 0
    ),
    reminders: asArray(src.reminders, defaultState.reminders).filter(
      (r) => r && typeof r === 'object' && typeof r.title === 'string' && r.title.trim().length > 0
    ),
    savedServiceIds: asArray(src.savedServiceIds, defaultState.savedServiceIds),
    bookmarkedTopicIds: asArray(src.bookmarkedTopicIds, defaultState.bookmarkedTopicIds),
    bookmarkedExampleIds: asArray(src.bookmarkedExampleIds, defaultState.bookmarkedExampleIds),
    serviceDocChecks: asObject(src.serviceDocChecks, defaultState.serviceDocChecks),
    topicStepChecks: asObject(src.topicStepChecks, defaultState.topicStepChecks),
    requirementChecks: asObject(src.requirementChecks, defaultState.requirementChecks),
    customRequirements: asObject(src.customRequirements, defaultState.customRequirements),
    guidanceChecks: asObject(src.guidanceChecks, defaultState.guidanceChecks),
    rsvpedEventIds: asArray(src.rsvpedEventIds, defaultState.rsvpedEventIds),
    polls: asArray(src.polls, defaultState.polls),
    pollVotes: asObject(src.pollVotes, defaultState.pollVotes),
    signedPetitionIds: asArray(src.signedPetitionIds, defaultState.signedPetitionIds),
    petitions: asArray(src.petitions, defaultState.petitions),
    voterChecks: asArray(src.voterChecks, defaultState.voterChecks),
    ballotNotes: asObject(src.ballotNotes, defaultState.ballotNotes)
  };
}

export function loadPersistedState(defaultState) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { state: defaultState, error: null };
    const parsed = JSON.parse(raw);
    return { state: sanitizeState(parsed, defaultState), error: null };
  } catch (err) {
    return {
      state: defaultState,
      error: err?.message || 'Saved data could not be read. Defaults were restored safely.'
    };
  }
}

export function savePersistedState(state) {
  try {
    const serialized = JSON.stringify({ ...state, schemaVersion: SCHEMA_VERSION });
    localStorage.setItem(STORAGE_KEY, serialized);
    return { ok: true, bytes: serialized.length };
  } catch (err) {
    const isQuota =
      err?.name === 'QuotaExceededError' ||
      err?.code === 22 ||
      String(err?.message || '').toLowerCase().includes('quota');
    return {
      ok: false,
      error: isQuota
        ? 'Local storage is full. Try removing large photo attachments or exporting a backup.'
        : 'Could not save changes to local storage.'
    };
  }
}

export function validateImportPayload(jsonText, defaultState) {
  if (!jsonText || typeof jsonText !== 'string') {
    return { ok: false, error: 'Selected file is empty.' };
  }
  let parsed;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    return { ok: false, error: 'Invalid JSON file. Please choose a valid CivNote backup.' };
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return { ok: false, error: 'Backup format is invalid.' };
  }
  if (!('entries' in parsed) && !('profile' in parsed) && !('collections' in parsed)) {
    return {
      ok: false,
      error: 'This JSON file does not appear to be a CivNote backup (missing entries/profile/collections).'
    };
  }
  return { ok: true, state: sanitizeState(parsed, defaultState) };
}

export function getStorageUsageKB() {
  try {
    let totalBytes = 0;
    for (let i = 0; i < localStorage.length; i += 1) {
      const k = localStorage.key(i);
      if (k && k.startsWith('civnote_')) {
        const v = localStorage.getItem(k) || '';
        totalBytes += k.length + v.length;
      }
    }
    return Math.round((totalBytes / 1024) * 10) / 10;
  } catch {
    return 0;
  }
}
