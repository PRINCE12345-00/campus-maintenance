export const statusColors = {
  Submitted: 'bg-slate-200 text-slate-700',
  Assigned: 'bg-blue-100 text-blue-700',
  'In Progress': 'bg-amber-100 text-amber-700',
  Resolved: 'bg-emerald-100 text-emerald-700',
  Closed: 'bg-slate-800 text-white',
  'Under Review': 'bg-amber-100 text-amber-700',
  'Pending Approval': 'bg-blue-100 text-blue-700',
  'Changes Requested': 'bg-amber-100 text-amber-700',
  Approved: 'bg-emerald-100 text-emerald-700',
  Rejected: 'bg-rose-100 text-rose-700',
}

export const categoryOptions = [
  'Electrical',
  'Plumbing',
  'Cleaning',
  'Damaged Furniture',
  'IT/Network',
  'Other',
]

export const campusLocations = [
  'Academic Block A',
  'Academic Block B',
  'Library',
  'Girls Hostel',
  'Boys Hostel',
  'Main Gate',
  'Computer Lab 3',
  'Cafeteria',
  'Sports Complex',
  'Administrative Block',
]

export const formatDate = (value) => {
  if (!value) return '—'
  return new Date(value).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export const normalizeDepartment = (dept) => {
  if (!dept) return ''
  const clean = String(dept).trim().toLowerCase().replace(/\s+/g, ' ')

  // Computer Science & Engineering
  if (/^(cse|cs|comp\s*sci|computer\s*science(\s*(&|and)?\s*engineering)?)$/i.test(clean)) {
    return 'Computer Science & Engineering'
  }

  // Electronics & Communication Engineering
  if (/^(ece|ec|electronics(\s*(&|and)?\s*communication(\s*engineering)?)?)$/i.test(clean)) {
    return 'Electronics & Communication Engineering'
  }

  // Mechanical Engineering
  if (/^(me|mech|mechanical(\s*engineering)?)$/i.test(clean)) {
    return 'Mechanical Engineering'
  }

  // Civil Engineering
  if (/^(ce|civil(\s*engineering)?)$/i.test(clean)) {
    return 'Civil Engineering'
  }

  // Electrical Engineering
  if (/^(ee|electrical(\s*engineering)?)$/i.test(clean)) {
    return 'Electrical Engineering'
  }

  // Biotechnology
  if (/^(bt|biotech|biotechnology)$/i.test(clean)) {
    return 'Biotechnology'
  }

  // Management Studies / MBA / BBA
  if (/^(mba|bba|management(\s*studies)?)$/i.test(clean)) {
    return 'Management Studies'
  }

  // Student Affairs / DSW
  if (/^(student\s*affairs|dsw)$/i.test(clean)) {
    return 'Student Affairs'
  }

  // Administrative Office
  if (/^(admin|administration|administrative(\s*office)?|registrar(\s*office)?)$/i.test(clean)) {
    return 'Administrative Office'
  }

  return dept
}

export const isDepartmentMatch = (userDept, filterDept) => {
  if (!filterDept || filterDept === 'All Departments') return true
  if (!userDept) return false

  const normUser = normalizeDepartment(userDept).toLowerCase()
  const normFilter = normalizeDepartment(filterDept).toLowerCase()

  if (normUser === normFilter) return true
  if (String(userDept).trim().toLowerCase() === String(filterDept).trim().toLowerCase()) return true

  return false
}

export const cn = (...classes) => classes.filter(Boolean).join(' ')
