import januaryImg from "@/assets/calendar-january.jpg";
import aprilImg from "@/assets/calendar-april.jpg";
import julyImg from "@/assets/calendar-july.jpg";
import octoberImg from "@/assets/calendar-october.jpg";

export const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export const DAY_NAMES = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

export const MONTH_IMAGES: Record<number, string> = {
  0: januaryImg,
  1: januaryImg,
  2: aprilImg,
  3: aprilImg,
  4: aprilImg,
  5: julyImg,
  6: julyImg,
  7: julyImg,
  8: octoberImg,
  9: octoberImg,
  10: octoberImg,
  11: januaryImg,
};

// US holidays (month is 0-indexed)
export const HOLIDAYS: Record<string, string> = {
  "0-1": "New Year's Day",
  "0-20": "MLK Day",
  "1-14": "Valentine's Day",
  "2-17": "St. Patrick's Day",
  "6-4": "Independence Day",
  "9-31": "Halloween",
  "10-11": "Veterans Day",
  "10-28": "Thanksgiving",
  "11-25": "Christmas",
  "11-31": "New Year's Eve",
};

export interface CalendarDay {
  date: Date;
  day: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  isWeekend: boolean;
  holiday?: string;
}

export function getCalendarDays(year: number, month: number): CalendarDay[] {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const today = new Date();

  // Monday = 0, Sunday = 6
  let startDow = firstDay.getDay() - 1;
  if (startDow < 0) startDow = 6;

  const days: CalendarDay[] = [];

  // Previous month days
  for (let i = startDow - 1; i >= 0; i--) {
    const date = new Date(year, month, -i);
    const dow = date.getDay();
    days.push({
      date,
      day: date.getDate(),
      isCurrentMonth: false,
      isToday: false,
      isWeekend: dow === 0 || dow === 6,
    });
  }

  // Current month days
  for (let d = 1; d <= lastDay.getDate(); d++) {
    const date = new Date(year, month, d);
    const dow = date.getDay();
    const key = `${month}-${d}`;
    days.push({
      date,
      day: d,
      isCurrentMonth: true,
      isToday:
        date.getDate() === today.getDate() &&
        date.getMonth() === today.getMonth() &&
        date.getFullYear() === today.getFullYear(),
      isWeekend: dow === 0 || dow === 6,
      holiday: HOLIDAYS[key],
    });
  }

  // Next month days to fill grid (6 rows)
  const remaining = 42 - days.length;
  for (let i = 1; i <= remaining; i++) {
    const date = new Date(year, month + 1, i);
    const dow = date.getDay();
    days.push({
      date,
      day: i,
      isCurrentMonth: false,
      isToday: false,
      isWeekend: dow === 0 || dow === 6,
    });
  }

  return days;
}

export function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getDate() === b.getDate() &&
    a.getMonth() === b.getMonth() &&
    a.getFullYear() === b.getFullYear()
  );
}

export function isInRange(date: Date, start: Date | null, end: Date | null): boolean {
  if (!start || !end) return false;
  const t = date.getTime();
  const s = Math.min(start.getTime(), end.getTime());
  const e = Math.max(start.getTime(), end.getTime());
  return t > s && t < e;
}
