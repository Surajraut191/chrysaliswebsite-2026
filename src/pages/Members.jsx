import { useMemo, useState } from "react";
import ChromaGrid from "../components/ChromaGrid";
import useInView from "../utils/useInView";

/* ------------------------------------------------------------
✅ MEMBERS DATA (same as your code)
------------------------------------------------------------ */
const MEMBERS = {
  leads: {
    president: {
      image: "/members/president.jpg",
      title: "President Name",
      subtitle: "President",
      url: "https://instagram.com/",
    },
    vicePresident: {
      image: "/members/vp1.jpg",
      title: "Vice President Name",
      subtitle: "Vice President",
      url: "https://instagram.com/",
    },
  },

  cdpc: [
    ...Array.from({ length: 6 }).map((_, i) => ({
      image: `/members/cdpc/ii/${i + 1}.jpg`,
      title: `CDPC II Year ${i + 1}`,
      subtitle: "CDPC (II Year)",
      url: "https://instagram.com/",
    })),
    ...Array.from({ length: 6 }).map((_, i) => ({
      image: `/members/cdpc/i/${i + 1}.jpg`,
      title: `CDPC I Year ${i + 1}`,
      subtitle: "CDPC (I Year)",
      url: "https://instagram.com/",
    })),
    {
      image: "/members/cdpc/bca-ii.jpg",
      title: "CDPC BCA II",
      subtitle: "CDPC (BCA II)",
      url: "https://instagram.com/",
    },
    {
      image: "/members/cdpc/bca-i.jpg",
      title: "CDPC BCA I",
      subtitle: "CDPC (BCA I)",
      url: "https://instagram.com/",
    },
  ],

  technical: {
    head: {
      image: "/members/heads/technical.jpg",
      title: "Technical Head",
      subtitle: "Technical Head",
      url: "https://instagram.com/",
    },
    members: Array.from({ length: 6 }).map((_, i) => ({
      image: `/members/technical/${i + 1}.jpg`,
      title: `Technical Member ${i + 1}`,
      subtitle: "Technical Team",
      url: "https://instagram.com/",
    })),
  },

  discipline: {
    head: {
      image: "/members/heads/discipline.jpg",
      title: "Discipline Head",
      subtitle: "Discipline Head",
      url: "https://instagram.com/",
    },
    members: Array.from({ length: 6 }).map((_, i) => ({
      image: `/members/discipline/${i + 1}.jpg`,
      title: `Discipline Member ${i + 1}`,
      subtitle: "Discipline Team",
      url: "https://instagram.com/",
    })),
  },

  backdrop: {
    head: {
      image: "/members/heads/backdrop.jpg",
      title: "Backdrop Head",
      subtitle: "Backdrop Head",
      url: "https://instagram.com/",
    },
    members: Array.from({ length: 6 }).map((_, i) => ({
      image: `/members/backdrop/${i + 1}.jpg`,
      title: `Backdrop Member ${i + 1}`,
      subtitle: "Backdrop Team",
      url: "https://instagram.com/",
    })),
  },

  inaugural: {
    head: {
      image: "/members/heads/inaugural.jpg",
      title: "Inaugural Head",
      subtitle: "Inaugural Head",
      url: "https://instagram.com/",
    },
    members: Array.from({ length: 6 }).map((_, i) => ({
      image: `/members/inaugural/${i + 1}.jpg`,
      title: `Inaugural Member ${i + 1}`,
      subtitle: "Inaugural Team",
      url: "https://instagram.com/",
    })),
  },

  cultural: {
    head: {
      image: "/members/heads/cultural.jpg",
      title: "Cultural Head",
      subtitle: "Cultural Head",
      url: "https://instagram.com/",
    },
    members: Array.from({ length: 6 }).map((_, i) => ({
      image: `/members/cultural/${i + 1}.jpg`,
      title: `Cultural Member ${i + 1}`,
      subtitle: "Cultural Team",
      url: "https://instagram.com/",
    })),
  },

  crlr: [
    ...Array.from({ length: 3 }).map((_, i) => ({
      image: `/members/crlr/ii/cr/${i + 1}.jpg`,
      title: `CR II Year ${i + 1}`,
      subtitle: "CR (II Year)",
      url: "https://instagram.com/",
    })),
    ...Array.from({ length: 3 }).map((_, i) => ({
      image: `/members/crlr/ii/lr/${i + 1}.jpg`,
      title: `LR II Year ${i + 1}`,
      subtitle: "LR (II Year)",
      url: "https://instagram.com/",
    })),
    ...Array.from({ length: 3 }).map((_, i) => ({
      image: `/members/crlr/i/cr/${i + 1}.jpg`,
      title: `CR I Year ${i + 1}`,
      subtitle: "CR (I Year)",
      url: "https://instagram.com/",
    })),
    ...Array.from({ length: 3 }).map((_, i) => ({
      image: `/members/crlr/i/lr/${i + 1}.jpg`,
      title: `LR I Year ${i + 1}`,
      subtitle: "LR (I Year)",
      url: "https://instagram.com/",
    })),
    ...Array.from({ length: 2 }).map((_, i) => ({
      image: `/members/crlr/bca/cr/${i + 1}.jpg`,
      title: `CR BCA ${i + 1}`,
      subtitle: "CR (BCA)",
      url: "https://instagram.com/",
    })),
    ...Array.from({ length: 2 }).map((_, i) => ({
      image: `/members/crlr/bca/lr/${i + 1}.jpg`,
      title: `LR BCA ${i + 1}`,
      subtitle: "LR (BCA)",
      url: "https://instagram.com/",
    })),
  ],

  others: [
    {
      image: "/members/others/iqac.jpg",
      title: "IQAC",
      subtitle: "IQAC",
      url: "https://instagram.com/",
    },
    {
      image: "/members/others/refreshment.jpg",
      title: "Refreshment Head",
      subtitle: "Refreshment",
      url: "https://instagram.com/",
    },
    {
      image: "/members/others/sports-head1.jpg",
      title: "Sports Head 1",
      subtitle: "Sports",
      url: "https://instagram.com/",
    },
    {
      image: "/members/others/sports-head2.jpg",
      title: "Sports Head 2",
      subtitle: "Sports",
      url: "https://instagram.com/",
    },
    {
      image: "/members/others/sports-coordinator.jpg",
      title: "Sports Coordinator",
      subtitle: "Sports",
      url: "https://instagram.com/",
    },
    {
      image: "/members/others/treasurer.jpg",
      title: "Treasurer",
      subtitle: "Finance",
      url: "https://instagram.com/",
    },
    {
      image: "/members/others/co-treasurer.jpg",
      title: "Co-Treasurer",
      subtitle: "Finance",
      url: "https://instagram.com/",
    },
    {
      image: "/members/others/secretary.jpg",
      title: "Secretary",
      subtitle: "Office",
      url: "https://instagram.com/",
    },
    {
      image: "/members/others/joint-secretary.jpg",
      title: "Joint Secretary",
      subtitle: "Office",
      url: "https://instagram.com/",
    },
    {
      image: "/members/others/executive.jpg",
      title: "Executive",
      subtitle: "Core Team",
      url: "https://instagram.com/",
    },
    {
      image: "/members/others/co-executive1.jpg",
      title: "Co-Executive 1",
      subtitle: "Core Team",
      url: "https://instagram.com/",
    },
    {
      image: "/members/others/co-executive2.jpg",
      title: "Co-Executive 2",
      subtitle: "Core Team",
      url: "https://instagram.com/",
    },
  ],
};

