import React, { useEffect, useState } from 'react';
import { Home, Search, Compass, BookOpen, Building2, ClipboardCheck, ListOrdered, Lightbulb, Bookmark, Bell, Users, UserCircle2, Plus } from 'lucide-react';
import { useCivic } from './context/CivicContext';
import { Sidebar, AppHeader, BottomNav } from './components/layout';
import { Toast, NetworkStatusBar } from './components/common';
import HomeScreen from './screens/HomeScreen';
import SearchScreen from './screens/SearchScreen';
import ExploreScreen from './screens/ExploreScreen';
import JournalScreen from './screens/JournalScreen';
import ServicesScreen from './screens/ServicesScreen';
import RequirementsScreen from './screens/RequirementsScreen';
import GuidanceScreen from './screens/GuidanceScreen';
import ExamplesScreen from './screens/ExamplesScreen';
import SavedCollectionsScreen from './screens/SavedCollectionsScreen';
import NotificationsScreen from './screens/NotificationsScreen';
import EngageScreen from './screens/EngageScreen';
import ProfileScreen from './screens/ProfileScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import AuthScreen from './screens/AuthScreen';
import JournalModal from './components/JournalModal';
import ReportIssueModal from './components/ReportIssueModal';
import { loadSession, clearSession } from './utils/authUtils';

const ONBOARDING_KEY = 'civnote_onboarding_done_v1';

const VALID_SCREENS = new Set([
  'home',
  'explore',
  'journal',
  'saved',
  'profile',
  'services',
  'requirements',
  'guidance',
  'examples',
  'engage',
  'search',
  'notifications'
]);

const SIDEBAR_NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'explore', label: 'Explore', icon: Compass },
  { id: 'journal', label: 'Journal', icon: BookOpen },
  { id: 'saved', label: 'Saved', icon: Bookmark },
  { id: 'profile', label: 'Profile', icon: UserCircle2 },
  { id: 'services', label: 'Services', icon: Building2 },
  { id: 'requirements', label: 'Requirements', icon: ClipboardCheck },
  { id: 'guidance', label: 'Guidance', icon: ListOrdered },
  { id: 'examples', label: 'Examples', icon: Lightbulb },
  { id: 'engage', label: 'Engage', icon: Users },
  { id: 'search', label: 'Search', icon: Search },
  { id: 'notifications', label: 'Alerts', icon: Bell }
];

const MOBILE_NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'explore', label: 'Explore', icon: Compass },
  { id: 'journal', label: 'Journal', icon: BookOpen },
  { id: 'saved', label: 'Saved', icon: Bookmark },
  { id: 'profile', label: 'Profile', icon: UserCircle2 }
];

