import { useId, type ComponentProps } from "react";
import { cn } from "@/lib/cn";

/** Figma: Input (4:559) — State: Default | Focus (focus is CSS). */
export type InputProps = ComponentProps<"input"> & {
  label: string;
  error?: string;
  hint?: string;
};

export function Input({ label, error, hint, id, className, ...props }: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const describedBy = error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={inputId} className="text-label-s text-ink-300">
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          "h-14 w-full rounded-md border border-ink-700 bg-ink-900 px-4 text-body-m text-paper-50 placeholder:text-ink-400",
          "transition-[border-color,box-shadow] duration-200 outline-none",
          "focus:border-indigo-500 focus:shadow-[0_0_0_4px_rgb(91_75_255/0.35)]",
          error && "border-coral-500",
        )}
        {...props}
      />
      {error ? (
        <p id={`${inputId}-error`} className="text-label-s text-coral-500">
          {error}
        </p>
      ) : hint ? (
        <p id={`${inputId}-hint`} className="text-label-s text-ink-400">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
