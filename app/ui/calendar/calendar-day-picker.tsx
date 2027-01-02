import type { Dayjs } from "dayjs";
import { useAtomValue } from "jotai";
import { calendar_view } from "./calendar-base";
import {
  generateDayView,
  type CalendarViewResponse,
} from "./calendar-view-generators";
import { cn } from "cn";

interface CalendarDayPickerStyling {
  container?: string;
  item?: string;
}

interface CalendarDayPickerOptions {
  viewGenerator?: (view: Dayjs) => CalendarViewResponse;
}

type CalendarCellRenderProps = {
  value: Dayjs;
  start: Dayjs;
  end: Dayjs;
};

export function CalendarPicker({
  children,
  options: { viewGenerator = (view: Dayjs) => generateDayView(view) } = {},
  styling: { container, item } = {},
}: {
  children: (day: CalendarCellRenderProps) => React.ReactNode;
  options?: CalendarDayPickerOptions;
  styling?: CalendarDayPickerStyling;
}) {
  const view = useAtomValue(calendar_view);
  const _styling = {
    container: cn("grid grid-cols-7 gap-y-2 min-w-fit", container),
    item: cn("text-center text-xs text-neutral-200", item),
  };

  const { view: _view, start, end } = viewGenerator(view);

  return (
    <div className={_styling.container}>
      {/* Days in the target view */}
      {_view.map((item) => children({ value: item, start, end }))}
    </div>
  );
}
