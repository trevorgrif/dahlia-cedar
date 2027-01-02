import type { Dayjs } from "dayjs";
import dayjs from "dayjs";
import isBetween from "dayjs/plugin/isBetween";
import { useAtom } from "jotai";
import { calendar_range_value } from "./calendar-base";
import { cn } from "cn";
import type { PropsWithChildren } from "react";
dayjs.extend(isBetween);

export type CalendarDayRangeProps = {
  value: Dayjs;
  onSelect?: (start: Dayjs | null, end: Dayjs | null) => void;
  start: Dayjs;
  end: Dayjs;
  format?: string;
  showOutview?: boolean;
};

export function CalendarRangeCell({
  format = "D",
  value,
  onSelect = () => null,
  start,
  end,
  children,
  showOutview = true,
}: PropsWithChildren<CalendarDayRangeProps>) {
  const [current, setCalendarValue] = useAtom(calendar_range_value);

  const _styling = {
    cell: cn(
      "min-w-fit hover:cursor-pointer",
      "hover:bg-neutral-200 hover:rounded-md hover:cursor-pointer",
      {
        "bg-neutral-100 rounded-l-md": value.isSame(current.start, "day"),
      },
      {
        "bg-neutral-100": value.isBetween(current.start, current.end),
      },
      {
        "bg-neutral-100 rounded-r-md": value.isSame(current.end, "day"),
      },
    ),
    inview_value: cn(
      "flex flex-col justify-center text-neutral-800 text-center font-medium py-2 px-4",
      {
        "bg-neutral-800 text-white rounded-md":
          value.isSame(current.start, "day") ||
          value.isSame(current.end, "day"),
      },
    ),
    outview_value: cn(
      "flex flex-col justify-center text-center text-neutral-400 font-medium py-2 px-4",
      {
        hidden: !showOutview,
      },
    ),
  };

  const setValue = (next: Dayjs) => {
    setCalendarValue((curr) => {
      return deriveNextState(next, curr.start, curr.end);
    });
  };

  return (
    <div
      className={
        value.isBetween(start, end, "day", "[]")
          ? _styling.cell
          : showOutview
            ? _styling.cell
            : ""
      }
      onClick={() => {
        if (!value.isBetween(start, end, "day", "[]") && !showOutview) return;

        setValue(value);
        const { start: _start, end: _end } = deriveNextState(
          value,
          current.start,
          current.end,
        );
        onSelect(_start, _end);
      }}
    >
      <div
        className={
          value.isBetween(start, end, "day", "[]")
            ? _styling.inview_value
            : _styling.outview_value
        }
      >
        {value.format(format)}
        {children}
      </div>
    </div>
  );
}

function deriveNextState(value: Dayjs, start: Dayjs | null, end: Dayjs | null) {
  const _first = start ?? null;
  const _end = end ?? null;

  if (_first === null) {
    return {
      start: value,
      end: null,
    };
  }

  if (_end === null) {
    if (_first.isBefore(value)) return { start: _first, end: value };

    return { start: value, end: _first };
  }

  return { start: value, end: null };
}
