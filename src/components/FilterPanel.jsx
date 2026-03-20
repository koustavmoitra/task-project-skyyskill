import { useState } from 'react'

// Accordion section component
function FilterSection({ title, count, children, defaultOpen = false }) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  return (
    <div className="border-b border-gray-200">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-3 px-4 hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-2">
          <svg
            className={`w-3 h-3 text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-90' : ''}`}
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z" />
          </svg>
          <span className="text-sm font-semibold text-gray-700 uppercase tracking-wide">{title}</span>
        </div>
        <span className="text-xs bg-teal-100 text-teal-700 px-2 py-0.5 rounded-full font-medium">
          ({count})
        </span>
      </button>
      {isOpen && (
        <div className="px-4 pb-4 pt-1">
          {children}
        </div>
      )}
    </div>
  )
}

// Text input filter field
function FilterField({ label, placeholder, type = "TEXT" }) {
  return (
    <div className="mb-3">
      <div className="flex items-center justify-between mb-1">
        <label className="text-xs font-medium text-gray-600">{label}</label>
        <span className="text-[10px] bg-teal-500 text-white px-1.5 py-0.5 rounded font-medium uppercase">
          {type}
        </span>
      </div>
      <input
        type={type === "DATE" ? "date" : "text"}
        placeholder={placeholder}
        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent"
      />
    </div>
  )
}

function FilterPanel({ isOpen, onClose }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/20" onClick={onClose} />

      {/* Filter Panel */}
      <div className="relative w-full max-w-lg bg-white shadow-xl border-l border-gray-200 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800">Filters</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Filter Sections */}
        <div className="flex-1 overflow-y-auto">


          {/* Identifiers & Names */}
          <FilterSection title="Identifiers & Names" count={3}>
            <div className="grid grid-cols-2 gap-3">
              <FilterField label="Candidate Id" placeholder="Enter candidate id..." />
              <FilterField label="Candidate Name" placeholder="Enter candidate name..." />
            </div>
            <FilterField label="Current Job Title" placeholder="Enter current job title..." />
          </FilterSection>


          {/* Contact Details */}
          <FilterSection title="Contact Details" count={3}>
            <div className="grid grid-cols-2 gap-3">
              <FilterField label="Email" placeholder="Enter email..." />
              <FilterField label="Phone" placeholder="Enter phone..." />
            </div>
            <FilterField label="Recruiter Email" placeholder="Enter recruiter email..." />
          </FilterSection>



          {/* Dates */}
          <FilterSection title="Dates" count={1}>
            <FilterField label="Date Added" placeholder="Select date range" type="DATE" />
          </FilterSection>



          {/* Skills & Qualifications */}
          <FilterSection title="Skills & Qualifications" count={1}>
            <FilterField label="Skills" placeholder="Enter skills..." />
          </FilterSection>
        </div>



        {/* Footer Buttons */}
        <div className="flex items-center justify-end gap-3 px-5 py-4 border-t border-gray-200">
          <button className="px-6 py-2 bg-teal-600 text-white text-sm font-medium rounded-md hover:bg-teal-700 transition-colors">
            Done
          </button>
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-200 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-300 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

export default FilterPanel
