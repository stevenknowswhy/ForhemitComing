'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import type {
  PartnerContact,
  ViewMode,
  CardViewMode,
  SortConfig,
  ActivityType,
  PartnerType,
  EngagementStage,
  StorageMeta,
  ExportedData,
} from '../types';
import { DEFAULT_CONTACTS } from '../constants';
import {
  getTodayDate,
  getCurrentTime,
  getCurrentTimestamp,
  getJourneySteps,
} from '../lib/formatters';
import {
  filterContacts,
  sortContacts,
  calculateMetrics,
  getNextStage,
  groupByStage,
  getOnboardingLists,
} from '../lib/calculations';

const STORAGE_KEY = 'esop_crm_contacts';
const META_KEY = 'esop_crm_meta';

export interface UsePartnerCRMOptions {
  /** When set, persists mutations to this admin API endpoint instead of localStorage. */
  apiBasePath?: string;
  /** Server-loaded initial contacts (used when apiBasePath is set). */
  initialContacts?: PartnerContact[];
  /** False when the backing DB table is unavailable (falls back to read-only / notice). */
  dbReady?: boolean;
}

function computeNextCounters(list: PartnerContact[]): StorageMeta {
  let maxId = 5;
  let maxNid = 99;
  let maxAid = 199;
  for (const c of list) {
    if (typeof c.id === 'number' && c.id > maxId) maxId = c.id;
    for (const n of c.notes_log ?? []) {
      const m = /^n(\d+)$/.exec(n.id);
      if (m && Number(m[1]) > maxNid) maxNid = Number(m[1]);
    }
    for (const a of c.activities ?? []) {
      const m = /^a(\d+)$/.exec(a.id);
      if (m && Number(m[1]) > maxAid) maxAid = Number(m[1]);
    }
  }
  return { nextId: maxId + 1, nextNid: maxNid + 1, nextAid: maxAid + 1 };
}

function uniqueSubId(prefix: 'n' | 'a', counter: number, isRemote: boolean): string {
  if (!isRemote) return `${prefix}${counter}`;
  return `${prefix}${Date.now()}-${counter}`;
}

