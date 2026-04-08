import { MONTH_NAMES } from "@/lib/calendar-utils";
import type { RangeNote } from "@/hooks/useCalendar";
import { X, Plus, CalendarRange, StickyNote } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface CalendarNotesProps {
  year: number;
  month: number;
  value: string;
  onChange: (text: string) => void;
  rangeNotes: RangeNote[];
  hasCompleteRange: boolean;
  rangeLabel: string;
  onAddRangeNote: (text: string) => void;
  onUpdateRangeNote: (id: string, text: string) => void;
  onDeleteRangeNote: (id: string) => void;
}

const CalendarNotes = ({
  year,
  month,
  value,
  onChange,
  rangeNotes,
  hasCompleteRange,
  rangeLabel,
  onAddRangeNote,
  onUpdateRangeNote,
  onDeleteRangeNote,
}: CalendarNotesProps) => {
  const [newRangeNote, setNewRangeNote] = useState("");
  const [activeTab, setActiveTab] = useState<"month" | "range">("month");

  const handleAddRangeNote = (e: React.MouseEvent | React.KeyboardEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (!newRangeNote.trim()) return;
    onAddRangeNote(newRangeNote.trim());
    setNewRangeNote("");
  };

  const formatRangeDate = (iso: string) => {
    const [y, m, day] = iso.split("-").map(Number);
    const d = new Date(y, m - 1, day);
    return `${d.getDate()} ${MONTH_NAMES[d.getMonth()].slice(0, 3)}`;
  };

  return (
    <div className="flex flex-col gap-3" onClick={(e) => e.stopPropagation()}>
      {/* Tabs */}
      <div className="flex gap-1 p-0.5 rounded-md bg-secondary">
        <button
          onClick={() => setActiveTab("month")}
          className={cn(
            "flex-1 flex items-center justify-center gap-1 text-xs font-medium py-1.5 rounded-sm transition-colors",
            activeTab === "month"
              ? "bg-card text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <StickyNote className="w-3 h-3" />
          Month
        </button>
        <button
          onClick={() => setActiveTab("range")}
          className={cn(
            "flex-1 flex items-center justify-center gap-1 text-xs font-medium py-1.5 rounded-sm transition-colors",
            activeTab === "range"
              ? "bg-card text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <CalendarRange className="w-3 h-3" />
          Range
          {rangeNotes.length > 0 && (
            <span className="ml-0.5 w-4 h-4 rounded-full bg-primary text-primary-foreground text-[10px] flex items-center justify-center">
              {rangeNotes.length}
            </span>
          )}
        </button>
      </div>

      {/* Month notes */}
      {activeTab === "month" && (
        <div className="animate-fade-slide-in">
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={`Notes for ${MONTH_NAMES[month]} ${year}...`}
            className="w-full min-h-[140px] md:min-h-[180px] bg-transparent text-sm text-foreground placeholder:text-muted-foreground/60 resize-none focus:outline-none leading-[28px]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(transparent, transparent 27px, hsl(var(--calendar-note-line)) 27px, hsl(var(--calendar-note-line)) 28px)",
            }}
          />
        </div>
      )}

      {/* Range notes */}
      {activeTab === "range" && (
        <div className="animate-fade-slide-in flex flex-col gap-3">
          {/* Add note for current range */}
          {hasCompleteRange && (
            <div className="flex flex-col gap-1.5">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                Add note for {rangeLabel}
              </span>
              <div className="flex gap-1.5">
                <input
                  value={newRangeNote}
                  onChange={(e) => setNewRangeNote(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleAddRangeNote(e);
                    }
                  }}
                  placeholder="Type a note..."
                  className="flex-1 min-w-0 text-sm bg-secondary/50 rounded-md px-2.5 py-1.5 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-ring"
                />
                <button
                  onClick={handleAddRangeNote}
                  disabled={!newRangeNote.trim()}
                  className="shrink-0 flex items-center justify-center p-1.5 rounded-md bg-primary text-primary-foreground disabled:opacity-40 hover:opacity-90 transition-opacity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {!hasCompleteRange && rangeNotes.length === 0 && (
            <p className="text-xs text-muted-foreground py-4 text-center">
              Select a date range to attach notes
            </p>
          )}

          {/* Existing range notes */}
          <div className="flex flex-col gap-2 max-h-[200px] overflow-y-auto">
            {rangeNotes.map((rn) => (
              <div
                key={rn.id}
                className="group flex flex-col gap-1 p-2 rounded-md bg-white/40 dark:bg-black/40 backdrop-blur-md border border-white/40 dark:border-white/20 shadow-sm transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-primary tracking-wide">
                    {formatRangeDate(rn.start)} — {formatRangeDate(rn.end)}
                  </span>
                  <button
                    onClick={() => onDeleteRangeNote(rn.id)}
                    className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive transition-all"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
                <input
                  value={rn.text}
                  onChange={(e) => onUpdateRangeNote(rn.id, e.target.value)}
                  className="text-sm bg-transparent text-foreground focus:outline-none"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CalendarNotes;
