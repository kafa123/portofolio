const BLOCKS = [
  {
    number: "01",
    title: "The flow",
    body: "A returnable package moves through seven stages before it comes back: on the sea, port, container yard, external warehouse, internal warehouse, empty package storage, and export. Each stage has a matching record in the system, from tracking goods in transit to goods issue and PEB.",
  },
  {
    number: "02",
    title: "My part",
    body: "I built the backend for three modules: inbound, outbound, and stock monitoring. That covered application logic, database integration, and system testing.",
  },
  {
    number: "03",
    title: "Architecture",
    body: "The system is a monolith on ASP.NET Core, with Entity Framework Core handling data access to SQL Server.",
  },
  {
    number: "04",
    title: "Testing",
    body: "I ran system testing on the modules I built before handover. The ISO/IEC 25010 evaluation of this system came later, as part of my thesis rather than the internship.",
  },
];

export default function CaseStudy() {
  return (
    <section aria-labelledby="case-title" className="border-t border-rule">
      <div data-case-panel className="case-panel relative">
        <div className="mx-auto grid h-full max-w-[1080px] gap-8 px-5 py-8 md:grid-cols-12 md:gap-10 md:px-8 md:py-10">
          <div className="flex flex-col justify-between md:col-span-4">
            <div>
              <p className="font-mono text-meta uppercase tracking-[0.06em] text-ink-2">
                Case study 01
              </p>
              <h2
                id="case-title"
                className="mt-4 text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink"
              >
                Returnable Package Inventory System
              </h2>
              <p className="mt-3 text-body text-ink-2">
                Backend developer, PT Hino Motors Manufacturing Indonesia
              </p>
            </div>

            <div className="mt-8">
              <dl className="grid grid-cols-2 gap-4 border-t border-rule pt-4">
                <div>
                  <dt className="font-mono text-meta uppercase tracking-[0.06em] text-ink-2">
                    Period
                  </dt>
                  <dd className="mt-1 text-body text-ink">
                    Aug 2025 to Feb 2026
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-meta uppercase tracking-[0.06em] text-ink-2">
                    Stack
                  </dt>
                  <dd className="mt-1 text-body text-ink">
                    ASP.NET Core, EF Core, SQL Server
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex items-center gap-3">
                <span className="font-mono text-meta text-ink-2">Scroll</span>
                <span className="relative h-px flex-1 bg-rule">
                  <span
                    data-case-progress
                    className="absolute inset-0 origin-left scale-x-0 bg-accent"
                  />
                </span>
              </div>

              <p className="mt-5 max-w-[38ch] text-meta text-ink-2">
                The source is internal to PT Hino Motors Manufacturing Indonesia,
                so there is no public repository.
              </p>
            </div>
          </div>

          <figure className="flex min-h-0 flex-col md:col-span-8 md:h-full">
            <div className="case-frame relative aspect-[16/9] w-full overflow-hidden border border-rule md:aspect-auto md:min-h-0 md:flex-1">
              <div data-case-image className="case-image h-full w-full">
                <img
                  src="/hino-flow.png"
                  alt="Diagram of the returnable package flow: seven stages from shipment at sea to goods issue and PEB at export, each with the matching action recorded in the system."
                  data-wipe
                  width={2400}
                  height={1350}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
            <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-2 font-mono text-meta text-ink-2">
              <span>
                Returnable package flow, seven stages from shipment to goods
                issue.
              </span>
            </figcaption>
          </figure>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1080px] px-5 pb-10 md:px-8 md:pb-12">
        <div className="grid gap-x-12 md:grid-cols-2">
          {BLOCKS.map((block) => (
            <div
              key={block.number}
              className="grid grid-cols-[2.5rem_1fr] gap-3 border-t border-rule py-6 md:gap-4"
            >
              <span className="font-mono text-meta text-ink-2">
                {block.number}
              </span>
              <div>
                <h3 className="text-body font-medium text-ink">{block.title}</h3>
                <p className="mt-2 text-body text-ink-2">{block.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
