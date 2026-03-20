function Dashboard() {
  const stats = [
    { label: 'Total Candidates', value: '1,234', icon: '👥', color: 'bg-blue-50 text-blue-600' },
    { label: 'Active Jobs', value: '23', icon: '💼', color: 'bg-green-50 text-green-600' },
    { label: 'Pending Reviews', value: '56', icon: '📋', color: 'bg-yellow-50 text-yellow-600' },
    { label: 'Interviews Today', value: '8', icon: '📅', color: 'bg-purple-50 text-purple-600' },
  ]

  const recentCandidates = [
    { name: 'koustav', role: 'Frontend Developer', status: 'Interview Scheduled', date: 'Mar 18, 2026' },
    { name: 'koustav', role: 'Backend Engineer', status: 'Under Review', date: 'Mar 17, 2026' },
    { name: 'koustav', role: 'UX Designer', status: 'Shortlisted', date: 'Mar 17, 2026' },
    { name: 'koustav', role: 'DevOps Engineer', status: 'New Application', date: 'Mar 16, 2026' },
    { name: 'koustav', role: 'Data Analyst', status: 'Interview Scheduled', date: 'Mar 16, 2026' },
  ]

  const statusColors = {
    'Interview Scheduled': 'bg-blue-100 text-blue-700',
    'Under Review': 'bg-yellow-100 text-yellow-700',
    'Shortlisted': 'bg-green-100 text-green-700',
    'New Application': 'bg-gray-100 text-gray-700',
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h1>


      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
              </div>
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-xl ${stat.color}`}>
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>


      {/* Recent Candidates Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800">Recent Candidates</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left py-3 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
                <th className="text-left py-3 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">Role</th>
                <th className="text-left py-3 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="text-left py-3 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
              </tr>
            </thead>
            <tbody>
              {recentCandidates.map((candidate, index) => (
                <tr key={index} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="py-3 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-teal-100 text-teal-700 rounded-full flex items-center justify-center text-sm font-semibold">
                        {candidate.name.charAt(0)}
                      </div>
                      <span className="text-sm font-medium text-gray-800">{candidate.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-6 text-sm text-gray-600">{candidate.role}</td>
                  <td className="py-3 px-6">
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusColors[candidate.status]}`}>
                      {candidate.status}
                    </span>
                  </td>
                  <td className="py-3 px-6 text-sm text-gray-500">{candidate.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
