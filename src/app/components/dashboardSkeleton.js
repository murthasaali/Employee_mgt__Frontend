export default function DashboardSkeleton() {
  return (
    <div className="min-h-screen p-6 animate-pulse">
      <div className="bg-gray-800/60 rounded-xl p-6 mb-6 border border-gray-700">
        <div className="flex justify-between items-center">
          <div>
            <div className="h-7 w-64 bg-gray-700 rounded mb-2"></div>
            <div className="h-4 w-80 bg-gray-700 rounded"></div>
          </div>
          <div className="h-10 w-40 bg-gray-700 rounded-lg"></div>
        </div>
      </div>

      <div className="flex justify-between items-center mb-4 gap-4">
        <div className="h-20 w-48 bg-gray-800 rounded-lg border border-gray-700"></div>
        <div className="flex gap-3">
          <div className="h-10 w-56 bg-gray-800 rounded-lg border border-gray-700"></div>
          <div className="h-10 w-40 bg-gray-800 rounded-lg border border-gray-700"></div>
        </div>
      </div>

      <div className="bg-gray-800/60 rounded-xl border border-gray-700 p-6 space-y-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="flex justify-between items-center border-b border-gray-700 pb-4"
          >
            <div className="h-4 w-48 bg-gray-700 rounded"></div>
            <div className="h-4 w-32 bg-gray-700 rounded"></div>
            <div className="h-4 w-20 bg-gray-700 rounded"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
