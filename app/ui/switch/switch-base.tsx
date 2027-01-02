import { Switch as BaseSwitch } from "@base-ui/react/switch";
import { cn } from "cn";
import type { PropsWithChildren } from "react";
import { SwitchThumb } from "./switch-thumb";

interface SwitchStyling {
  container?: string;
}

interface SwitchProps extends PropsWithChildren {
  options?: React.ComponentProps<typeof BaseSwitch.Root>;
  styling?: SwitchStyling;
}

export function Switch({ styling, children, ...props }: SwitchProps) {
  const _styling = {
    container: cn(
      "flex h-6 w-11 shrink-0 rounded-full bg-neutral-400 p-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 data-checked:bg-blue-600",
      "hover:cursor-pointer",
      styling?.container,
    ),
  };

  return (
    <BaseSwitch.Root {...props.options} className={_styling.container}>
      {children}
    </BaseSwitch.Root>
  );
}

Switch.Thumb = SwitchThumb;
