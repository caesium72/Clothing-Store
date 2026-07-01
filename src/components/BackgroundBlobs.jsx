export default function BackgroundBlobs() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="absolute inset-0 transition-colors duration-500"
        style={{
          background:
            "linear-gradient(to bottom right, var(--page-1), var(--page-2), var(--page-3))",
        }}
      />
      <div
        className="animate-blob absolute -left-32 -top-32 h-[28rem] w-[28rem] rounded-full opacity-40 blur-3xl transition-colors duration-500"
        style={{ background: "var(--blob-1)" }}
      />
      <div
        className="animate-blob-slow absolute top-1/3 -right-40 h-[32rem] w-[32rem] rounded-full opacity-35 blur-3xl transition-colors duration-500"
        style={{ background: "var(--blob-2)" }}
      />
      <div
        className="animate-blob-slower absolute bottom-0 left-1/4 h-[26rem] w-[26rem] rounded-full opacity-25 blur-3xl transition-colors duration-500"
        style={{ background: "var(--blob-3)" }}
      />
      <div
        className="animate-blob absolute bottom-10 right-1/4 h-[20rem] w-[20rem] rounded-full opacity-30 blur-3xl transition-colors duration-500"
        style={{ background: "var(--blob-4)" }}
      />
    </div>
  );
}
