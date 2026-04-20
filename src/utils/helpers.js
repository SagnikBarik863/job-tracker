export const statusOptions = ['Applied', 'Interviewing', 'Offer', 'Rejected']

export const platformOptions = [
  'LinkedIn',
  'Company Site',
  'Referral',
  'AngelList',
  'Indeed',
  'Other',
]

export const locationTypeOptions = ['Remote', 'Hybrid', 'Onsite']

export const getStatusTone = (status) => {
  const map = {
    Applied: { bg: '#e0e7ff', color: '#1d4ed8' },
    Interviewing: { bg: '#dcfce7', color: '#15803d' },
    'Interview Scheduled': { bg: '#dcfce7', color: '#15803d' },
    Offer: { bg: '#fff7ed', color: '#c2410c' },
    Rejected: { bg: '#fee2e2', color: '#b91c1c' },
  }
  return map[status] || { bg: '#e5e7eb', color: '#374151' }
}

export const sortApplications = (list, sortBy) => {
  const sorted = [...list]
  switch (sortBy) {
    case 'salary':
      sorted.sort((a, b) => (b.salary || 0) - (a.salary || 0))
      break
    case 'company':
      sorted.sort((a, b) => a.company.localeCompare(b.company))
      break
    default:
      sorted.sort(
        (a, b) => new Date(b.appliedDate || 0) - new Date(a.appliedDate || 0),
      )
  }
  return sorted
}

export const safeDomainFromCompany = (company = '', fallback = 'example.com') => {
  if (company.includes('.')) return company.toLowerCase()
  return `${company.toLowerCase().replace(/\\s+/g, '') || 'brand'}.com` || fallback
}

export const formatCurrency = (amount = 0) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount)
