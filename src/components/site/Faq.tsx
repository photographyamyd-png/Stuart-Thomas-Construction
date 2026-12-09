import { Plus } from "lucide-react";

export function Faq({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <div className="sx-faq">
      {items.map((f) => (
        <details key={f.q}>
          <summary>
            {f.q}
            <span className="sx-faq__icon" aria-hidden>
              <Plus size={18} />
            </span>
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