export function usePartnerCRM(options: UsePartnerCRMOptions = {}) {
  const apiBasePath = options.apiBasePath;
  const dbReady = options.dbReady ?? true;
  const isRemote = Boolean(apiBasePath);

  const initialSeed = useMemo(() => {
    if (!isRemote) return [] as PartnerContact[];
    return options.initialContacts ?? [];
  }, [isRemote, options.initialContacts]);

  const initialCounters = useMemo(
    () => computeNextCounters(initialSeed),
    [initialSeed]
  );

  // Data state
  const [contacts, setContacts] = useState<PartnerContact[]>(initialSeed);
  const [nextId, setNextId] = useState(initialCounters.nextId);
  const [nextNid, setNextNid] = useState(initialCounters.nextNid);
  const [nextAid, setNextAid] = useState(initialCounters.nextAid);
  const [isLoaded, setIsLoaded] = useState(isRemote);
  const [legacyLocalCount, setLegacyLocalCount] = useState(0);
  const [saving, setSaving] = useState(false);

  // UI state
  const [currentView, setCurrentView] = useState<ViewMode>('all');
  const [currentType, setCurrentType] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [cardView, setCardView] = useState<CardViewMode>('grid');
  const [sort, setSort] = useState<SortConfig>({ field: null, dir: 'asc' });
  const [selectedContactId, setSelectedContactId] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingContactId, setEditingContactId] = useState<number | null>(null);
  const [toast, setToast] = useState<{ message: string; visible: boolean }>({
    message: '',
    visible: false,
  });
  const [importAreaVisible, setImportAreaVisible] = useState(false);

  // Synchronous mirror of latest committed contacts so persistence never
  // depends on when React executes a batched state updater.
  const contactsRef = useRef<PartnerContact[]>(contacts);
  contactsRef.current = contacts;
  const tempIdSeqRef = useRef(-1);
  // Tracks edits or deletes made to an optimistically created contact while its
  // initial POST is still in flight, so nothing is dropped or overwritten.
  const pendingCreatesRef = useRef<
    Map<number, { pendingPatch: boolean; pendingDelete: boolean }>
  >(new Map());

  const showToast = useCallback((message: string) => {
    setToast({ message, visible: true });
    setTimeout(() => setToast({ message: '', visible: false }), 3000);
  }, []);

  const persistUpdate = useCallback(
    async (contact: PartnerContact) => {
      if (!apiBasePath || !dbReady) return;
      if (contact.id < 1) {
        const entry = pendingCreatesRef.current.get(contact.id);
        if (entry) entry.pendingPatch = true;
        return;
      }
      setSaving(true);
      try {
        const res = await fetch(`${apiBasePath}/${contact.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(contact),
        });
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          showToast(data.error || 'Could not save partner to database');
        }
      } catch {
        showToast('Network error saving partner');
      } finally {
        setSaving(false);
      }
    },
    [apiBasePath, dbReady, showToast]
  );

  const persistDelete = useCallback(
    async (id: number) => {
      if (!apiBasePath || !dbReady) return;
      if (id < 1) {
        const entry = pendingCreatesRef.current.get(id);
        if (entry) entry.pendingDelete = true;
        return;
      }
      setSaving(true);
      try {
        const res = await fetch(`${apiBasePath}/${id}`, { method: 'DELETE' });
        if (!res.ok && res.status !== 204) {
          const data = await res.json().catch(() => ({}));
          showToast(data.error || 'Could not delete partner from database');
        }
      } catch {
        showToast('Network error deleting partner');
      } finally {
        setSaving(false);
      }
    },
    [apiBasePath, dbReady, showToast]
  );

  const persistCreate = useCallback(
    async (tempId: number, draft: PartnerContact) => {
      if (!apiBasePath || !dbReady) return;
      pendingCreatesRef.current.set(tempId, {
        pendingPatch: false,
        pendingDelete: false,
      });
      setSaving(true);
      try {
        const { id: _discard, ...payload } = draft;
        const res = await fetch(apiBasePath, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const pending = pendingCreatesRef.current.get(tempId);
        pendingCreatesRef.current.delete(tempId);

        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          setContacts((prev) => {
            const next = prev.filter((c) => c.id !== tempId);
            contactsRef.current = next;
            return next;
          });
          showToast(data.error || 'Could not create partner in database');
          return;
        }

        const created = (await res.json()) as PartnerContact;

        // If the user deleted the contact while POST was in flight, delete on server too.
        if (pending?.pendingDelete) {
          void persistDelete(created.id);
          return;
        }

        // Preserve any local edits made while POST was in flight instead of overwriting them.
        const latestLocal = contactsRef.current.find((c) => c.id === tempId);
        const reconciled: PartnerContact =
          pending?.pendingPatch && latestLocal
            ? { ...latestLocal, id: created.id }
            : created;

        setContacts((prev) => {
          const next = prev.map((c) => (c.id === tempId ? reconciled : c));
          contactsRef.current = next;
          return next;
        });
        setSelectedContactId((cur) => (cur === tempId ? created.id : cur));
        setEditingContactId((cur) => (cur === tempId ? created.id : cur));

        // Flush deferred edits now that the server-allocated ID is known.
        if (pending?.pendingPatch) {
          void persistUpdate(reconciled);
        }
      } catch {
        pendingCreatesRef.current.delete(tempId);
        setContacts((prev) => {
          const next = prev.filter((c) => c.id !== tempId);
          contactsRef.current = next;
          return next;
        });
        showToast('Network error creating partner');
      } finally {
        setSaving(false);
      }
    },
    [apiBasePath, dbReady, persistDelete, persistUpdate, showToast]
  );

  const persistBulk = useCallback(
    async (list: PartnerContact[]): Promise<boolean> => {
      if (!apiBasePath || !dbReady) return false;
      setSaving(true);
      try {
        const res = await fetch(apiBasePath, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contacts: list }),
        });
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          showToast(data.error || 'Could not save partners to database');
          return false;
        }
        return true;
      } catch {
        showToast('Network error saving partners');
        return false;
      } finally {
        setSaving(false);
      }
    },
    [apiBasePath, dbReady, showToast]
  );

  const saveToStorage = (data: PartnerContact[], meta: StorageMeta) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      localStorage.setItem(META_KEY, JSON.stringify(meta));
    } catch (e) {
      console.error('Storage failed:', e);
    }
  };

  // Load from localStorage only in local mode; in remote mode check if legacy browser data exists.
  useEffect(() => {
    if (isRemote) {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setLegacyLocalCount(parsed.length);
          }
        }
      } catch {
        // Ignore corrupt localStorage
      }
      return;
    }

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const meta = localStorage.getItem(META_KEY);

      if (saved) {
        const parsed = JSON.parse(saved);
        setContacts(parsed);
        contactsRef.current = parsed;
        if (meta) {
          const m: StorageMeta = JSON.parse(meta);
          setNextId(m.nextId || 6);
          setNextNid(m.nextNid || 100);
          setNextAid(m.nextAid || 200);
        }
        showToast('Loaded saved data');
      } else {
        const cloned = JSON.parse(JSON.stringify(DEFAULT_CONTACTS));
        setContacts(cloned);
        contactsRef.current = cloned;
        saveToStorage(cloned, { nextId: 6, nextNid: 100, nextAid: 200 });
      }
    } catch (e) {
      console.error('Load failed:', e);
      const cloned = JSON.parse(JSON.stringify(DEFAULT_CONTACTS));
      setContacts(cloned);
      contactsRef.current = cloned;
    }
    setIsLoaded(true);
  }, [isRemote, showToast]);

  // Auto-save to localStorage only in legacy local mode
  useEffect(() => {
    if (!isRemote && isLoaded) {
      saveToStorage(contacts, { nextId, nextNid, nextAid });
    }
  }, [isRemote, contacts, nextId, nextNid, nextAid, isLoaded]);

  const migrateFromLocalStorage = useCallback(async () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return;
      const parsed = JSON.parse(saved) as PartnerContact[];
      if (!Array.isArray(parsed) || parsed.length === 0) return;
      const ok = await persistBulk(parsed);
      if (ok) {
        setContacts(parsed);
        contactsRef.current = parsed;
        const counters = computeNextCounters(parsed);
        setNextId(counters.nextId);
        setNextNid(counters.nextNid);
        setNextAid(counters.nextAid);
        setLegacyLocalCount(0);
        showToast(`Migrated ${parsed.length} partners to database`);
      }
    } catch {
      showToast('Could not read legacy browser data');
    }
  }, [persistBulk, showToast]);

  // Derived data
  const filteredContacts = useMemo(() => {
    const filtered = filterContacts(contacts, {
      view: currentView,
      type: currentType,
      searchQuery,
    });
    return sortContacts(filtered, sort);
  }, [contacts, currentView, currentType, searchQuery, sort]);

  const metrics = useMemo(() => calculateMetrics(contacts), [contacts]);
  const pipelineGroups = useMemo(() => groupByStage(contacts), [contacts]);
  const onboardingLists = useMemo(() => getOnboardingLists(contacts), [contacts]);

  const selectedContact = useMemo(() => {
    return contacts.find((c) => c.id === selectedContactId) || null;
  }, [contacts, selectedContactId]);

  const editingContact = useMemo(() => {
    return contacts.find((c) => c.id === editingContactId) || null;
  }, [contacts, editingContactId]);

  // Compute the updated contact synchronously from contactsRef BEFORE calling
  // setContacts, so remote persistence never depends on React batch timing.
  const updateAndPersist = useCallback(
    (contactId: number, transform: (c: PartnerContact) => PartnerContact) => {
      const existing = contactsRef.current.find((c) => c.id === contactId);
      if (!existing) return;
      const updated = transform(existing);
      const nextList = contactsRef.current.map((c) =>
        c.id === contactId ? updated : c
      );
      contactsRef.current = nextList;
      setContacts(nextList);
      void persistUpdate(updated);
    },
    [persistUpdate]
  );

  // Actions
  const addContact = useCallback(
    (data: Partial<PartnerContact>) => {
      const type = (data.type as PartnerType) || 'Other';
      const steps = getJourneySteps(type);
      const journey: Record<
        string,
        { status: 'pending' | 'current' | 'done'; date: string | null }
      > = {};

      steps.forEach((s, i) => {
        journey[s.id] = { status: i === 0 ? 'current' : 'pending', date: null };
      });

      const assignedId = isRemote ? tempIdSeqRef.current-- : nextId;
      const newContact: PartnerContact = {
        id: assignedId,
        first: data.first || '',
        last: data.last || '',
        firm: data.firm || '',
        type,
        email: data.email || '',
        phone: data.phone || '',
        states: data.states || [],
        stage: (data.stage as EngagementStage) || 'prospect',
        lastContact: data.lastContact || getTodayDate(),
        notes: data.notes || '',
        preferred: data.preferred || false,
        journey,
        notes_log: [],
        activities: [
          {
            id: uniqueSubId('a', nextAid, isRemote),
            text: 'Contact added',
            date: getTodayDate(),
            time: getCurrentTime(),
            type: 'call',
          },
        ],
      };

      const nextList = [...contactsRef.current, newContact];
      contactsRef.current = nextList;
      setContacts(nextList);
      if (!isRemote) {
        setNextId((prev) => prev + 1);
      }
      setNextAid((prev) => prev + 1);
      if (isRemote) {
        void persistCreate(assignedId, newContact);
      }
      showToast('Contact created');
      return newContact;
    },
    [isRemote, nextId, nextAid, persistCreate, showToast]
  );

  const updateContact = useCallback(
    (id: number, data: Partial<PartnerContact>) => {
      updateAndPersist(id, (c) => ({ ...c, ...data }));
      showToast('Contact updated');
    },
    [updateAndPersist, showToast]
  );

  const deleteContact = useCallback(
    (id: number) => {
      const nextList = contactsRef.current.filter((c) => c.id !== id);
      contactsRef.current = nextList;
      setContacts(nextList);
      void persistDelete(id);
      showToast('Contact removed');
    },
    [persistDelete, showToast]
  );

  const markJourneyStepDone = useCallback(
    (contactId: number, stepId: string) => {
      const aid = nextAid;
      setNextAid((prev) => prev + 1);
      updateAndPersist(contactId, (c) => {
        const journey = { ...c.journey };
        journey[stepId] = {
          ...journey[stepId],
          status: 'done',
          date: getTodayDate(),
        };
        const activities = [...(c.activities || [])];
        const step = getJourneySteps(c.type).find((s) => s.id === stepId);
        activities.unshift({
          id: uniqueSubId('a', aid, isRemote),
          text: `Completed: ${step?.name || stepId}`,
          date: getTodayDate(),
          time: getCurrentTime(),
          type: 'deal',
        });
        return {
          ...c,
          journey,
          activities,
          lastContact: getTodayDate(),
        };
      });
    },
    [isRemote, nextAid, updateAndPersist]
  );

  const markJourneyDocSent = useCallback(
    (contactId: number, stepId: string) => {
      const aid = nextAid;
      setNextAid((prev) => prev + 1);
      updateAndPersist(contactId, (c) => {
        const journey = { ...c.journey };
        journey[stepId] = {
          ...journey[stepId],
          docSent: true,
          status: journey[stepId]?.status || 'current',
        };
        const activities = [...(c.activities || [])];
        const step = getJourneySteps(c.type).find((s) => s.id === stepId);
        activities.unshift({
          id: uniqueSubId('a', aid, isRemote),
          text: `Sent: ${step?.docLabel || 'document'}`,
          date: getTodayDate(),
          time: getCurrentTime(),
          type: 'doc',
        });
        return {
          ...c,
          journey,
          activities,
          lastContact: getTodayDate(),
        };
      });
    },
    [isRemote, nextAid, updateAndPersist]
  );

  const undoJourneyStep = useCallback(
    (contactId: number, stepId: string) => {
      updateAndPersist(contactId, (c) => {
        const journey = { ...c.journey };
        journey[stepId] = { status: 'pending', date: null, docSent: false };
        return { ...c, journey };
      });
    },
    [updateAndPersist]
  );

  const addNote = useCallback(
    (contactId: number, text: string) => {
      const nid = nextNid;
      setNextNid((prev) => prev + 1);
      updateAndPersist(contactId, (c) => ({
        ...c,
        notes_log: [
          {
            id: uniqueSubId('n', nid, isRemote),
            text,
            ts: getCurrentTimestamp(),
          },
          ...(c.notes_log || []),
        ],
      }));
    },
    [isRemote, nextNid, updateAndPersist]
  );

  const deleteNote = useCallback(
    (contactId: number, noteId: string) => {
      updateAndPersist(contactId, (c) => ({
        ...c,
        notes_log: (c.notes_log || []).filter((n) => n.id !== noteId),
      }));
    },
    [updateAndPersist]
  );

  const addActivity = useCallback(
    (contactId: number, text: string, type: ActivityType) => {
      const aid = nextAid;
      setNextAid((prev) => prev + 1);
      updateAndPersist(contactId, (c) => ({
        ...c,
        activities: [
          {
            id: uniqueSubId('a', aid, isRemote),
            text,
            date: getTodayDate(),
            time: getCurrentTime(),
            type,
          },
          ...(c.activities || []),
        ],
        lastContact: getTodayDate(),
      }));
    },
    [isRemote, nextAid, updateAndPersist]
  );

  const deleteActivity = useCallback(
    (contactId: number, activityId: string) => {
      updateAndPersist(contactId, (c) => ({
        ...c,
        activities: (c.activities || []).filter((a) => a.id !== activityId),
      }));
    },
    [updateAndPersist]
  );

  const advanceStage = useCallback(
    (contactId: number) => {
      const target = contactsRef.current.find((c) => c.id === contactId);
      if (!target) return;
      const nextStage = getNextStage(target.stage);
      if (!nextStage) return;
      const aid = nextAid;
      setNextAid((prev) => prev + 1);
      updateAndPersist(contactId, (c) => {
        const activities = [...(c.activities || [])];
        activities.unshift({
          id: uniqueSubId('a', aid, isRemote),
          text: `Stage advanced to: ${nextStage}`,
          date: getTodayDate(),
          time: getCurrentTime(),
          type: 'deal',
        });
        return {
          ...c,
          stage: nextStage as EngagementStage,
          preferred: nextStage === 'preferred' ? true : c.preferred,
          activities,
          lastContact: getTodayDate(),
        };
      });
    },
    [isRemote, nextAid, updateAndPersist]
  );

  const exportData = useCallback(() => {
    const data: ExportedData = {
      contacts,
      exportedAt: new Date().toISOString(),
      version: '2.1',
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `esop-crm-backup-${getTodayDate()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Data exported');
  }, [contacts, showToast]);

  const importData = useCallback(
    (jsonString: string) => {
      try {
        const data: ExportedData = JSON.parse(jsonString);
        if (data.contacts && Array.isArray(data.contacts)) {
          contactsRef.current = data.contacts;
          setContacts(data.contacts);
          const counters = computeNextCounters(data.contacts);
          setNextId(counters.nextId);
          setNextNid(counters.nextNid);
          setNextAid(counters.nextAid);
          void persistBulk(data.contacts);
          showToast('Import successful');
          return true;
        }
        showToast('Invalid data format');
        return false;
      } catch {
        showToast('Invalid JSON');
        return false;
      }
    },
    [persistBulk, showToast]
  );

  const resetData = useCallback(() => {
    const defaults: PartnerContact[] = JSON.parse(
      JSON.stringify(DEFAULT_CONTACTS)
    );
    contactsRef.current = defaults;
    setContacts(defaults);
    setNextId(6);
    setNextNid(100);
    setNextAid(200);
    void persistBulk(defaults);
    showToast('Reset to demo data');
  }, [persistBulk, showToast]);

  const toggleSort = useCallback((field: SortConfig['field']) => {
    setSort((prev) => {
      if (prev.field === field) {
        return { field, dir: prev.dir === 'asc' ? 'desc' : 'asc' };
      }
      return { field, dir: 'asc' };
    });
  }, []);

  const setFilter = useCallback((view: ViewMode, type: string | null = null) => {
    setCurrentView(view);
    setCurrentType(type);
  }, []);

  return {
    // Data
    contacts,
    filteredContacts,
    isLoaded,
    saving,
    legacyLocalCount,

    // State
    currentView,
    currentType,
    searchQuery,
    cardView,
    sort,
    selectedContact,
    editingContact,
    toast,
    importAreaVisible,
    metrics,
    pipelineGroups,
    onboardingLists,

    // Actions
    setSearchQuery,
    setCardView,
    setSelectedContactId,
    setIsModalOpen,
    setEditingContactId,
    setImportAreaVisible,
    migrateFromLocalStorage,

    // CRUD
    addContact,
    updateContact,
    deleteContact,

    // Journey
    markJourneyStepDone,
    markJourneyDocSent,
    undoJourneyStep,

    // Notes & Activities
    addNote,
    deleteNote,
    addActivity,
    deleteActivity,
    advanceStage,

    // Import/Export
    exportData,
    importData,
    resetData,

    // UI
    toggleSort,
    setFilter,
    showToast,

    // Modals
    isModalOpen,
    selectedContactId,
  };
}
