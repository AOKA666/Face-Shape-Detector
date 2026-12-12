export default function Loading() {
  return (
    <div className="min-h-screen bg-studio-paper flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-4 border-studio-link border-t-transparent rounded-full animate-spin"></div>
        <p className="text-studio-ink text-lg">Loading dashboard...</p>
      </div>
    </div>
  )
}
