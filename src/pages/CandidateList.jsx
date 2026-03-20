import { useState } from 'react'
import FilterPanel from '../components/FilterPanel'

function CandidateList() {
  const [activeTab, setActiveTab] = useState('all')
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  const tabs = [
    { id: 'all', label: 'All candidates' },
    { id: 'no-activity', label: 'No activity' },
    { id: 'automated', label: 'Automated follow-ups' },
    { id: 'manual', label: 'Manual follow-ups' },
  ]

  return (
    <div>
      {/* Page Title Bar */}
      {/* <div className="bg-teal-700 text-white px-4 py-2 rounded-t-lg flex items-center gap-2 mb-0">
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zM6 20V4h7v5h5v11H6z" />
        </svg>
        <span className="text-sm font-medium">Candidate List</span>
        <button className="ml-2 text-white/70 hover:text-white">
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div> */}

      {/* Add Filter Button */}
      <div className="bg-gradient-to-r from-[#2a3f54] to-[#3a5068] px-4 py-3">
        <button
          onClick={() => setIsFilterOpen(true)}
          className="flex items-center gap-1.5 text-white/80 hover:text-white bg-white/10 px-3 py-1.5 rounded text-sm transition-colors"
        >
          <span>+</span>
          <span>Add Filter</span>
        </button>
      </div>


      {/* Tabs */}
      <div className="bg-white border-b border-gray-200 px-4">
        <div className="flex gap-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === tab.id
                ? 'border-teal-500 text-teal-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Empty State */}
      <div className="bg-white flex-1 flex flex-col items-center justify-center py-20">
        <div className="text-center">
          {/* Search Icon */}
          <div className="mx-auto mb-6 w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center">
            <svg className="w-10 h-10 text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">No Candidates Found</h2>
          <p className="text-gray-500 mb-1">No candidates have been added yet.</p>
          <p className="text-gray-400 text-sm">Add candidates to see them here.</p>
        </div>
      </div>

      {/* Filter Panel */}
      <FilterPanel isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)} />
    </div>
  )
}

export default CandidateList
