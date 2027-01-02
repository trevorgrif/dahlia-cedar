import type { Dayjs } from "dayjs";
import { useAtom } from "jotai";
import { calendar_value } from "./calendar-base";
import isBetween from "dayjs/plugin/isBetween";
import dayjs from "dayjs";
import { cn } from "cn";
dayjs.extend(isBetween);

export type CalendarDayProps = {
  value: Dayjs;
  onSelect?: (value: Dayjs) => void;
  start: Dayjs;
  end: Dayjs;
  format?: string;
};

export function CalendarSingleCell({
  value,
  format = "D",
  onSelect = () => null,
  start,
  end,
}: CalendarDayProps) {
  const [current, setCalendarValue] = useAtom(calendar_value);

  const _styling = {
    inview_cell: cn(
      "text-center hover:bg-muted p-1 rounded-sm hover:cursor-pointer min-w-fit",
      { "bg-red-400 text-destructive": value.isSame(current, "day") },
    ),
    outview_cell: cn(
      "text-center text-muted-foreground hover:text-foreground hover:bg-muted p-1 rounded-sm hover:cursor-pointer min-w-fit",
      {
        "text-destructive hover:text-destructive": value.isSame(current, "day"),
      },
    ),
  };

  const setValue = (next: Dayjs) => {
    setCalendarValue(next);
  };

  return (
    <div
      className={
        value.isBetween(start, end, "day", "[]")
          ? _styling.inview_cell
          : _styling.outview_cell
      }
      onClick={() => {
        setValue(value);
        onSelect(value);
      }}
    >
      {value.format(format)}
    </div>
  );
}