const MENU = [
  { id: "leads", label: "leads" },
  { id: "cdpc", label: "cdpc" },
  { id: "technical", label: "technical" },
  { id: "discipline", label: "discipline" },
  { id: "backdrop", label: "backdrop" },
  { id: "inaugural", label: "inaugural" },
  { id: "cultural", label: "cultural" },
  { id: "crlr", label: "cr / lr" },
  { id: "others", label: "others" },
];

const wrapChroma = (m) => ({
  image: m.image,
  title: m.title,
  subtitle: m.subtitle,
  url: m.url,
  borderColor: "#ffffff22",
  gradient: "linear-gradient(145deg,#111,#000)",
});

/* ------------------------------------------------------------
✅ NEW: Card UI (Head + Members Layout like your photo)
------------------------------------------------------------ */
function MemberBlock({ item, className = "" }) {
  return (
    <a
      href={item.url || "#"}
      target="_blank"
      rel="noreferrer"
      className={`
        group block overflow-hidden
        rounded-2xl border border-white/15 bg-white/5 backdrop-blur-md
        hover:border-white/25 hover:bg-white/10 transition
        ${className}
      `}
    >
      <div className="aspect-square w-full overflow-hidden bg-black/50">
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="w-full h-full object-cover group-hover:scale-[1.05] transition duration-500"
        />
      </div>

      <div className="px-4 py-3 border-t border-white/10">
        <p className="text-white font-semibold text-sm line-clamp-1">
          {item.title}
        </p>
        <p className="text-white/60 text-xs mt-0.5 line-clamp-1">
          {item.subtitle}
        </p>
      </div>
    </a>
  );
}

