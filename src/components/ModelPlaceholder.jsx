function hashSeed(seed) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return h;
}

export default function ModelPlaceholder({ palette = ["#e8a7c3", "#b9a3e0"], seed = "0", className = "" }) {
  const h = hashSeed(String(seed));
  const rot = (h % 40) - 20;
  const cx = 30 + (h % 40);
  const cy = 20 + ((h >> 3) % 30);

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        background: `linear-gradient(150deg, ${palette[0]} 0%, ${palette[1]} 55%, ${palette[0]} 100%)`,
      }}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 opacity-70 mix-blend-overlay"
        style={{
          background:
            "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.9), transparent 45%), radial-gradient(circle at 80% 80%, rgba(255,255,255,0.5), transparent 50%)",
        }}
      />
      <svg
        viewBox="0 0 100 130"
        className="absolute inset-0 h-full w-full opacity-90"
        style={{ transform: `rotate(${rot * 0.15}deg) scale(1.08)` }}
        preserveAspectRatio="xMidYMid slice"
      >
        <ellipse cx={cx} cy={cy + 10} rx="12" ry="14" fill="rgba(255,255,255,0.55)" />
        <path
          d={`M${cx - 16} ${cy + 20} C ${cx - 20} ${cy + 55}, ${cx - 12} ${cy + 90}, ${cx - 6} ${cy + 118}
              L ${cx + 6} ${cy + 118} C ${cx + 10} ${cy + 85}, ${cx + 22} ${cy + 55}, ${cx + 16} ${cy + 20}
              C ${cx + 8} ${cy + 12}, ${cx - 8} ${cy + 12}, ${cx - 16} ${cy + 20} Z`}
          fill="rgba(255,255,255,0.4)"
        />
      </svg>
      <div className="absolute inset-0 backdrop-blur-[1px]" />
      <div className="pointer-events-none absolute -inset-1 bg-gradient-to-t from-black/10 via-transparent to-white/20" />
    </div>
  );
}
