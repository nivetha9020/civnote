import React, { createContext, useContext, useEffect, useState, useCallback, useMemo, useRef } from 'react';
import { getTranslator } from '../i18n/translations';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import {
  loadPersistedState,
  savePersistedState,
  validateImportPayload,
  getStorageUsageKB
} from '../utils/storageUtils';
import {
  INITIAL_PROFILE,
  INITIAL_JOURNAL_ENTRIES,
  INITIAL_REQUESTS,
  INITIAL_POLLS,
  INITIAL_PETITIONS,
  BALLOT_MEASURES,
  EXPLORE_TOPICS,
  GOV_SERVICES,
  REQUIREMENT_KITS,
  CIVIC_GUIDES,
  CIVIC_EXAMPLES
} from '../data/civicData';

const STORAGE_KEY = 'civnote_app_state_v1';
const OFFLINE_CACHE_KEY = 'civnote_offline_cache_v1';
const SYNC_META_KEY = 'civnote_sync_meta_v1';

function writeOfflineCache() {
  try {
    const snapshot = {
      cachedAt: new Date().toISOString(),
      topicsCount: EXPLORE_TOPICS.length,
      servicesCount: GOV_SERVICES.length,
      requirementsCount: REQUIREMENT_KITS.length,
      guidesCount: CIVIC_GUIDES.length,
      examplesCount: CIVIC_EXAMPLES.length,
      topics: EXPLORE_TOPICS,
      services: GOV_SERVICES,
      requirements: REQUIREMENT_KITS,
      guides: CIVIC_GUIDES,
      examples: CIVIC_EXAMPLES
    };
    localStorage.setItem(OFFLINE_CACHE_KEY, JSON.stringify(snapshot));
    return snapshot;
  } catch {
    return null;
  }
}

