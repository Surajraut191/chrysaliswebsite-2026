import { useMemo, useState, useEffect } from "react";
import LightRays from "../components/LightRays";
import useInView from "../utils/useInView";

const optimizeCloudinary = (url, w = 900) => {
  if (!url.includes("res.cloudinary.com")) return url;

  // ✅ automatically optimize (format + quality + width)
  if (url.includes("/upload/") && !url.includes("f_auto")) {
    return url.replace("/upload/", `/upload/f_auto,q_auto,w_${w}/`);
  }
  return url;
};

// ✅ ONLY images now
const GALLERY_DATA = {
  2024: [
    "https://res.cloudinary.com/dkkivqj4k/image/upload/v1768475295/chrysalis2024_1_a6qydh.jpg",
    "https://res.cloudinary.com/dkkivqj4k/image/upload/v1768475295/Chrysalis2024_2_ogltg1.jpg",
    "https://res.cloudinary.com/dkkivqj4k/image/upload/v1768475294/chrysalis2024_3_bjiqbi.jpg",
    "https://res.cloudinary.com/dkkivqj4k/image/upload/v1768475294/chrysalis2024_4_zuarry.jpg",
  ],

  2025: [
    "https://res.cloudinary.com/dkkivqj4k/image/upload/v1768475957/chrysalis2025_1_blzalr.jpg",
    "https://res.cloudinary.com/dkkivqj4k/image/upload/v1768475957/chrysalis2025_2_h7tztm.jpg",
    "https://res.cloudinary.com/dkkivqj4k/image/upload/v1768475957/chrysalis2025_3_uhc8gz.jpg",
  ],

  2026: [
    "https://res.cloudinary.com/dkkivqj4k/image/upload/v1768475957/chrysalis2025_1_blzalr.jpg",
    "https://res.cloudinary.com/dkkivqj4k/image/upload/v1768475957/chrysalis2025_2_h7tztm.jpg",
    "https://res.cloudinary.com/dkkivqj4k/image/upload/v1768475957/chrysalis2025_3_uhc8gz.jpg",
    "https://res.cloudinary.com/dkkivqj4k/image/upload/v1768475294/chrysalis2024_4_zuarry.jpg",
  ],
};

const YEARS = [2026, 2025, 2024];

// ✅ Helper: Repeat images until we get exactly 16 (4×4)
const makeGridImages = (list, total = 16) => {
  if (!list?.length) return [];
  const out = [];
  for (let i = 0; i < total; i++) {
    out.push(list[i % list.length]); // repeat
  }
  return out;
};

function ImageCard({ src, className = "" }) {
  const optimized = optimizeCloudinary(src, 900);

  return (
    <div
      className={`group relative overflow-hidden rounded-[26px] border border-white/15 bg-white/5 shadow-[0px_30px_80px_-40px_rgba(0,0,0,0.9)] ${className}`}
    >
      <div className="absolute inset-0">
        <img
          src={optimized}
          alt="Chrysalis"
          loading="lazy"
          decoding="async"
          draggable={false}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/10" />
      </div>

      {/* hover shine */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500">
        <div className="absolute inset-0 bg-white/5" />
      </div>
    </div>
  );
}

export default function Gallery() {
  const [ref, inView] = useInView(0.25);
  const [year, setYear] = useState(2026);

  // ✅ ALWAYS show 16 images (4×4)
  const images = useMemo(() => {
    const list = GALLERY_DATA[year] || [];
    return makeGridImages(list, 16);
  }, [year]);

  // ✅ Disable heavy mouse-follow on mobile
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <section
      ref={ref}
      id="gallery"
      className="scroll-mt-[110px] min-h-screen bg-black text-white flex flex-col items-center relative overflow-hidden pt-[96px] sm:pt-[110px]"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="w-full h-full relative">
          {inView && (
            <LightRays
              raysOrigin="top-center"
              raysColor="#00ffff"
              raysSpeed={0.9}
              lightSpread={0.75}
              rayLength={1.15}
              followMouse={!isMobile}
              mouseInfluence={0.04}
              noiseAmount={0.06}
              distortion={0.03}
              className="opacity-60"
              maxFps={28}
              maxDpr={1.4}
            />
          )}
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/55 to-black/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full">
        {/* Header */}
        <div className="w-full px-4 sm:px-6 pb-10 flex justify-center">
          <div className="max-w-5xl w-full text-center">
            <p className="mt-4 text-white/60 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
              Explore the best moments from every year — Chrysalis memories ✨
            </p>

            <div className="mt-7 flex flex-wrap justify-center gap-3">
              {YEARS.map((y) => (
                <button
                  key={y}
                  onClick={() => setYear(y)}
                  className={`px-4 sm:px-5 py-2 rounded-full border transition text-xs sm:text-sm font-semibold
                    ${
                      year === y
                        ? "bg-white text-black border-white"
                        : "bg-white/5 text-white border-white/15 hover:bg-white/10"
                    }`}
                >
                  Chrysalis {y}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ✅ 4×4 GRID */}
        <div className="w-full px-4 sm:px-6 pb-16 flex justify-center">
          <div className="w-full max-w-6xl">
            <div
              className="
                grid gap-5
                grid-cols-2
                sm:grid-cols-3
                lg:grid-cols-4
              "
            >
              {images.map((src, idx) => (
                <div
                  key={`${year}-${idx}`}
                  className="h-[170px] sm:h-[200px] md:h-[220px] lg:h-[230px]"
                >
                  <ImageCard src={src} className="h-full" />
                </div>
              ))}
            </div>

            <p className="mt-10 text-center text-white/35 text-xs">
              Showing {images.length} photos • Chrysalis {year}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