function TeamLayout({ head, members }) {
  return (
    <div className="w-full">
      {/* ✅ Head on top center */}
      <div className="flex justify-center mb-10">
        <div className="w-full max-w-[240px] sm:max-w-[260px]">
          <MemberBlock item={head} />
        </div>
      </div>

      {/* ✅ Members grid (like photo) */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {members.map((m, idx) => (
          <MemberBlock key={idx} item={m} />
        ))}
      </div>
    </div>
  );
}

export default function Members() {
  const [ref, inView] = useInView(0.2);
  const [active, setActive] = useState("leads");

  const totalCount = useMemo(() => {
    const leads = 2;
    const cdpc = MEMBERS.cdpc.length;
    const teams =
      (MEMBERS.technical.members.length + 1) +
      (MEMBERS.discipline.members.length + 1) +
      (MEMBERS.backdrop.members.length + 1) +
      (MEMBERS.inaugural.members.length + 1) +
      (MEMBERS.cultural.members.length + 1);

    const crlr = MEMBERS.crlr.length;
    const others = MEMBERS.others.length;

    return leads + cdpc + teams + crlr + others;
  }, []);

  const teamTabs = ["technical", "discipline", "backdrop", "inaugural", "cultural"];

  // ✅ ChromaGrid items only when needed
  const chromaItems = useMemo(() => {
    if (active === "leads") {
      return [MEMBERS.leads.president, MEMBERS.leads.vicePresident].map(wrapChroma);
    }
    if (active === "cdpc") return MEMBERS.cdpc.map(wrapChroma);
    if (active === "crlr") return MEMBERS.crlr.map(wrapChroma);
    if (active === "others") return MEMBERS.others.map(wrapChroma);
    return [];
  }, [active]);

  return (
    <section
      ref={ref}
      id="members"
      className="
        scroll-mt-[110px]
        min-h-screen bg-black text-white flex justify-center relative overflow-hidden
        pt-[96px] sm:pt-[110px]
        pb-16
      "
    >
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/60 to-black/90" />
      </div>

      <div className="relative z-10 w-full max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-12 gap-6 sm:gap-8">
          {/* Sidebar */}
          <aside className="col-span-12 md:col-span-3">
            <div className="md:sticky md:top-[120px]">
              <div className="rounded-2xl border border-white/15 bg-white/5 backdrop-blur-md p-5 sm:p-6 shadow-[0_0_40px_rgba(255,255,255,0.03)]">
                <div className="flex justify-center mb-5">
                  <div className="px-6 py-2 rounded-xl border border-white/15 bg-black/40 text-white font-semibold capitalize">
                    {active}
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 md:grid-cols-1 gap-3">
                  {MENU.map((m) => {
                    const isActive = m.id === active;
                    return (
                      <button
                        key={m.id}
                        onClick={() => setActive(m.id)}
                        className={`
                          w-full text-left px-4 py-2.5 rounded-xl transition font-medium capitalize
                          border border-transparent text-sm sm:text-base
                          ${
                            isActive
                              ? "bg-white text-black border-white"
                              : "text-white/75 hover:bg-white/10 hover:border-white/10"
                          }
                        `}
                      >
                        {m.label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6 text-center text-white/40 text-sm">
                  Total Members:{" "}
                  <span className="text-white/70 font-semibold">{totalCount}</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Main content */}
          <main className="col-span-12 md:col-span-9">
            {/* ✅ Lag free: render only in view */}
            {!inView ? (
              <div className="w-full min-h-[560px] rounded-3xl border border-white/10 bg-white/5" />
            ) : teamTabs.includes(active) ? (
              <TeamLayout head={MEMBERS[active].head} members={MEMBERS[active].members} />
            ) : (
              <div className="w-full min-h-[560px]">
                <ChromaGrid items={chromaItems} className="h-full" />
              </div>
            )}
          </main>
        </div>
      </div>
    </section>
  );
}
