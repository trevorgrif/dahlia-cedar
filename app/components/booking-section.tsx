import { createStore, useAtomValue } from "jotai";
import { useState } from "react";
import { Calendar, calendar_range_value } from "~/ui/calendar/calendar-base";
import { generateDayView } from "~/ui/calendar/calendar-view-generators";
import { Switch } from "~/ui/switch/switch-base";
import { ViewAvailabilityButton } from "./view-availability-button";

const store = createStore();

export function BookingSection() {
  const [rate, setRates] = useState(false);

  return (
    <div className="page-stack flex flex-col md:grid grid-cols-2 gap-4">
      <div className="w-fit place-self-center border border-neutral-300 rounded-2xl p-4 flex flex-col bg-white/50 shadow-md">
        <div className="flex justify-between">
          <div className="flex flex-col gap-2">
            <div className="text-black text-2xl font-medium">
              Plan your stay
            </div>
            <div className="text-neutral-400 font-medium">
              Choose the days for your stay
            </div>
          </div>
          <div className="flex gap-2 items-center mb-auto">
            <div className="font-medium text-sm text-neutral-500">
              Show Rates
            </div>
            <Switch options={{ checked: rate, onCheckedChange: setRates }}>
              <Switch.Thumb />
            </Switch>
          </div>
        </div>
        <Calendar options={{ store }}>
          <Calendar.Header>
            <Calendar.Header.Arrows />
            <Calendar.Header.Label
              styling={{ container: "left-1/4 font-medium" }}
              options={{
                render: (value) => `${value.format("MMMM YYYY")}`,
              }}
            />
            <Calendar.Header.Label
              styling={{ container: "left-3/4 font-medium" }}
              options={{
                render: (value) =>
                  `${value.add(1, "month").format("MMMM YYYY")}`,
              }}
            />
          </Calendar.Header>
          <div className="grid max-md:grid-rows-2 md:grid-cols-2 gap-8">
            <Calendar.Body>
              <Calendar.Body.WeekTitle />
              <Calendar.Body.Picker>
                {(props) => (
                  <Calendar.Body.RangeCell
                    key={props.value.format("YYYY-MM-DD")}
                    {...props}
                    showOutview={false}
                  >
                    {rate && <div className="text-center text-xs">$40</div>}
                  </Calendar.Body.RangeCell>
                )}
              </Calendar.Body.Picker>
            </Calendar.Body>
            <Calendar.Body>
              <Calendar.Body.WeekTitle />
              <Calendar.Body.Picker
                options={{
                  viewGenerator: (view) =>
                    generateDayView(view.add(1, "month")),
                }}
              >
                {(props) => (
                  <Calendar.Body.RangeCell
                    key={props.value.format("YYYY-MM-DD")}
                    {...props}
                    showOutview={false}
                  >
                    {rate && <div className="text-center text-xs">$40</div>}
                  </Calendar.Body.RangeCell>
                )}
              </Calendar.Body.Picker>
            </Calendar.Body>
          </div>
        </Calendar>
      </div>
      <StayOverview />
    </div>
  );
}

function StayOverview() {
  const value = useAtomValue(calendar_range_value, { store });
  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  });

  const days_between = value.end?.diff(value.start, "days") ?? 0;
  const total = days_between * 40;

  return (
    <div className="text-black w-fit place-self-center p-4 flex flex-col gap-4 items-end border-r border-neutral-400">
      <div className="flex gap-2 items-center text-neutral-400 text-sm">
        <div className="">{days_between} nights</div>
        <div className="">·</div>
        <div className="">{value.start?.format("MMM DD") ?? "not sure"}</div>
        <div className="">|</div>
        <div className="">{value.end?.format("MMM DD") ?? "not sure"}</div>
      </div>
      <div className="flex justify-between items-center gap-8 w-full">
        <div className="text-neutral-400">total</div>
        <div className="text-lg font-bold">{formatter.format(total)}</div>
      </div>
      <ViewAvailabilityButton />
    </div>
  );
}
