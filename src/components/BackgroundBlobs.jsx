export default function BackgroundBlobs() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#f7f1ee] via-[#f4ecf6] to-[#f9eef0]" />
      <div className="animate-blob absolute -left-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-[#e8a7c3] opacity-40 blur-3xl" />
      <div className="animate-blob-slow absolute top-1/3 -right-40 h-[32rem] w-[32rem] rounded-full bg-[#b9a3e0] opacity-35 blur-3xl" />
      <div className="animate-blob-slower absolute bottom-0 left-1/4 h-[26rem] w-[26rem] rounded-full bg-[#f4d9a3] opacity-25 blur-3xl" />
      <div className="animate-blob absolute bottom-10 right-1/4 h-[20rem] w-[20rem] rounded-full bg-[#c9a7d8] opacity-30 blur-3xl" />
    </div>
  );
}
