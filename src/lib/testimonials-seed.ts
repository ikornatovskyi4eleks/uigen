import { FileNode } from "@/lib/file-system";

const testimonialsComponent = `export default function Testimonials() {
  const testimonials = [
    {
      quote:
        "Switching over took an afternoon and paid for itself in the first week. We didn't just adopt a new tool — we changed how the whole team ships.",
      name: "Sarah Chen",
      role: "Product Manager, Acme Inc.",
      initials: "SC",
    },
    {
      quote:
        "Support actually responds like they mean it. No ticket queue, no runaround.",
      name: "James Patel",
      role: "CTO, Northwind",
      initials: "JP",
    },
    {
      quote:
        "We measured a 40% drop in time-to-ship after adopting this into our workflow.",
      name: "Maria Gomez",
      role: "Operations Lead, Globex",
      initials: "MG",
    },
  ];

  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center gap-2 text-[#0078d4]">
          <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 1a7 7 0 100 14A7 7 0 008 1zm.75 10.5h-1.5v-1.5h1.5v1.5zm0-3h-1.5V4.5h1.5V8.5z" />
          </svg>
          <span className="text-sm font-semibold uppercase tracking-wide">
            Customer stories
          </span>
        </div>

        <h2 className="mt-3 text-[28px] font-semibold text-[#242424]">
          Trusted by teams building on Azure
        </h2>
        <p className="mt-1 text-[15px] text-[#616161]">
          See what customers say after moving their workflow over.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="flex flex-col justify-between rounded-md border border-t-[3px] border-[#e1dfdd] border-t-[#0078d4] bg-white p-6 shadow-[0_1.6px_3.6px_rgba(0,0,0,0.13)] transition-shadow duration-150 hover:shadow-[0_3.2px_7.2px_rgba(0,0,0,0.13)]"
            >
              <p className="text-sm leading-relaxed text-[#242424]">
                {t.quote}
              </p>

              <div className="mt-6 flex items-center gap-3 border-t border-[#edebe9] pt-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0078d4] text-xs font-semibold text-white">
                  {t.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#242424]">
                    {t.name}
                  </p>
                  <p className="text-xs text-[#616161]">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
`;

const appComponent = `import Testimonials from '@/components/Testimonials';

export default function App() {
  return <Testimonials />;
}
`;

export const testimonialsSeedFiles: Record<string, FileNode> = {
  "/App.jsx": {
    type: "file",
    name: "App.jsx",
    path: "/App.jsx",
    content: appComponent,
  },
  "/components/Testimonials.jsx": {
    type: "file",
    name: "Testimonials.jsx",
    path: "/components/Testimonials.jsx",
    content: testimonialsComponent,
  },
};