function loadSyncMeta() {
  try {
    const raw = localStorage.getItem(SYNC_META_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return {
    pendingChanges: 0,
    lastSyncedAt: new Date().toISOString(),
    cachedAt: new Date().toISOString()
  };
}

const defaultState = {
  theme: 'light',
  language: 'en',
  profile: INITIAL_PROFILE,
  entries: INITIAL_JOURNAL_ENTRIES,
  requests: INITIAL_REQUESTS,
  savedServiceIds: ['svc-streetlight', 'svc-library', 'svc-passport'],
  bookmarkedTopicIds: ['topic-budget', 'topic-voting'],
  topicStepChecks: {
    'topic-budget': [0]
  },
  requirementChecks: {
    'req-passport': ['pp-1', 'pp-4'],
    'req-voter': ['vt-1', 'vt-2', 'vt-3'],
    'req-foia': ['fo-1']
  },
  customRequirements: {},
  guidanceChecks: {
    'guide-town-hall': [0, 1]
  },
  bookmarkedExampleIds: ['ex-streetlights'],
  collections: [
    {
      id: 'col-election',
      name: 'Election Prep',
      description: 'Ballot guides, voting steps, and deadline notes.',
      itemKeys: ['topic:topic-voting']
    },
    {
      id: 'col-neighborhood',
      name: 'Neighborhood Fixes',
      description: 'Street lighting, 311 tracking, and local advocacy.',
      itemKeys: ['service:svc-streetlight', 'example:ex-streetlights', 'journal:j-102']
    }
  ],
  reminders: [
    {
      id: 'rem-1',
      title: 'Submit Written Budget Comment',
      date: '2027-01-12',
      time: '17:00',
      category: 'Public Hearing',
      priority: 'High',
      notes: 'Include intersection photos for Oak Ave & Maple St before the Jan 15 deadline.',
      done: false,
      read: false
    },
    {
      id: 'rem-2',
      title: 'Check 311 Streetlight Repair (#CIV-2026-1042)',
      date: '2026-12-28',
      time: '18:30',
      category: '311 Follow-up',
      priority: 'Medium',
      notes: 'Walk past Maple Ave & 4th St after dusk to verify ballast replacement.',
      done: false,
      read: false
    },
    {
      id: 'rem-3',
      title: 'Verify Voter Registration Address',
      date: '2027-01-25',
      time: '10:00',
      category: 'Election',
      priority: 'High',
      notes: 'Confirm Ward 4 precinct details ahead of Feb 8 registration cutoff.',
      done: false,
      read: true
    }
  ],
  serviceDocChecks: {
    'svc-passport': ['Completed application form (DS-11 or DS-82)', 'One recent 2×2 inch color passport photo'],
    'svc-streetlight': ['Nearest street intersection or house address', 'Metal pole tag number (if visible)']
  },
  rsvpedEventIds: ['ev-1', 'ev-3'],
  polls: INITIAL_POLLS,
  pollVotes: {},
  signedPetitionIds: ['pet-1'],
  petitions: INITIAL_PETITIONS,
  voterChecks: ['vc-1', 'vc-2'],
  ballotNotes: BALLOT_MEASURES.reduce((acc, m) => {
    acc[m.id] = { stance: 'undecided', myNote: '' };
    return acc;
  }, {})
};

function loadInitialState() {
  return loadPersistedState(defaultState);
}

const CivicContext = createContext(null);

export function CivicProvider({ children }) {
  const initialLoad = useMemo(() => loadInitialState(), []);
  const [state, setState] = useState(initialLoad.state);
  const [storageError, setStorageError] = useState(initialLoad.error);
  const [storageUsageKB, setStorageUsageKB] = useState(() => getStorageUsageKB());
  const [toast, setToast] = useState(null);
  const isOnline = useOnlineStatus();
  const [syncMeta, setSyncMeta] = useState(loadSyncMeta);
  const [isSyncing, setIsSyncing] = useState(false);
  const prevOnlineRef = useRef(isOnline);
  const isFirstRenderRef = useRef(true);

  const showToast = useCallback((message, tone = 'success') => {
    const id = Date.now();
    setToast({ id, message, tone });
    setTimeout(() => {
      setToast((prev) => (prev && prev.id === id ? null : prev));
    }, 3000);
  }, []);

  // Keep offline reference snapshot fresh on boot
  useEffect(() => {
    const cached = writeOfflineCache();
    if (cached) {
      setSyncMeta((prev) => ({ ...prev, cachedAt: cached.cachedAt }));
    }
  }, []);

  // Save sync metadata locally
  useEffect(() => {
    try {
      localStorage.setItem(SYNC_META_KEY, JSON.stringify(syncMeta));
    } catch {
      // ignore
    }
  }, [syncMeta]);

  // Persist main state locally & track offline edits for sync
  useEffect(() => {
    const result = savePersistedState(state);
    if (!result.ok) {
      setStorageError(result.error);
      showToast(result.error, 'info');
    } else {
      setStorageError(null);
      setStorageUsageKB(getStorageUsageKB());
    }

    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      return;
    }

    if (!isOnline) {
      setSyncMeta((prev) => ({ ...prev, pendingChanges: prev.pendingChanges + 1 }));
    } else {
      setSyncMeta((prev) => ({ ...prev, lastSyncedAt: new Date().toISOString() }));
    }
  }, [state, isOnline, showToast]);

  const syncNow = useCallback(() => {
    if (!isOnline) {
      showToast('You are offline. Changes are saved locally and will sync when online.', 'info');
      return;
    }
    setIsSyncing(true);
    setTimeout(() => {
      const cached = writeOfflineCache();
      const now = new Date().toISOString();
      setSyncMeta((prev) => ({
        pendingChanges: 0,
        lastSyncedAt: now,
        cachedAt: cached?.cachedAt || prev.cachedAt
      }));
      setIsSyncing(false);
      showToast('All local civic data synchronized');
    }, 650);
  }, [isOnline, showToast]);

  const refreshOfflineCache = useCallback(() => {
    const cached = writeOfflineCache();
    if (cached) {
      setSyncMeta((prev) => ({ ...prev, cachedAt: cached.cachedAt }));
      showToast('Offline topics & services cache updated');
    }
  }, [showToast]);

  // Automatically synchronize queued local edits when returning online
  useEffect(() => {
    const wasOffline = !prevOnlineRef.current;
    prevOnlineRef.current = isOnline;
    if (wasOffline && isOnline) {
      if (syncMeta.pendingChanges > 0) {
        syncNow();
      } else {
        showToast('Back online — data is up to date');
      }
    } else if (!wasOffline && !isOnline) {
      showToast('You are offline — saved topics remain available', 'info');
    }
  }, [isOnline, syncMeta.pendingChanges, syncNow, showToast]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state.theme]);

  useEffect(() => {
    document.documentElement.setAttribute('lang', state.language || 'en');
  }, [state.language]);

  const t = useMemo(() => getTranslator(state.language || 'en'), [state.language]);

  const setLanguage = useCallback(
    (code) => {
      const next = code === 'ta' ? 'ta' : 'en';
      setState((prev) => ({ ...prev, language: next }));
      showToast(next === 'ta' ? 'மொழி தமிழ் என மாற்றப்பட்டது' : 'Language set to English', 'info');
    },
    [showToast]
  );

  const toggleLanguage = useCallback(() => {
    setState((prev) => {
      const next = prev.language === 'ta' ? 'en' : 'ta';
      showToast(next === 'ta' ? 'மொழி தமிழ் என மாற்றப்பட்டது' : 'Language set to English', 'info');
      return { ...prev, language: next };
    });
  }, [showToast]);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({ ...prev, theme: prev.theme === 'light' ? 'dark' : 'light' }));
  }, []);

  const updateProfile = useCallback(
    (patch) => {
      setState((prev) => ({ ...prev, profile: { ...prev.profile, ...patch } }));
      showToast('Profile settings saved');
    },
    [showToast]
  );

  const syncAuthProfile = useCallback((patch) => {
    setState((prev) => ({ ...prev, profile: { ...prev.profile, ...patch } }));
  }, []);

  // Journal CRUD
  const addEntry = useCallback(
    (entryData) => {
      const cleanTitle = String(entryData?.title || '').trim();
      if (!cleanTitle) {
        showToast('Please provide a journal entry title', 'info');
        return null;
      }
      const newEntry = {
        ...entryData,
        title: cleanTitle,
        id: `j-${Date.now()}`,
        date: entryData.date || new Date().toISOString().slice(0, 10),
        bookmarked: Boolean(entryData.bookmarked),
        checklist: Array.isArray(entryData.checklist) ? entryData.checklist : [],
        tags: Array.isArray(entryData.tags) ? entryData.tags : []
      };
      setState((prev) => ({ ...prev, entries: [newEntry, ...prev.entries] }));
      showToast('Journal entry saved');
      return newEntry;
    },
    [showToast]
  );

  const updateEntry = useCallback(
    (id, patch) => {
      setState((prev) => ({
        ...prev,
        entries: prev.entries.map((item) => (item.id === id ? { ...item, ...patch } : item))
      }));
      showToast('Journal entry updated');
    },
    [showToast]
  );

  const deleteEntry = useCallback(
    (id) => {
      setState((prev) => ({
        ...prev,
        entries: prev.entries.filter((item) => item.id !== id)
      }));
      showToast('Journal entry deleted', 'info');
    },
    [showToast]
  );

  const toggleBookmark = useCallback((id) => {
    setState((prev) => ({
      ...prev,
      entries: prev.entries.map((item) =>
        item.id === id ? { ...item, bookmarked: !item.bookmarked } : item
      )
    }));
  }, []);

  const toggleEntryChecklist = useCallback((entryId, checkId) => {
    setState((prev) => ({
      ...prev,
      entries: prev.entries.map((item) => {
        if (item.id !== entryId) return item;
        return {
          ...item,
          checklist: (item.checklist || []).map((c) =>
            c.id === checkId ? { ...c, done: !c.done } : c
          )
        };
      })
    }));
  }, []);

  // Government Services
  const toggleSaveService = useCallback(
    (serviceId) => {
      setState((prev) => {
        const exists = prev.savedServiceIds.includes(serviceId);
        const savedServiceIds = exists
          ? prev.savedServiceIds.filter((id) => id !== serviceId)
          : [...prev.savedServiceIds, serviceId];
        showToast(exists ? 'Removed from saved services' : 'Service saved for quick access', 'info');
        return { ...prev, savedServiceIds };
      });
    },
    [showToast]
  );

  const toggleBookmarkTopic = useCallback(
    (topicId) => {
      setState((prev) => {
        const current = prev.bookmarkedTopicIds || [];
        const exists = current.includes(topicId);
        const bookmarkedTopicIds = exists
          ? current.filter((id) => id !== topicId)
          : [...current, topicId];
        showToast(exists ? 'Topic removed from bookmarks' : 'Topic bookmarked for later', 'info');
        return { ...prev, bookmarkedTopicIds };
      });
    },
    [showToast]
  );

  const toggleTopicStep = useCallback((topicId, stepIndex) => {
    setState((prev) => {
      const map = prev.topicStepChecks || {};
      const current = map[topicId] || [];
      const next = current.includes(stepIndex)
        ? current.filter((idx) => idx !== stepIndex)
        : [...current, stepIndex];
      return { ...prev, topicStepChecks: { ...map, [topicId]: next } };
    });
  }, []);

  // Requirements & Eligibility Checklists (saved locally)
  const toggleRequirementItem = useCallback((kitId, itemId) => {
    setState((prev) => {
      const map = prev.requirementChecks || {};
      const current = map[kitId] || [];
      const next = current.includes(itemId)
        ? current.filter((id) => id !== itemId)
        : [...current, itemId];
      return { ...prev, requirementChecks: { ...map, [kitId]: next } };
    });
  }, []);

  const markAllRequirementKit = useCallback(
    (kitId, allItemIds) => {
      setState((prev) => ({
        ...prev,
        requirementChecks: { ...(prev.requirementChecks || {}), [kitId]: allItemIds }
      }));
      showToast('All requirements marked complete');
    },
    [showToast]
  );

  const resetRequirementKit = useCallback(
    (kitId) => {
      setState((prev) => ({
        ...prev,
        requirementChecks: { ...(prev.requirementChecks || {}), [kitId]: [] }
      }));
      showToast('Checklist progress cleared', 'info');
    },
    [showToast]
  );

  const addCustomRequirement = useCallback(
    (kitId, label) => {
      const text = String(label || '').trim();
      if (!text) return;
      const newItem = { id: `custom-${Date.now()}`, label: text, required: false, custom: true };
      setState((prev) => {
        const map = prev.customRequirements || {};
        return {
          ...prev,
          customRequirements: { ...map, [kitId]: [...(map[kitId] || []), newItem] }
        };
      });
      showToast('Custom requirement added');
    },
    [showToast]
  );

  const removeCustomRequirement = useCallback((kitId, itemId) => {
    setState((prev) => {
      const customMap = prev.customRequirements || {};
      const checkMap = prev.requirementChecks || {};
      return {
        ...prev,
        customRequirements: {
          ...customMap,
          [kitId]: (customMap[kitId] || []).filter((item) => item.id !== itemId)
        },
        requirementChecks: {
          ...checkMap,
          [kitId]: (checkMap[kitId] || []).filter((id) => id !== itemId)
        }
      };
    });
  }, []);

  // Step-by-Step Civic Guidance Progress
  const toggleGuidanceStep = useCallback((guideId, stepIdx) => {
    setState((prev) => {
      const map = prev.guidanceChecks || {};
      const current = map[guideId] || [];
      const next = current.includes(stepIdx)
        ? current.filter((i) => i !== stepIdx)
        : [...current, stepIdx];
      return { ...prev, guidanceChecks: { ...map, [guideId]: next } };
    });
  }, []);

  const markGuidanceStepDone = useCallback((guideId, stepIdx) => {
    setState((prev) => {
      const map = prev.guidanceChecks || {};
      const current = map[guideId] || [];
      if (current.includes(stepIdx)) return prev;
      return { ...prev, guidanceChecks: { ...map, [guideId]: [...current, stepIdx] } };
    });
  }, []);

  const resetGuidance = useCallback(
    (guideId) => {
      setState((prev) => ({
        ...prev,
        guidanceChecks: { ...(prev.guidanceChecks || {}), [guideId]: [] }
      }));
      showToast('Guide progress reset', 'info');
    },
    [showToast]
  );

  const toggleBookmarkExample = useCallback(
    (exampleId) => {
      setState((prev) => {
        const current = prev.bookmarkedExampleIds || [];
        const exists = current.includes(exampleId);
        const bookmarkedExampleIds = exists
          ? current.filter((id) => id !== exampleId)
          : [...current, exampleId];
        showToast(exists ? 'Scenario removed from bookmarks' : 'Scenario bookmarked', 'info');
        return { ...prev, bookmarkedExampleIds };
      });
    },
    [showToast]
  );

  // Custom Saved Collections (stored locally)
  const createCollection = useCallback(
    (name, description = '') => {
      const cleanName = String(name || '').trim();
      if (!cleanName) return null;
      const col = {
        id: `col-${Date.now()}`,
        name: cleanName,
        description: String(description || '').trim(),
        itemKeys: []
      };
      setState((prev) => ({ ...prev, collections: [col, ...(prev.collections || [])] }));
      showToast(`Collection "${cleanName}" created`);
      return col;
    },
    [showToast]
  );

  const deleteCollection = useCallback(
    (colId) => {
      setState((prev) => ({
        ...prev,
        collections: (prev.collections || []).filter((c) => c.id !== colId)
      }));
      showToast('Collection removed', 'info');
    },
    [showToast]
  );

  const toggleItemInCollection = useCallback((colId, itemKey) => {
    setState((prev) => ({
      ...prev,
      collections: (prev.collections || []).map((col) => {
        if (col.id !== colId) return col;
        const exists = (col.itemKeys || []).includes(itemKey);
        return {
          ...col,
          itemKeys: exists
            ? col.itemKeys.filter((k) => k !== itemKey)
            : [...(col.itemKeys || []), itemKey]
        };
      })
    }));
  }, []);

  // Notification Centre & Reminders (saved locally)
  const addReminder = useCallback(
    (payload) => {
      const item = {
        id: `rem-${Date.now()}`,
        title: String(payload.title || '').trim(),
        date: payload.date || new Date().toISOString().slice(0, 10),
        time: payload.time || '09:00',
        category: payload.category || 'Civic Task',
        priority: payload.priority || 'Medium',
        notes: String(payload.notes || '').trim(),
        done: false,
        read: false
      };
      setState((prev) => ({ ...prev, reminders: [item, ...(prev.reminders || [])] }));
      showToast('Reminder saved locally');
      return item;
    },
    [showToast]
  );

  const updateReminder = useCallback(
    (id, patch) => {
      setState((prev) => ({
        ...prev,
        reminders: (prev.reminders || []).map((r) => (r.id === id ? { ...r, ...patch } : r))
      }));
      showToast('Reminder updated');
    },
    [showToast]
  );

  const deleteReminder = useCallback(
    (id) => {
      setState((prev) => ({
        ...prev,
        reminders: (prev.reminders || []).filter((r) => r.id !== id)
      }));
      showToast('Reminder deleted', 'info');
    },
    [showToast]
  );

  const toggleReminderDone = useCallback((id) => {
    setState((prev) => ({
      ...prev,
      reminders: (prev.reminders || []).map((r) =>
        r.id === id ? { ...r, done: !r.done, read: true } : r
      )
    }));
  }, []);

  const markAllRemindersRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      reminders: (prev.reminders || []).map((r) => ({ ...r, read: true }))
    }));
    showToast('All notifications marked read', 'info');
  }, [showToast]);

  const toggleServiceDoc = useCallback((serviceId, docText) => {
    setState((prev) => {
      const current = prev.serviceDocChecks[serviceId] || [];
      const next = current.includes(docText)
        ? current.filter((d) => d !== docText)
        : [...current, docText];
      return {
        ...prev,
        serviceDocChecks: { ...prev.serviceDocChecks, [serviceId]: next }
      };
    });
  }, []);

  // 311 Issue Requests
  const submitRequest = useCallback(
    (payload, alsoJournal = true) => {
      const existingNums = state.requests
        .map((r) => Number(String(r.id).split('-').pop()))
        .filter((n) => !Number.isNaN(n));
      const seq = Math.max(1042, ...existingNums) + 1;
      const ticketId = `CIV-2026-${seq}`;
      const today = new Date().toISOString().slice(0, 10);
      const newReq = {
        id: ticketId,
        category: payload.category,
        location: payload.location,
        urgency: payload.urgency || 'Medium',
        status: 'Submitted',
        createdAt: today,
        updatedAt: today,
        department: payload.department || 'Municipal 311 Dispatch',
        description: payload.description,
        photo: payload.photo || null,
        updates: [{ date: today, text: 'Ticket submitted via CivNote 311 reporter.' }]
      };

      setState((prev) => {
        let entries = prev.entries;
        if (alsoJournal) {
          const linkedEntry = {
            id: `j-${Date.now()}`,
            title: `311 Report: ${payload.category} — ${payload.location}`,
            date: today,
            category: 'issue-report',
            location: payload.location,
            outcome: 'pending',
            impact: payload.urgency === 'High' ? 5 : 4,
            bookmarked: false,
            ticketId,
            tags: ['311', payload.urgency.toLowerCase()],
            notes: `${payload.description}\n\nTracking ticket: #${ticketId}`,
            checklist: [{ id: `ck-${Date.now()}`, text: `Follow up on ticket #${ticketId}`, done: false }],
            photo: payload.photo || null
          };
          entries = [linkedEntry, ...entries];
        }
        return {
          ...prev,
          requests: [newReq, ...prev.requests],
          entries
        };
      });

      showToast(`Ticket #${ticketId} submitted`);
      return newReq;
    },
    [state.requests, showToast]
  );

  const advanceRequestStatus = useCallback(
    (ticketId, noteText) => {
      const order = ['Submitted', 'Assigned', 'In Progress', 'Resolved'];
      const today = new Date().toISOString().slice(0, 10);
      setState((prev) => ({
        ...prev,
        requests: prev.requests.map((req) => {
          if (req.id !== ticketId) return req;
          const idx = order.indexOf(req.status);
          const nextStatus = noteText ? req.status : order[Math.min(idx + 1, order.length - 1)];
          const updateMsg = noteText || `Status updated to ${nextStatus}.`;
          return {
            ...req,
            status: nextStatus,
            updatedAt: today,
            updates: [...req.updates, { date: today, text: updateMsg }]
          };
        })
      }));
      showToast(noteText ? 'Follow-up note added' : 'Request status updated');
    },
    [showToast]
  );

  // Engage: Events, Polls, Petitions, Voter Toolkit
  const toggleRsvp = useCallback(
    (eventId) => {
      setState((prev) => {
        const exists = prev.rsvpedEventIds.includes(eventId);
        const rsvpedEventIds = exists
          ? prev.rsvpedEventIds.filter((id) => id !== eventId)
          : [...prev.rsvpedEventIds, eventId];
        showToast(exists ? 'RSVP cancelled' : 'RSVP confirmed — added to your schedule');
        return { ...prev, rsvpedEventIds };
      });
    },
    [showToast]
  );

  const votePoll = useCallback(
    (pollId, optionId) => {
      setState((prev) => {
        if (prev.pollVotes[pollId]) return prev;
        return {
          ...prev,
          pollVotes: { ...prev.pollVotes, [pollId]: optionId },
          polls: prev.polls.map((poll) => {
            if (poll.id !== pollId) return poll;
            return {
              ...poll,
              options: poll.options.map((opt) =>
                opt.id === optionId ? { ...opt, votes: opt.votes + 1 } : opt
              )
            };
          })
        };
      });
      showToast('Your poll vote was recorded');
    },
    [showToast]
  );

  const toggleSignPetition = useCallback(
    (petitionId) => {
      setState((prev) => {
        const signed = prev.signedPetitionIds.includes(petitionId);
        const signedPetitionIds = signed
          ? prev.signedPetitionIds.filter((id) => id !== petitionId)
          : [...prev.signedPetitionIds, petitionId];
        const petitions = prev.petitions.map((p) =>
          p.id === petitionId ? { ...p, signatures: p.signatures + (signed ? -1 : 1) } : p
        );
        showToast(signed ? 'Endorsement removed' : 'Petition endorsed locally');
        return { ...prev, signedPetitionIds, petitions };
      });
    },
    [showToast]
  );

  const toggleVoterCheck = useCallback((checkId) => {
    setState((prev) => {
      const exists = prev.voterChecks.includes(checkId);
      const voterChecks = exists
        ? prev.voterChecks.filter((id) => id !== checkId)
        : [...prev.voterChecks, checkId];
      return { ...prev, voterChecks };
    });
  }, []);

  const updateBallotNote = useCallback((measureId, patch) => {
    setState((prev) => ({
      ...prev,
      ballotNotes: {
        ...prev.ballotNotes,
        [measureId]: { ...(prev.ballotNotes[measureId] || { stance: 'undecided', myNote: '' }), ...patch }
      }
    }));
  }, []);

  const resetDemoData = useCallback(() => {
    setState((prev) => ({ ...defaultState, theme: prev.theme }));
    showToast('Demo data restored', 'info');
  }, [showToast]);

  const exportJournalMarkdown = useCallback(() => {
    const lines = [
      `# CivNote — Civic Participation Journal`,
      `Resident: ${state.profile.name} (${state.profile.ward}, ${state.profile.city})`,
      `Exported: ${new Date().toLocaleDateString('en-US')}`,
      `Total Entries: ${state.entries.length} | Service Requests: ${state.requests.length}`,
      '',
      '---',
      ''
    ];
    state.entries.forEach((e) => {
      lines.push(`## ${e.title}`);
      lines.push(`- **Date:** ${e.date} | **Category:** ${e.category} | **Outcome:** ${e.outcome}`);
      if (e.location) lines.push(`- **Location:** ${e.location}`);
      if (e.ticketId) lines.push(`- **311 Ticket:** #${e.ticketId}`);
      if (e.tags?.length) lines.push(`- **Tags:** ${e.tags.map((t) => `#${t}`).join(' ')}`);
      lines.push('');
      lines.push(e.notes || '');
      if (e.checklist?.length) {
        lines.push('');
        lines.push('**Action Items:**');
        e.checklist.forEach((c) => lines.push(`- [${c.done ? 'x' : ' '}] ${c.text}`));
      }
      lines.push('\n---\n');
    });
    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `civnote-journal-${new Date().toISOString().slice(0, 10)}.md`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Journal exported as Markdown');
  }, [state, showToast]);

  const exportJournalJson = useCallback(() => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `civnote-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup exported as JSON');
  }, [state, showToast]);

  const importJournalJson = useCallback(
    (jsonText) => {
      const res = validateImportPayload(jsonText, defaultState);
      if (!res.ok) {
        showToast(res.error, 'info');
        return res;
      }
      setState(res.state);
      showToast('Backup restored successfully');
      return { ok: true };
    },
    [showToast]
  );

  return (
    <CivicContext.Provider
      value={{
        ...state,
        storageError,
        storageUsageKB,
        toast,
        t,
        isOnline,
        isSyncing,
        pendingChanges: syncMeta.pendingChanges,
        lastSyncedAt: syncMeta.lastSyncedAt,
        offlineCachedAt: syncMeta.cachedAt,
        syncNow,
        refreshOfflineCache,
        importJournalJson,
        setLanguage,
        toggleLanguage,
        showToast,
        toggleTheme,
        updateProfile,
        syncAuthProfile,
        addEntry,
        updateEntry,
        deleteEntry,
        toggleBookmark,
        toggleEntryChecklist,
        toggleSaveService,
        toggleBookmarkTopic,
        toggleTopicStep,
        toggleRequirementItem,
        markAllRequirementKit,
        resetRequirementKit,
        addCustomRequirement,
        removeCustomRequirement,
        toggleGuidanceStep,
        markGuidanceStepDone,
        resetGuidance,
        toggleBookmarkExample,
        createCollection,
        deleteCollection,
        toggleItemInCollection,
        addReminder,
        updateReminder,
        deleteReminder,
        toggleReminderDone,
        markAllRemindersRead,
        toggleServiceDoc,
        submitRequest,
        advanceRequestStatus,
        toggleRsvp,
        votePoll,
        toggleSignPetition,
        toggleVoterCheck,
        updateBallotNote,
        resetDemoData,
        exportJournalMarkdown,
        exportJournalJson
      }}
    >
      {children}
    </CivicContext.Provider>
  );
}

export function useCivic() {
  const ctx = useContext(CivicContext);
  if (!ctx) throw new Error('useCivic must be used inside CivicProvider');
  return ctx;
}