function parseHashRoute() {
  try {
    const raw = window.location.hash.replace(/^#\/?/, '').trim();
    if (!raw) return { screen: 'home', subTab: null };
    const [rawScreen, rawSub] = raw.split('/');
    const target = VALID_SCREENS.has(rawScreen) ? rawScreen : 'home';
    return { screen: target, subTab: rawSub ? decodeURIComponent(rawSub) : null };
  } catch {
    return { screen: 'home', subTab: null };
  }
}

export default function App() {
  const {
    profile,
    theme,
    requests,
    reminders = [],
    toast,
    t,
    toggleTheme,
    syncAuthProfile,
    showToast,
    addEntry,
    updateEntry,
    deleteEntry,
    submitRequest
  } = useCivic();

  const initialRoute = parseHashRoute();
  const [screen, setScreen] = useState(initialRoute.screen);
  const [subTab, setSubTab] = useState(initialRoute.subTab);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashRoute();
      setScreen(next.screen);
      setSubTab(next.subTab);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);
  const [showOnboarding, setShowOnboarding] = useState(() => {
    try {
      return localStorage.getItem(ONBOARDING_KEY) !== 'true';
    } catch {
      return true;
    }
  });
  const [authSession, setAuthSession] = useState(() => loadSession());
  const [authInitialMode, setAuthInitialMode] = useState('login');
  const [journalModal, setJournalModal] = useState({ open: false, data: null });
  const [reportState, setReportState] = useState({ open: false, category: null });

  const finishOnboarding = () => {
    try {
      localStorage.setItem(ONBOARDING_KEY, 'true');
    } catch {
      // ignore storage errors
    }
    setShowOnboarding(false);
    setScreen('home');
    setSubTab(null);
  };

  const handleAuthenticated = (session) => {
    setAuthSession(session);
    if (!session.isGuest && session.name) {
      syncAuthProfile({ name: session.name, email: session.email || '' });
      showToast(`Welcome, ${session.name.split(' ')[0]}!`);
    } else {
      showToast('Exploring as Guest', 'info');
    }
    setScreen('home');
    setSubTab(null);
  };

  const handleSignOut = (nextMode = 'login') => {
    clearSession();
    setAuthInitialMode(nextMode);
    setAuthSession(null);
    showToast('Signed out', 'info');
  };

  if (showOnboarding) {
    return <OnboardingScreen onFinish={finishOnboarding} />;
  }

  if (!authSession) {
    const openReport = (defaultCategory = null) => {
    setReportState({ open: true, category: typeof defaultCategory === 'string' ? defaultCategory : null });
  };

  return (
      <AuthScreen
        key={authInitialMode}
        initialMode={authInitialMode}
        onAuthenticated={handleAuthenticated}
        onReplayOnboarding={() => setShowOnboarding(true)}
      />
    );
  }

  const openRequestsCount = requests.filter((r) => r.status !== 'Resolved').length;
  const unreadNotifications =
    (profile.notifications ?? true)
      ? reminders.filter((r) => !r.read && !r.done).length
      : 0;

  const initials = profile.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleNavigate = (targetScreen, targetSubTab = null) => {
    const safeScreen = VALID_SCREENS.has(targetScreen) ? targetScreen : 'home';
    const nextSub = targetSubTab ? String(targetSubTab) : null;
    setScreen(safeScreen);
    setSubTab(nextSub);
    const nextHash = nextSub
      ? `#/${safeScreen}/${encodeURIComponent(nextSub)}`
      : `#/${safeScreen}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openNewEntry = (prefill = null) => {
    const safePrefill = prefill && typeof prefill === 'object' && !prefill.nativeEvent ? prefill : null;
    setJournalModal({ open: true, data: safePrefill });
  };

  const openEditEntry = (entry) => {
    setJournalModal({ open: true, data: entry });
  };

  const handleSaveEntry = (payload) => {
    if (payload.id) {
      updateEntry(payload.id, payload);
    } else {
      addEntry(payload);
    }
  };

  const openReport = (defaultCategory = null) => {
    setReportState({ open: true, category: typeof defaultCategory === 'string' ? defaultCategory : null });
  };

  const sidebarNavItems = SIDEBAR_NAV_ITEMS.map((item) => ({
    ...item,
    label: t(`nav.${item.id}`)
  }));

  const mobileNavItems = MOBILE_NAV_ITEMS.map((item) => ({
    ...item,
    label: t(`nav.${item.id}`)
  }));

  return (
    <div className="app-shell">
      <Sidebar
        navItems={sidebarNavItems}
        screen={screen}
        onNavigate={handleNavigate}
        onNewEntry={openNewEntry}
        profile={profile}
        initials={initials}
        theme={theme}
        onToggleTheme={toggleTheme}
        openRequestsCount={openRequestsCount}
        unreadNotifications={unreadNotifications}
      />

      <AppHeader
        profile={profile}
        initials={initials}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigate={handleNavigate}
        unreadNotifications={unreadNotifications}
      />

      <main className="main-area">
        <NetworkStatusBar />
        <div key={`${screen}-${subTab || 'default'}`} className="screen-stage">
          {screen === 'home' && (
            <HomeScreen
              onNavigate={handleNavigate}
              onNewEntry={openNewEntry}
              onEditEntry={openEditEntry}
              onOpenReport={openReport}
            />
          )}
          {screen === 'search' && (
            <SearchScreen
              key={`search-${subTab || 'default'}`}
              initialQuery={subTab || ''}
              onNavigate={handleNavigate}
              onEditEntry={openEditEntry}
            />
          )}
          {screen === 'explore' && (
            <ExploreScreen
              key={`explore-${subTab || 'all'}`}
              initialTopicId={subTab && subTab !== 'bookmarked' ? subTab : null}
              initialOnlyBookmarked={subTab === 'bookmarked'}
              onNavigate={handleNavigate}
              onNewEntry={openNewEntry}
            />
          )}
          {screen === 'journal' && (
            <JournalScreen
              key={`journal-${subTab || 'all'}`}
              initialFilter={subTab || 'all'}
              onNewEntry={openNewEntry}
              onEditEntry={openEditEntry}
            />
          )}
          {screen === 'services' && (
            <ServicesScreen
              key={`services-${subTab || 'directory'}`}
              initialTab={subTab || 'directory'}
              onOpenReport={openReport}
              onNavigate={handleNavigate}
              onNewEntry={openNewEntry}
            />
          )}
          {screen === 'requirements' && (
            <RequirementsScreen onNewEntry={openNewEntry} />
          )}
          {screen === 'guidance' && (
            <GuidanceScreen
              key={`guidance-${subTab || 'default'}`}
              initialGuideId={subTab || null}
              onNavigate={handleNavigate}
              onNewEntry={openNewEntry}
            />
          )}
          {screen === 'examples' && (
            <ExamplesScreen
              key={`examples-${subTab || 'all'}`}
              initialExampleId={subTab || null}
              onNavigate={handleNavigate}
              onNewEntry={openNewEntry}
            />
          )}
          {screen === 'saved' && (
            <SavedCollectionsScreen
              onNavigate={handleNavigate}
              onEditEntry={openEditEntry}
            />
          )}
          {screen === 'notifications' && (
            <NotificationsScreen onNavigate={handleNavigate} />
          )}
          {screen === 'engage' && (
            <EngageScreen
              key={`engage-${subTab || 'events'}`}
              initialTab={subTab || 'events'}
              onNewEntry={openNewEntry}
            />
          )}
          {screen === 'profile' && (
            <ProfileScreen
              authSession={authSession}
              onSignOut={handleSignOut}
              onReplayOnboarding={() => setShowOnboarding(true)}
            />
          )}
        </div>
      </main>

      {(screen === 'home' || screen === 'journal') && (
        <button type="button" className="fab" onClick={() => openNewEntry()} aria-label={t('actions.newJournalEntry')}>
          <Plus size={19} strokeWidth={2.5} />
          <span>{t('actions.newNote')}</span>
        </button>
      )}

      <BottomNav
        navItems={mobileNavItems}
        screen={screen}
        onNavigate={handleNavigate}
        openRequestsCount={openRequestsCount}
      />

      <JournalModal
        open={journalModal.open}
        initialData={journalModal.data}
        onClose={() => setJournalModal({ open: false, data: null })}
        onSave={handleSaveEntry}
        onDelete={deleteEntry}
      />

      <ReportIssueModal
        open={reportState.open}
        defaultCategory={reportState.category}
        onClose={() => setReportState({ open: false, category: null })}
        onSubmit={submitRequest}
      />

      <Toast toast={toast} />
    </div>
  );
}
