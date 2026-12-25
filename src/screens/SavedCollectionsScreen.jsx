import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  FolderPlus,
  FolderOpen,
  Trash2,
  ArrowUpRight,
  HardDrive,
  Compass,
  Building2,
  Lightbulb,
  BookOpen,
  X,
  Plus
} from 'lucide-react';
import { useCivic } from '../context/CivicContext';
import {
  EXPLORE_TOPICS,
  GOV_SERVICES,
  CIVIC_EXAMPLES,
  formatShortDate
} from '../data/civicData';
import { PageHeader, SearchBar, EmptyState } from '../components/common';

const TYPE_FILTERS = [
  { id: 'all', label: 'All Saved' },
  { id: 'topic', label: 'Civic Guides' },
  { id: 'service', label: 'Gov Services' },
  { id: 'example', label: 'Examples' },
  { id: 'journal', label: 'Journal Notes' }
];

const TYPE_META = {
  topic: { label: 'Civic Guide', icon: Compass, badge: 'badge-teal' },
  service: { label: 'Gov Service', icon: Building2, badge: 'badge-navy' },
  example: { label: 'Example', icon: Lightbulb, badge: 'badge-warm' },
  journal: { label: 'Journal Note', icon: BookOpen, badge: 'badge-success' }
};

export default function SavedCollectionsScreen({ onNavigate, onEditEntry }) {
  const {
    bookmarkedTopicIds = [],
    savedServiceIds = [],
    bookmarkedExampleIds = [],
    entries = [],
    collections = [],
    toggleBookmarkTopic,
    toggleSaveService,
    toggleBookmarkExample,
    toggleBookmark,
    createCollection,
    deleteCollection,
    toggleItemInCollection,
    t
  } = useCivic();

  const [typeFilter, setTypeFilter] = useState('all');
  const [collectionFilter, setCollectionFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [colName, setColName] = useState('');
  const [colDesc, setColDesc] = useState('');
  const [confirmColDelete, setConfirmColDelete] = useState(null);

  // Build unified normalized list of all bookmarked items
  const allSavedItems = useMemo(() => {
    const items = [];

    bookmarkedTopicIds.forEach((id) => {
      const topic = EXPLORE_TOPICS.find((t) => t.id === id);
      if (!topic) return;
      items.push({
        key: `topic:${id}`,
        id,
        type: 'topic',
        title: topic.title,
        subtitle: topic.tag,
        description: topic.summary,
        meta: topic.readTime,
        open: () => onNavigate?.('explore', topic.id),
        remove: () => toggleBookmarkTopic(id)
      });
    });

    savedServiceIds.forEach((id) => {
      const svc = GOV_SERVICES.find((s) => s.id === id);
      if (!svc) return;
      items.push({
        key: `service:${id}`,
        id,
        type: 'service',
        title: svc.name,
        subtitle: svc.department,
        description: svc.summary,
        meta: svc.processingTime,
        open: () => onNavigate?.('services', svc.category),
        remove: () => toggleSaveService(id)
      });
    });

    bookmarkedExampleIds.forEach((id) => {
      const ex = CIVIC_EXAMPLES.find((e) => e.id === id);
      if (!ex) return;
      items.push({
        key: `example:${id}`,
        id,
        type: 'example',
        title: ex.title,
        subtitle: ex.tag,
        description: ex.summary,
        meta: ex.timeframe,
        open: () => onNavigate?.('examples', ex.id),
        remove: () => toggleBookmarkExample(id)
      });
    });

    entries
      .filter((e) => e.bookmarked)
      .forEach((entry) => {
        items.push({
          key: `journal:${entry.id}`,
          id: entry.id,
          type: 'journal',
          title: entry.title,
          subtitle: formatShortDate(entry.date),
          description: entry.notes || 'Personal journal reflection.',
          meta: entry.location || 'My Civic Journal',
          open: () => onEditEntry?.(entry),
          remove: () => toggleBookmark(entry.id)
        });
      });

    return items;
  }, [
    bookmarkedTopicIds,
    savedServiceIds,
    bookmarkedExampleIds,
    entries,
    onNavigate,
    onEditEntry,
    toggleBookmarkTopic,
    toggleSaveService,
    toggleBookmarkExample,
    toggleBookmark
  ]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    const activeCol =
      collectionFilter !== 'all' ? collections.find((c) => c.id === collectionFilter) : null;

    return allSavedItems.filter((item) => {
      if (typeFilter !== 'all' && item.type !== typeFilter) return false;
      if (activeCol && !(activeCol.itemKeys || []).includes(item.key)) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      );
    });
  }, [allSavedItems, typeFilter, collectionFilter, collections, query]);

  const handleCreateCollection = (e) => {
    e.preventDefault();
    if (!colName.trim()) return;
    createCollection(colName, colDesc);
    setColName('');
    setColDesc('');
    setShowCreateForm(false);
  };

  const countByType = (t) =>
    t === 'all' ? allSavedItems.length : allSavedItems.filter((i) => i.type === t).length;

  return (
    <div>
      <PageHeader
        eyebrow={
          <>
            <HardDrive size={12} /> {t('screens.savedEyebrow')}
          </>
        }
        title={t('screens.savedTitle')}
        subtitle={t('screens.savedSubtitle')}
        actions={
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setShowCreateForm((v) => !v)}
          >
            <FolderPlus size={16} /> {showCreateForm ? 'Close Form' : 'New Collection'}
          </button>
        }
      />

      {/* Create New Collection Form */}
      {showCreateForm && (
        <section className="card section-block" style={{ borderColor: 'var(--primary-light)' }}>
          <h2 className="section-title" style={{ marginBottom: 12 }}>
            Create Custom Collection
          </h2>
          <form onSubmit={handleCreateCollection}>
            <div className="field-row">
              <div className="field">
                <label htmlFor="col-name">Collection Name *</label>
                <input
                  id="col-name"
                  className="input"
                  placeholder="e.g., City Hall Errands, Spring Voting"
                  value={colName}
                  onChange={(e) => setColName(e.target.value)}
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="col-desc">Short Description (optional)</label>
                <input
                  id="col-desc"
                  className="input"
                  placeholder="What do you plan to keep here?"
                  value={colDesc}
                  onChange={(e) => setColDesc(e.target.value)}
                />
              </div>
            </div>
            <div className="row-wrap" style={{ justifyContent: 'flex-end' }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setShowCreateForm(false)}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary btn-sm">
                <Plus size={14} /> Create Collection
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Custom Collections Cards Row */}
      <section className="section-block">
        <div className="section-head">
          <h2 className="section-title">
            <FolderOpen size={17} color="var(--primary)" /> My Collections ({collections.length})
          </h2>
          {collectionFilter !== 'all' && (
            <button
              type="button"
              className="link-btn"
              onClick={() => setCollectionFilter('all')}
            >
              Show All Items <X size={14} />
            </button>
          )}
        </div>

        <div className="collections-grid">
          <button
            type="button"
            className={`collection-card ${collectionFilter === 'all' ? 'active' : ''}`}
            onClick={() => setCollectionFilter('all')}
          >
            <div className="row-between" style={{ width: '100%' }}>
              <span className="badge badge-teal">All</span>
              <span className="muted" style={{ fontWeight: 700 }}>{allSavedItems.length} items</span>
            </div>
            <div className="collection-title">All Bookmarks</div>
            <div className="collection-desc">Everything saved across CivNote.</div>
          </button>

          {collections.map((col) => {
            const validCount = (col.itemKeys || []).filter((k) =>
              allSavedItems.some((item) => item.key === k)
            ).length;
            const active = collectionFilter === col.id;
            return (
              <div key={col.id} className={`collection-card ${active ? 'active' : ''}`}>
                <div className="row-between" style={{ width: '100%' }}>
                  <button
                    type="button"
                    className="badge badge-navy"
                    onClick={() => setCollectionFilter(active ? 'all' : col.id)}
                  >
                    {validCount} {validCount === 1 ? 'item' : 'items'}
                  </button>
                  {confirmColDelete === col.id ? (
                    <div className="row-wrap" style={{ gap: 4 }}>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        style={{ height: 26, padding: '0 8px', fontSize: '0.7rem' }}
                        onClick={() => {
                          if (collectionFilter === col.id) setCollectionFilter('all');
                          deleteCollection(col.id);
                          setConfirmColDelete(null);
                        }}
                      >
                        Delete
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        style={{ height: 26, padding: '0 6px', fontSize: '0.7rem' }}
                        onClick={() => setConfirmColDelete(null)}
                      >
                        No
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="btn-ghost"
                      style={{ padding: 4, borderRadius: 6, color: 'var(--ink-muted)' }}
                      aria-label={`Delete collection ${col.name}`}
                      onClick={() => setConfirmColDelete(col.id)}
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
                <button
                  type="button"
                  style={{ textAlign: 'left', width: '100%' }}
                  onClick={() => setCollectionFilter(active ? 'all' : col.id)}
                >
                  <div className="collection-title">{col.name}</div>
                  <div className="collection-desc">
                    {col.description || 'Custom saved collection.'}
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Search & Type Filters */}
      <SearchBar
        value={query}
        onChange={setQuery}
        placeholder="Search saved guides, services, examples, or journal notes..."
      />

      <div className="chip-row">
        {TYPE_FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            className={`chip ${typeFilter === f.id ? 'active' : ''}`}
            onClick={() => setTypeFilter(f.id)}
          >
            {f.label} ({countByType(f.id)})
          </button>
        ))}
      </div>

      {/* Organized Saved Topic Cards */}
      {filteredItems.length === 0 ? (
        <EmptyState
          icon={Bookmark}
          title="No saved items in this view"
          description={
            collectionFilter !== 'all'
              ? 'Switch back to All Bookmarks and tag items into this collection using the collection chips on any card.'
              : 'Bookmark any guide, government service, example scenario, or journal note to keep it here.'
          }
          action={
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setTypeFilter('all');
                setCollectionFilter('all');
                setQuery('');
              }}
            >
              Show All Saved Items
            </button>
          }
        />
      ) : (
        <div className="grid-2">
          {filteredItems.map((item) => {
            const meta = TYPE_META[item.type];
            const Icon = meta.icon;
            return (
              <article key={item.key} className="card card-interactive stack-sm">
                <div className="row-between">
                  <span className={`badge ${meta.badge}`}>
                    <Icon size={12} /> {meta.label}
                  </span>
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    style={{ height: 30, padding: '0 10px', fontSize: '0.74rem' }}
                    onClick={item.remove}
                    aria-label={`Remove ${item.title} from saved`}
                  >
                    <Trash2 size={12} /> Remove
                  </button>
                </div>

                <div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.02rem', fontWeight: 700, marginBottom: 4 }}>
                    {item.title}
                  </h3>
                  <div className="muted" style={{ fontSize: '0.75rem', fontWeight: 600, marginBottom: 6 }}>
                    {item.subtitle} · {item.meta}
                  </div>
                  <p className="entry-excerpt" style={{ WebkitLineClamp: 2 }}>
                    {item.description}
                  </p>
                </div>

                {/* Assign to Custom Collections */}
                {collections.length > 0 && (
                  <div className="row-wrap" style={{ gap: 5, paddingTop: 4 }}>
                    {collections.map((col) => {
                      const inCol = (col.itemKeys || []).includes(item.key);
                      return (
                        <button
                          key={col.id}
                          type="button"
                          className={`col-tag-btn ${inCol ? 'active' : ''}`}
                          onClick={() => toggleItemInCollection(col.id, item.key)}
                        >
                          {inCol ? '✓ ' : '+ '}
                          {col.name}
                        </button>
                      );
                    })}
                  </div>
                )}

                <div className="entry-footer">
                  <span className="muted" style={{ fontSize: '0.74rem' }}>Saved locally</span>
                  <button type="button" className="btn btn-primary btn-sm" onClick={item.open}>
                    Open <ArrowUpRight size={14} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
