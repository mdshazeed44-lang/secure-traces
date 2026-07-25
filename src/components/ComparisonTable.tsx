import { Reveal } from "./Reveal";
import type { ComparisonTable as CT } from "@/data/faqs";

export function ComparisonTable({ table }: { table: CT }) {
  return (
    <section className="border-t border-hairline bg-surface py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <Reveal>
          <p className="section-marker">At a glance</p>
          <h2
            className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-foreground lg:text-3xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {table.caption}
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-hairline bg-background">
            <table className="w-full min-w-[640px] border-collapse text-left text-base">
              <caption className="sr-only">{table.caption}</caption>
              <thead>
                <tr className="border-b border-hairline bg-surface/60">
                  {table.columns.map((c) => (
                    <th
                      key={c}
                      scope="col"
                      className="px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row, ri) => (
                  <tr
                    key={ri}
                    className="border-b border-hairline last:border-b-0 align-top"
                  >
                    {row.map((cell, ci) => (
                      <td
                        key={ci}
                        className={
                          ci === 0
                            ? "px-5 py-4 font-medium text-foreground"
                            : "px-5 py-4 text-muted-foreground"
                        }
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}