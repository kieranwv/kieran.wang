import type { UseItem } from "../../lib/uses";

export function UseList({ items }: { items: UseItem[] }) {
  if (items.length === 0) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {items.map((item) => (
        <div
          className="tonal-card rounded-2xl p-4 space-y-1"
          key={`${item.label}-${item.valueHtml}`}
        >
          {item.label ? (
            <div className="text-[14.5px] font-medium leading-snug">
              {item.label}
            </div>
          ) : null}
          <div
            className="text-[13px] leading-relaxed break-words [overflow-wrap:anywhere]"
            style={{ color: "var(--kw-body)" }}
            dangerouslySetInnerHTML={{ __html: item.valueHtml }}
          />
        </div>
      ))}
    </div>
  );
}
