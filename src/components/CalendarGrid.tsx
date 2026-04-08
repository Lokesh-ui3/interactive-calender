import { useMemo } from "react";
import { getCalendarDays, DAY_NAMES, isSameDay, isInRange, type CalendarDay } from "@/lib/calendar-utils";
import type { DateRange } from "@/hooks/useCalendar";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

interface CalendarGridProps {
  year: number;
  month: number;
  range: DateRange;
  onDayClick: (date: Date) => void;
}

const CalendarGrid = ({ year, month, range, onDayClick }: CalendarGridProps) => {
  const days = useMemo(() => getCalendarDays(year, month), [year, month]);

  return (
    <div className="animate-fade-slide-in">
      {/* Day headers */}
      <div className="grid grid-cols-7 mb-1">
        {DAY_NAMES.map((d, i) => (
          <div
            key={d}
            className={cn(
              "text-center text-xs font-bold py-2 tracking-wider",
              i >= 5 ? "text-calendar-weekend" : "text-foreground"
            )}
          >
            {d}
          </div>
        ))}
      </div>

      {/* Date cells */}
      <div className="grid grid-cols-7">
        {days.map((day, idx) => (
          <DayCell key={idx} day={day} range={range} onClick={onDayClick} />
        ))}
      </div>
    </div>
  );
};

interface DayCellProps {
  day: CalendarDay;
  range: DateRange;
  onClick: (date: Date) => void;
}

const DayCell = ({ day, range, onClick }: DayCellProps) => {
  const isStart = range.start ? isSameDay(day.date, range.start) : false;
  const isEnd = range.end ? isSameDay(day.date, range.end) : false;
  const inRange = isInRange(day.date, range.start, range.end);

  const cell = (
    <button
      onClick={() => onClick(day.date)}
      className={cn(
        "relative flex items-center justify-center py-2.5 text-sm font-medium transition-all duration-150",
        "hover:scale-110 hover:z-10 cursor-pointer",
        !day.isCurrentMonth && "text-calendar-outside",
        day.isCurrentMonth && !day.isWeekend && "text-foreground",
        day.isCurrentMonth && day.isWeekend && "text-calendar-weekend font-bold",
        day.isToday && "ring-2 ring-calendar-today ring-inset rounded-md",
        inRange && "bg-calendar-range",
        (isStart || isEnd) &&
          "bg-primary text-primary-foreground rounded-md font-bold shadow-md",
        isStart && range.end && "rounded-r-none",
        isEnd && range.start && "rounded-l-none",
        inRange && !isStart && !isEnd && "rounded-none"
      )}
    >
      {day.day}
      {day.holiday && (
        <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-destructive" />
      )}
    </button>
  );

  if (day.holiday) {
    return (
      <Tooltip>
        <TooltipTrigger asChild>{cell}</TooltipTrigger>
        <TooltipContent side="top" className="text-xs">
          {day.holiday}
        </TooltipContent>
      </Tooltip>
    );
  }

  return cell;
};

export default CalendarGrid;
