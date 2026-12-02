import { useId, useState } from "react";

export interface AccordionItem {
  q: string;
  a: string;
}

interface AccordionProps {
  items: readonly AccordionItem[];
}

export function Accordion({ items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  return (
    <div className="border-t border-dash-dark">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const triggerId = `${baseId}-trigger-${idx}`;
        const panelId = `${baseId}-panel-${idx}`;

        return (
          <div key={item.q} className="border-b border-dash-dark">
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
              >
                <span className="font-sans text-[15px] font-medium text-[#E8EEFF] group-hover:text-white transition-colors">
                  {item.q}
                </span>
                <span
                  aria-hidden="true"
                  className={`font-mono text-lg text-[#8DB8FF] transition-transform duration-300 shrink-0 inline-block ${
                    isOpen ? "rotate-45 text-white" : ""
                  }`}
                >
                  +
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              data-open={isOpen ? "true" : "false"}
              className="accordion-panel"
            >
              <div>
                <p className="pb-5 pr-8 font-sans text-sm leading-relaxed text-[#9AA8D6]">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
