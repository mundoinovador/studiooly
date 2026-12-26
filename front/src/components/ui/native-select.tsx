import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "cn";

type NativeSelectProps = Omit<React.ComponentProps<"select">, "size"> & {
  size?: "sm" | "default";
};

function NativeSelect({
  className,
  size = "default",
  children,
  ...props
}: NativeSelectProps) {
  return (
    <div
      className={cn(
        "relative w-full [color-scheme:dark] px-0!",
        size === "sm" ? "h-8 sm:h-9" : "h-10",
        className,
      )}
      data-slot="native-select-wrapper"
      data-size={size}
    >
      <select
        data-slot="native-select"
        style={{ colorScheme: "dark" }}
        className={cn(
          "h-full w-full appearance-none rounded-md border border-input bg-[#111] bg-[var(--background-dark)] text-white [color-scheme:dark] outline-none transition-colors cursor-pointer",
          "hover:border-[var(--bg-button-dark)] focus:border-white/40 disabled:cursor-not-allowed disabled:opacity-50",
          size === "sm"
            ? "pl-2.5 pr-8 text-xs sm:pl-3 sm:pr-9 sm:text-sm"
            : "pl-3.5 pr-11 text-sm",
        )}
        {...props}
      >
        {children}
      </select>

      <ChevronDown
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute top-1/2 -translate-y-1/2 text-white/70",
          size === "sm" ? "right-2.5 h-3.5 w-3.5" : "right-3.5 h-4 w-4",
        )}
      />
    </div>
  );
}

function NativeSelectOption({
  className,
  ...props
}: React.ComponentProps<"option">) {
  return (
    <option
      data-slot="native-select-option"
      style={{
        backgroundColor: "var(--background-dark, #111)",
        color: "#ffffff",
        colorScheme: "dark",
      }}
      className={cn(
        "bg-[#111] bg-[var(--background-dark)] text-white py-2",
        className,
      )}
      {...props}
    />
  );
}

function NativeSelectOptGroup({
  className,
  ...props
}: React.ComponentProps<"optgroup">) {
  return (
    <optgroup
      data-slot="native-select-optgroup"
      style={{
        backgroundColor: "var(--background-dark, #111)",
        color: "#ffffff",
        colorScheme: "dark",
      }}
      className={cn(
        "bg-[#111] bg-[var(--background-dark)] text-white",
        className,
      )}
      {...props}
    />
  );
}

export { NativeSelect, NativeSelectOptGroup, NativeSelectOption };
