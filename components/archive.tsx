import SectionLabel from "./section-label";

const ARCHIVE = [
  {
    year: "2025",
    title: "Anomali Hitam",
    role: "Game developer",
    stack: "Unreal Engine 5, Blueprint",
  },
  {
    year: "2024",
    title: "Finion",
    role: "Game developer",
    stack: "Unity 2D, C#",
  },
  {
    year: "2023",
    title: "Movie Ticket Booking App",
    role: "Android developer",
    stack: "Kotlin, Firebase, Room",
  },
  {
    year: "2023",
    title: "ASSETS Website",
    role: "Frontend developer",
    stack: "Laravel",
  },
];

const HEAD =
  "py-3 text-left font-mono text-meta font-normal uppercase tracking-[0.06em] text-ink-2";

export default function Archive() {
  return (
    <section id="archive" aria-labelledby="archive-title" className="border-t border-rule">
      <div className="mx-auto w-full max-w-[1080px] px-5 py-10 md:px-8 md:py-12">
        <SectionLabel id="archive-title" number="03">
          Archive
        </SectionLabel>

        <div className="mt-6 hidden md:block">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">
              Earlier projects outside the selected work
            </caption>
            <thead>
              <tr className="border-b border-rule">
                <th scope="col" className={`${HEAD} w-20`}>
                  Year
                </th>
                <th scope="col" className={HEAD}>
                  Project
                </th>
                <th scope="col" className={HEAD}>
                  Role
                </th>
                <th scope="col" className={HEAD}>
                  Stack
                </th>
              </tr>
            </thead>
            <tbody>
              {ARCHIVE.map((item) => (
                <tr key={item.title} className="border-b border-rule align-baseline">
                  <td className="py-4 font-mono text-meta text-ink-2">
                    {item.year}
                  </td>
                  <td className="py-4 pr-6 text-body font-medium text-ink">
                    {item.title}
                  </td>
                  <td className="py-4 pr-6 text-body text-ink-2">{item.role}</td>
                  <td className="py-4 text-body text-ink-2">{item.stack}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <ul className="mt-4 md:hidden">
          {ARCHIVE.map((item) => (
            <li key={item.title} className="border-b border-rule py-5">
              <div className="flex items-baseline justify-between gap-4">
                <p className="text-body font-medium text-ink">{item.title}</p>
                <span className="font-mono text-meta text-ink-2">
                  {item.year}
                </span>
              </div>
              <p className="mt-1 text-body text-ink-2">{item.role}</p>
              <p className="mt-1 text-meta text-ink-2">{item.stack}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
