import type { PropsWithChildren } from "react";
import { CalendarPicker } from "./calendar-day-picker";
import { CalendarRangeCell } from "./calendar-range-cell";
import { CalendarSingleCell } from "./calendar-single-cell";
import { CalendareQuarterLabel, CalendareWeekTitle } from "./calendar-labels";
import { cn } from "cn";

interface CalendarBodyStyling {
  container?: string;
}

interface CalendarBodyOptions {}

interface CalendarBodyProps {
  options?: CalendarBodyOptions;
  styling?: CalendarBodyStyling;
}

export function CalendarBody({
  children,
  styling: { container } = {},
}: PropsWithChildren<CalendarBodyProps>) {
  const _styling = {
    container: cn("flex min-w-fit flex-col gap-2", container),
  };

  return <div className={_styling.container}>{children}</div>;
}

CalendarBody.WeekTitle = CalendareWeekTitle;
CalendarBody.QuarterLabel = CalendareQuarterLabel;
CalendarBody.Picker = CalendarPicker;
CalendarBody.SingleCell = CalendarSingleCell;
CalendarBody.RangeCell = CalendarRangeCell;
