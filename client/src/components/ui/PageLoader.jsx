const PageLoader = () => (
  <div className="min-h-screen bg-[#FAF7F2] flex items-center justify-center">
    <div className="flex flex-col items-center gap-4">
      <div className="w-10 h-10 border-2 border-[#E8DDD0] border-t-[#C9A96E] rounded-full animate-spin" />
      <p className="font-serif text-[#8A8078] text-sm italic">Loading...</p>
    </div>
  </div>
);

export default PageLoader;
