import { MONTH_NAMES, MONTH_IMAGES } from "@/lib/calendar-utils";

interface CalendarHeroProps {
  year: number;
  month: number;
}

const CalendarHero = ({ year, month }: CalendarHeroProps) => {
  const imageSrc = MONTH_IMAGES[month];

  return (
    <div className="relative w-full overflow-hidden rounded-t-lg" style={{ aspectRatio: "3/2" }}>
      <img
        src={imageSrc}
        alt={`${MONTH_NAMES[month]} ${year}`}
        className="w-full h-full object-cover"
      />
      {/* Clean, continuous, fluid wave overlay */}
      <div className="absolute inset-x-0 bottom-0 pointer-events-none h-[50%] md:h-[45%]">
        <svg viewBox="0 0 1000 200" preserveAspectRatio="none" className="w-full h-full">
          {/* Blue wave with perfectly smooth curves */}
          <path
            d="M 0,100 Q 400,240 1000,30 L 1000,200 L 0,200 Z"
            className="fill-primary"
          />
          {/* Card background layer (White in light mode) */}
          <path
            d="M 0,140 Q 400,280 1000,100 L 1000,200 L 0,200 Z"
            className="fill-card"
          />
        </svg>
      </div>

      {/* Date text appropriately balanced on the right, perfectly aligned */}
      <div className="absolute right-[10%] md:right-[12%] bottom-[16%] md:bottom-[20%] flex flex-col items-end pointer-events-none z-10">
        <span className="text-primary-foreground/95 text-lg md:text-2xl font-normal tracking-wide mb-1 drop-shadow-sm">
          {year}
        </span>
        <span className="text-primary-foreground text-4xl md:text-5xl font-semibold uppercase tracking-wide drop-shadow-md">
          {MONTH_NAMES[month]}
        </span>
      </div>
    </div>
  );
};

export default CalendarHero;
