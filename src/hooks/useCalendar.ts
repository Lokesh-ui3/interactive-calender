import { useState, useCallback, useEffect, useMemo } from "react";

export interface DateRange {
  start: Date | null;
  end: Date | null;
}

export interface RangeNote {
  id: string;
  start: string;
  end: string;
  text: string;
}

export interface NotesMap {
  [monthKey: string]: string;
}

const NOTES_STORAGE_KEY = "calendar-notes";
const RANGE_NOTES_STORAGE_KEY = "calendar-range-notes";

function loadNotes(): NotesMap {
  try {
    const stored = localStorage.getItem(NOTES_STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

function saveNotes(notes: NotesMap) {
  localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
}

function loadRangeNotes(): RangeNote[] {
  try {
    const stored = localStorage.getItem(RANGE_NOTES_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveRangeNotes(notes: RangeNote[]) {
  localStorage.setItem(RANGE_NOTES_STORAGE_KEY, JSON.stringify(notes));
}

function toDateKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function useCalendar() {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [range, setRange] = useState<DateRange>({ start: null, end: null });
  const [notes, setNotes] = useState<NotesMap>(loadNotes);
  const [rangeNotes, setRangeNotes] = useState<RangeNote[]>(loadRangeNotes);
  const [selectingEnd, setSelectingEnd] = useState(false);

  useEffect(() => { saveNotes(notes); }, [notes]);
  useEffect(() => { saveRangeNotes(rangeNotes); }, [rangeNotes]);

  const goToPrevMonth = useCallback(() => {
    setMonth((m) => {
      if (m === 0) { setYear((y) => y - 1); return 11; }
      return m - 1;
    });
  }, []);

  const goToNextMonth = useCallback(() => {
    setMonth((m) => {
      if (m === 11) { setYear((y) => y + 1); return 0; }
      return m + 1;
    });
  }, []);

  const goToToday = useCallback(() => {
    const now = new Date();
    setYear(now.getFullYear());
    setMonth(now.getMonth());
  }, []);

  const handleDayClick = useCallback((date: Date) => {
    if (!selectingEnd) {
      setRange({ start: date, end: null });
      setSelectingEnd(true);
    } else {
      setRange((prev) => ({ ...prev, end: date }));
      setSelectingEnd(false);
    }
  }, [selectingEnd]);

  const clearRange = useCallback(() => {
    setRange({ start: null, end: null });
    setSelectingEnd(false);
  }, []);

  const monthKey = `${year}-${month}`;

  const updateNote = useCallback(
    (text: string) => {
      setNotes((prev) => ({ ...prev, [monthKey]: text }));
    },
    [monthKey]
  );

  const currentNote = notes[monthKey] || "";

  const visibleRangeNotes = useMemo(() => {
    const monthStart = new Date(year, month, 1);
    const monthEnd = new Date(year, month + 1, 0);
    const parseDate = (iso: string) => {
      const [y, m, d] = iso.split("-").map(Number);
      return new Date(y, m - 1, d);
    };
    return rangeNotes.filter((rn) => {
      const s = parseDate(rn.start);
      const e = parseDate(rn.end);
      return s <= monthEnd && e >= monthStart;
    });
  }, [rangeNotes, year, month]);

  const addRangeNote = useCallback((text: string) => {
    if (!range.start || !range.end) return;
    const s = range.start.getTime() <= range.end.getTime() ? range.start : range.end;
    const e = range.start.getTime() <= range.end.getTime() ? range.end : range.start;
    const note: RangeNote = {
      id: crypto.randomUUID(),
      start: toDateKey(s),
      end: toDateKey(e),
      text,
    };
    setRangeNotes((prev) => [...prev, note]);
    // Keep range visible so user can see the note was added
  }, [range]);

  const updateRangeNote = useCallback((id: string, text: string) => {
    setRangeNotes((prev) =>
      prev.map((rn) => (rn.id === id ? { ...rn, text } : rn))
    );
  }, []);

  const deleteRangeNote = useCallback((id: string) => {
    setRangeNotes((prev) => prev.filter((rn) => rn.id !== id));
  }, []);

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in inputs or textareas
      const target = e.target as HTMLElement;
      if (['INPUT', 'TEXTAREA'].includes(target?.tagName)) return;

      switch(e.key) {
        case 'ArrowRight': 
          goToNextMonth(); 
          break;
        case 'ArrowLeft': 
          goToPrevMonth(); 
          break;
        case 't': 
        case 'T': 
          goToToday(); 
          break;
        case 'Escape': 
          clearRange(); 
          break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToNextMonth, goToPrevMonth, goToToday, clearRange]);

  return {
    year,
    month,
    range,
    selectingEnd,
    currentNote,
    visibleRangeNotes,
    goToPrevMonth,
    goToNextMonth,
    goToToday,
    handleDayClick,
    clearRange,
    updateNote,
    addRangeNote,
    updateRangeNote,
    deleteRangeNote,
  };
}
