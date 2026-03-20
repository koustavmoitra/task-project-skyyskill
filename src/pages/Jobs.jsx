import { useState } from 'react'

function Jobs() {
  const [activeTab, setActiveTab] = useState('active')

  const jobs = [
    { id: 1, title: 'Senior Frontend Developer', department: 'Engineering', location: 'Remote', type: 'Full-time', applicants: 45, posted: 'Mar 10, 2026', status: 'active' },
    { id: 2, title: 'UX/UI Designer', department: 'Design', location: 'New York, NY', type: 'Full-time', applicants: 32, posted: 'Mar 12, 2026', status: 'active' },
    { id: 3, title: 'Backend Engineer', department: 'Engineering', location: 'San Francisco, CA', type: 'Full-time', applicants: 28, posted: 'Mar 14, 2026', status: 'active' },
    { id: 4, title: 'Data Analyst', department: 'Analytics', location: 'Remote', type: 'Contract', applicants: 19, posted: 'Mar 15, 2026', status: 'active' },
    { id: 5, title: 'Product Manager', department: 'Product', location: 'Austin, TX', type: 'Full-time', applicants: 52, posted: 'Feb 28, 2026', status: 'closed' },
    { id: 6, title: 'DevOps Engineer', department: 'Engineering', location: 'Remote', type: 'Full-time', applicants: 15, posted: 'Feb 20, 2026', status: 'closed' },
  ]

  const filteredJobs = jobs.filter((job) =>
    activeTab === 'all' ? true : job.status === activeTab
  )

  const tabs = [
    { id: 'all', label: 'All Jobs' },
    { id: 'active', label: 'Active' },
    { id: 'closed', label: 'Closed' },
  ]

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Jobs</h1>
        <button className="px-4 py-2 bg-teal-600 text-white text-sm font-medium rounded-lg hover:bg-teal-700 transition-colors flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Post New Job
        </button>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-t-xl border border-gray-100 px-4">
        <div className="flex gap-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-teal-500 text-teal-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Job Cards */}
      <div className="bg-white rounded-b-xl border border-t-0 border-gray-100 shadow-sm">
        {filteredJobs.map((job) => (
          <div key={job.id} className="flex items-center justify-between px-6 py-4 border-b border-gray-50 last:border-b-0 hover:bg-gray-50 transition-colors">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <h3 className="text-sm font-semibold text-gray-800">{job.title}</h3>
                <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                  job.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                }`}>
                  {job.status === 'active' ? 'Active' : 'Closed'}
                </span>
              </div>
              <div className="flex items-center gap-4 text-xs text-gray-500">
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5" />
                  </svg>
                  {job.department}
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {job.location}
                </span>
                <span>{job.type}</span>
                <span>Posted {job.posted}</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-lg font-bold text-gray-800">{job.applicants}</p>
                <p className="text-xs text-gray-400">Applicants</p>
              </div>
              <button className="px-3 py-1.5 border border-gray-200 text-sm text-gray-600 rounded-md hover:bg-gray-100 transition-colors">
                View
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Jobs
