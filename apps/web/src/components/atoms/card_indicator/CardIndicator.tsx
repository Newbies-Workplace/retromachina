import type React from "react";
import { pluralText } from "@/lib/pluralText";

interface PropsCardCount {
  count: number;
  isWriting?: boolean;
}

const MAX_STACK = 5;

/**
 * Team cards hidden during reflection: a small face-down stack plus the
 * count, and "ktoś pisze…" while a teammate types in this column.
 */
export const CardCount: React.FC<PropsCardCount> = ({ count, isWriting }) => {
  const stack = Math.min(count, MAX_STACK);

  return (
    <div className={"flex min-h-10 items-center gap-3 py-2 text-sm"}>
      <div aria-hidden className={"relative h-8 w-10 shrink-0"}>
        {stack === 0 && (
          <span
            className={
              "absolute inset-0 rounded-md border-2 border-dashed border-border"
            }
          />
        )}
        {Array.from({ length: stack }, (_, i) => (
          <span
            // biome-ignore lint/suspicious/noArrayIndexKey: purely decorative stack
            key={i}
            className={
              "absolute h-7 w-9 rounded-md border border-walnut-deep/40 bg-[repeating-linear-gradient(45deg,var(--walnut)_0_3px,var(--walnut-deep)_3px_6px)] shadow-sm"
            }
            style={{ left: i * 2, top: -i * 2 + 6 }}
          />
        ))}
      </div>

      <span>
        {count}{" "}
        {pluralText(count, { one: "kartka", few: "kartki", other: "kartek" })}{" "}
        zespołu
      </span>

      {isWriting && (
        <span
          className={
            "ml-auto animate-pulse font-mono text-xs text-muted-foreground"
          }
        >
          ktoś pisze…
        </span>
      )}
    </div>
  );
};
