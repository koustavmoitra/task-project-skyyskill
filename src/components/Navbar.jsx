function Navbar() {
  return (
    <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-6 shrink-0">
      {/* Left: Logo Text */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1">
          <div className="w-6 h-6 bg-teal-500 rounded flex items-center justify-center">
            <span className="text-white text-xs font-bold">P</span>
          </div>
          <span className="text-sm font-semibold text-gray-700 tracking-wide">PULIVARTHI</span>
        </div>
      </div>

      {/* Right: User Info */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-teal-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
          J
        </div>
        <span className="text-sm text-gray-600">josephine.m@pulivarthigroup.com</span>
        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </header>
  )
}

export default Navbar
