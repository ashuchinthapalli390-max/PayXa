"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/fx/Reveal";
import { faqs } from "@/lib/faqs";

export { faqs } from "@/lib/faqs";

export default function FAQ({ index = "13", limit }: { index?: string; limit?: number }) {
  const [open, setOpen] = useState<number | null>(0);
  const list = limit ? faqs.slice(0, limit) : faqs;
  return (
    <section className="section-y relative">
      <div className="container-px grid grid-cols-1 [&>*]:min-w-0 gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeader index={index} eyebrow="FAQ" title={"Questions,\nanswered."} accentWords={["answered."]} />
        </div>
        <div className="border-t border-white/[0.08]">
          {list.map(([q, a], i) => (
            <Reveal key={q} delay={Math.min(i, 4) * 0.04}>
              <div className="border-b border-white/[0.08]">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  aria-expanded={open === i}
                  className="group flex w-full items-center gap-6 py-6 text-left"
                >
                  <span className="font-mono text-[11px] text-dim">{String(i + 1).padStart(2, "0")}</span>
                  <span className={`flex-1 text-[16px] font-medium transition-colors sm:text-[18px] ${open === i ? "text-paper" : "text-paper/80 group-hover:text-paper"}`}>
                    {q}
                  </span>
                  <span
                    className={`grid size-9 shrink-0 place-items-center rounded-full border transition-all duration-500 ${
                      open === i ? "rotate-45 border-crimson bg-crimson text-white" : "border-white/15 text-muted"
                    }`}
                  >
                    <Plus size={16} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-7 pl-[calc(11px*2+24px)] text-[15px] leading-relaxed text-muted">{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
