import { useEffect, useMemo, useRef, useState } from "react";

const useMedia = (queries, values, defaultValue) => {
  const get = () =>
    values[queries.findIndex((q) => matchMedia(q).matches)] ?? defaultValue;
  const [value, setValue] = useState(get);

  useEffect(() => {
    const handler = () => setValue(get());
    queries.forEach((q) => matchMedia(q).addEventListener("change", handler));
    return () =>
      queries.forEach((q) => matchMedia(q).removeEventListener("change", handler));
  }, [queries]);

  return value;
};

const useMeasure = () => {
  const ref = useRef(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ width, height });
    });
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);

  return [ref, size];
};

const Lightbox = ({ open, item, onClose }) => {
  if (!open || !item) return null;

  return (
    <div className="fixed inset-0 z-[999]">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={onClose} />
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="relative w-full max-w-5xl rounded-3xl border border-white/15 bg-black/60 shadow-2xl overflow-hidden">
          <button
            onClick={onClose}
            className="absolute top-3 right-3 z-10 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white hover:bg-white/15 transition"
          >
            ✕ Close
          </button>

          <div className="w-full max-h-[85vh] flex items-center justify-center bg-black">
            {item.type === "video" ? (
              <video src={item.src} controls autoPlay className="w-full h-full max-h-[85vh] object-contain" />
            ) : (
              <img src={item.src} alt={item.title || "Gallery item"} className="w-full h-full max-h-[85vh] object-contain" />
            )}
          </div>

          {(item.title || item.year) && (
            <div className="p-4 border-t border-white/10">
              <p className="text-white font-semibold">{item.title || "Chrysalis Memories"}</p>
              <p className="text-white/60 text-sm mt-1">{item.year ? `Chrysalis ${item.year}` : ""}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default function Masonry({ items }) {
  const columns = useMedia(
    ["(min-width:1500px)", "(min-width:1000px)", "(min-width:600px)", "(min-width:400px)"],
    [5, 4, 3, 2],
    1
  );

  const [containerRef, { width }] = useMeasure();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);

  const grid = useMemo(() => {
    if (!width) return [];
    const colHeights = new Array(columns).fill(0);
    const gap = 16;
    const totalGaps = (columns - 1) * gap;
    const columnWidth = (width - totalGaps) / columns;

    return items.map((child) => {
      const col = colHeights.indexOf(Math.min(...colHeights));
      const x = col * (columnWidth + gap);
      const height = child.height / 2;
      const y = colHeights[col];
      colHeights[col] += height + gap;

      return { ...child, x, y, w: columnWidth, h: height };
    });
  }, [columns, items, width]);

  const totalHeight = useMemo(() => {
    if (!grid.length) return 0;
    return Math.max(...grid.map((i) => i.y + i.h)) + 10;
  }, [grid]);

  return (
    <>
      <div ref={containerRef} className="relative w-full" style={{ height: totalHeight }}>
        {grid.map((item) => (
          <div
            key={item.id}
            className="absolute cursor-pointer"
            style={{
              left: item.x,
              top: item.y,
              width: item.w,
              height: item.h,
              animation: "fadeUp 0.6s ease both",
            }}
            onClick={() => {
              setActive(item);
              setOpen(true);
            }}
          >
            <div className="relative w-full h-full rounded-2xl overflow-hidden border border-white/10 shadow-[0px_10px_50px_-10px_rgba(0,0,0,0.6)]">
              {item.type === "video" ? (
                <div className="relative w-full h-full bg-black">
                  <video src={item.src} muted playsInline preload="metadata" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/10" />
                  <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-black/50 text-white border border-white/10">
                    ▶ Video
                  </div>
                </div>
              ) : (
                <div className="relative w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${item.src})` }} />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0" />
              <div className="absolute bottom-3 left-3">
                <p className="text-white text-sm font-semibold truncate">
                  {item.title || `Chrysalis ${item.year}`}
                </p>
                <p className="text-white/70 text-xs mt-0.5">{item.year ? `Year: ${item.year}` : ""}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>
        {`
          @keyframes fadeUp {
            from { opacity: 0; transform: translateY(40px); }
            to { opacity: 1; transform: translateY(0px); }
          }
        `}
      </style>

      <Lightbox open={open} item={active} onClose={() => setOpen(false)} />
    </>
  );
}
