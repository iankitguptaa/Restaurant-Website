const Skeleton = () => {
  return (
    <div className="bg-white border border-[#E6DFD3] rounded-2xl overflow-hidden animate-pulse">
      <div className="h-40 bg-[#F5EFE6] relative overflow-hidden">
        <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/50 to-transparent" />
      </div>
      <div className="p-3.5 space-y-2.5">
        <div className="h-4 bg-[#F5EFE6] rounded-full w-3/4" />
        <div className="h-3 bg-[#F5EFE6] rounded-full w-1/2" />
        <div className="h-3 bg-[#F5EFE6] rounded-full w-1/3" />
        <div className="flex items-center justify-between pt-2">
          <div className="h-4 bg-[#F5EFE6] rounded-full w-12" />
          <div className="w-16 h-7 bg-[#F5EFE6] rounded-lg" />
        </div>
      </div>
    </div>
  );
};

export default Skeleton;
