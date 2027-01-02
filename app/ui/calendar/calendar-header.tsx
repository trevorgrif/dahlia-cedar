import { useAtomValue, useSetAtom } from "jotai";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { PropsWithChildren, ReactNode } from "react";
import { calendar_view } from "./calendar-base";
import type { Dayjs, ManipulateType } from "dayjs";
import { cn } from "cn";

export function CalendarHeader({ children }: PropsWithChildren) {
  return <div className="relative h-12 w-full">{children}</div>;
}

CalendarHeader.Arrows = CalendarPageArrows;
CalendarHeader.Label = CalendarLabel;

interface CalendarLabelOptions {
  render?: (value: Dayjs) => ReactNode;
}

interface CalendarLabelStyling {
  container?: string;
}

interface CalendarLabelProps {
  options?: CalendarLabelOptions;
  styling?: CalendarLabelStyling;
}

export function CalendarLabel({
  options: { render } = {},
  styling,
}: CalendarLabelProps) {
  const view = useAtomValue(calendar_view);

  const _render = !render ? (view: Dayjs) => view.format("MMMM YYYY") : render;

  const _styling = {
    container: cn(
      "text-black absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-nowrap",
      styling?.container,
    ),
  };

  return <div className={_styling.container}>{_render(view)}</div>;
}

export function CalendarPageArrows({
  options: { increment = "month", amount = 1 } = {},
}: {
  options?: { increment?: ManipulateType; amount?: number };
}) {
  const setView = useSetAtom(calendar_view);

  const incrementMonth = (i: number) => {
    setView((view) => view.add(i, increment));
  };

  return (
    <>
      <ChevronLeft
        className="text-black absolute top-1/2 left-0 size-8 p-1 -translate-y-1/2 rounded-full hover:cursor-pointer hover:bg-neutral-200"
        onClick={() => incrementMonth(-amount)}
      />
      <ChevronRight
        className="text-black absolute top-1/2 right-0 size-8 p-1 -translate-y-1/2 rounded-full hover:cursor-pointer hover:bg-neutral-200"
        onClick={() => incrementMonth(amount)}
      />
    </>
  );
}
