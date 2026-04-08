import { ChevronLeft, ChevronRight, RotateCcw, X, Download } from "lucide-react";
import { useRef, useEffect } from "react";
import { useCalendar } from "@/hooks/useCalendar";
import { MONTH_NAMES, MONTH_IMAGES } from "@/lib/calendar-utils";
import CalendarHero from "./CalendarHero";
import CalendarGrid from "./CalendarGrid";
import CalendarNotes from "./CalendarNotes";
import SpiralBinding from "./SpiralBinding";
import { Button } from "@/components/ui/button";
import html2canvas from "html2canvas";
import { FastAverageColor } from "fast-average-color";
import { toast } from "sonner";

const WallCalendar = () => {
  const {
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
  } = useCalendar();

  const calendarRef = useRef<HTMLDivElement>(null);

  // Dynamic Theme Extraction based on Hero Image
  useEffect(() => {
    const fac = new FastAverageColor();
    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.src = MONTH_IMAGES[month];
    img.onload = () => {
      try {
        const color = fac.getColor(img);
        const [r, g, b] = color.value;
        const rn = r / 255, gn = g / 255, bn = b / 255;
        const max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn);
        let h = 0, s = 0, l = (max + min) / 2;
        if (max !== min) {
          const d = max - min;
          s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
          switch (max) {
            case rn: h = (gn - bn) / d + (gn < bn ? 6 : 0); break;
            case gn: h = (bn - rn) / d + 2; break;
            case bn: h = (rn - gn) / d + 4; break;
          }
          h /= 6;
        }
        
        // Enhance saturation & brightness to make the UI pop instead of looking dull
        const hVal = Math.round(h * 360);
        const sVal = Math.max(Math.round(s * 100), 75); // Minimum 75% saturation for punchy UI
        const lVal = Math.round(l * 100);
        const lClamp = lVal > 70 ? 70 : (lVal < 30 ? 30 : lVal); // Keep lightness in sweet spot
        
        const hslString = `${hVal} ${sVal}% ${lClamp}%`;
        
        document.documentElement.style.setProperty('--primary', hslString);
        document.documentElement.style.setProperty('--calendar-range-start', hslString);
        document.documentElement.style.setProperty('--calendar-range-end', hslString);
        document.documentElement.style.setProperty('--calendar-weekend', hslString);
        document.documentElement.style.setProperty('--calendar-today', hslString);
      } catch(e) {
        console.error("Theme extraction failed:", e);
      }
    };
    return () => fac.destroy();
  }, [month]);

  // Snapshot Snapshot Generation
  const handleExport = async () => {
    if (!calendarRef.current) return;
    try {
      toast.info("Generating calendar snapshot...", { id: "export" });
      const canvas = await html2canvas(calendarRef.current, { 
        scale: 2, 
        useCORS: true, 
        backgroundColor: null 
      });
      const dataUrl = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = `Calendar_${MONTH_NAMES[month]}_${year}.png`;
      a.click();
      toast.success("Snapshot downloaded successfully!", { id: "export" });
    } catch (e) {
      toast.error("Failed to export calendar snapshot", { id: "export" });
      console.error(e);
    }
  };

  const formatDate = (d: Date) =>
    `${d.getDate()} ${MONTH_NAMES[d.getMonth()].slice(0, 3)}`;

  const hasRange = range.start !== null;
  const hasCompleteRange = range.start !== null && range.end !== null && !selectingEnd;
  const rangeLabel =
    hasCompleteRange
      ? `${formatDate(range.start!)} — ${formatDate(range.end!)}`
      : "";

  return (
    <div ref={calendarRef} className="w-full max-w-lg mx-auto calendar-shadow rounded-lg transition-colors duration-500 relative group/calendar relative">
      <SpiralBinding />
      
      {/* Export to Image Button */}
      <Button 
        onClick={handleExport}
        variant="secondary" 
        size="icon" 
        className="absolute top-4 right-4 z-50 opacity-0 group-hover/calendar:opacity-100 transition-opacity bg-white/40 dark:bg-black/40 backdrop-blur-md hover:bg-white/60 text-foreground border border-white/20 shadow-md"
        title="Export as PNG"
      >
        <Download className="w-4 h-4" />
      </Button>

      <CalendarHero year={year} month={month} />

      <div className="bg-white/80 dark:bg-black/60 backdrop-blur-3xl rounded-b-lg p-4 md:p-6 border-t border-white/20 transition-colors duration-500">
        {/* Nav controls */}
        <div className="flex items-center justify-between mb-4">
          <Button variant="ghost" size="icon" onClick={goToPrevMonth} aria-label="Previous month" className="text-muted-foreground hover:text-foreground">
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="sm" onClick={goToToday} className="text-xs text-muted-foreground hover:text-foreground">
            <RotateCcw className="w-3 h-3 mr-1" />
            Today
          </Button>
          <Button variant="ghost" size="icon" onClick={goToNextMonth} aria-label="Next month" className="text-muted-foreground hover:text-foreground">
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>

        {/* Range indicator */}
        {hasRange && (
          <div className="flex items-center justify-between mb-3 px-2 py-1.5 rounded-md bg-calendar-range animate-fade-slide-in">
            <span className="text-xs font-medium text-foreground">
              {selectingEnd
                ? `Start: ${formatDate(range.start!)} → Select end date`
                : range.end
                ? `${formatDate(range.start!)} — ${formatDate(range.end)}`
                : `Selected: ${formatDate(range.start!)}`}
            </span>
            <button onClick={clearRange} className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Clear selection">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Notes + Grid layout */}
        <div className="flex flex-col md:flex-row gap-4 md:gap-6">
          <div className="order-2 md:order-1 md:w-[38%] md:border-r md:border-border md:pr-4">
            <CalendarNotes
              year={year}
              month={month}
              value={currentNote}
              onChange={updateNote}
              rangeNotes={visibleRangeNotes}
              hasCompleteRange={hasCompleteRange}
              rangeLabel={rangeLabel}
              onAddRangeNote={addRangeNote}
              onUpdateRangeNote={updateRangeNote}
              onDeleteRangeNote={deleteRangeNote}
            />
          </div>
          <div className="order-1 md:order-2 md:flex-1">
            <CalendarGrid year={year} month={month} range={range} onDayClick={handleDayClick} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default WallCalendar;
