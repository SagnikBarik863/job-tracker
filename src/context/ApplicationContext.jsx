import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { fetchDummyJobs } from '../services/api'
import useLocalStorage from '../hooks/useLocalStorage'

const ApplicationContext = createContext()

const seedApplications = [
  {
    id: 'seed-1',
    company: 'OpenAI',
    role: 'Front-End Engineer',
    location: 'Remote - USA',
    locationType: 'Remote',
    salary: 145000,
    platform: 'LinkedIn',
    status: 'Interviewing',
    appliedDate: '2026-02-10',
    interviewDate: '2026-03-28',
    notes: 'Take-home completed, onsite scheduled.',
    bookmarked: true,
    website: 'openai.com',
  },
  {
    id: 'seed-2',
    company: 'Stripe',
    role: 'Full Stack Developer',
    location: 'Seattle, WA',
    locationType: 'Hybrid',
    salary: 175000,
    platform: 'Referral',
    status: 'Applied',
    appliedDate: '2026-03-05',
    interviewDate: '',
    notes: 'Referred by Sara; follow up after 2 weeks.',
    bookmarked: false,
    website: 'stripe.com',
  },
  {
    id: 'seed-3',
    company: 'Figma',
    role: 'Product Engineer',
    location: 'New York, NY',
    locationType: 'Hybrid',
    salary: 162000,
    platform: 'Company Site',
    status: 'Offer',
    appliedDate: '2026-01-20',
    interviewDate: '2026-02-02',
    notes: 'Offer received — comparing benefits.',
    bookmarked: true,
    website: 'figma.com',
  },
  {
    id: 'seed-4',
    company: 'Shopify',
    role: 'Solutions Engineer',
    location: 'Remote - Canada/USA',
    locationType: 'Remote',
    salary: 135000,
    platform: 'AngelList',
    status: 'Rejected',
    appliedDate: '2025-12-18',
    interviewDate: '',
    notes: 'Rejected after screening; request feedback.',
    bookmarked: false,
    website: 'shopify.com',
  },
]

export const ApplicationProvider = ({ children }) => {
  const [applications, setApplications] = useLocalStorage(
    'jt-applications',
    seedApplications,
  )
  const [marketJobs, setMarketJobs] = useState([])
  const [marketLoading, setMarketLoading] = useState(false)
  const [marketError, setMarketError] = useState('')

  const addApplication = (payload) => {
    const withDefaults = {
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
      bookmarked: false,
      ...payload,
      salary: Number(payload.salary || 0),
    }
    setApplications((prev) => [withDefaults, ...prev])
  }

  const updateApplication = (id, updates) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, ...updates } : app)),
    )
  }

  const deleteApplication = (id) => {
    setApplications((prev) => prev.filter((app) => app.id !== id))
  }

  const toggleBookmark = (id) => {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === id ? { ...app, bookmarked: !app.bookmarked } : app,
      ),
    )
  }

  const refreshMarketJobs = async () => {
    try {
      setMarketLoading(true)
      setMarketError('')
      const jobs = await fetchDummyJobs()
      setMarketJobs(jobs)
    } catch (err) {
      setMarketError('Could not load sample jobs right now.')
    } finally {
      setMarketLoading(false)
    }
  }

  useEffect(() => {
    refreshMarketJobs()
  }, [])

  const stats = useMemo(() => {
    const total = applications.length
    const interviewing = applications.filter((a) =>
      ['Interviewing', 'Interview Scheduled'].includes(a.status),
    ).length
    const offers = applications.filter((a) => a.status === 'Offer').length
    const rejections = applications.filter((a) => a.status === 'Rejected').length
    return { total, interviewing, offers, rejections }
  }, [applications])

  const stageCounts = useMemo(() => {
    return applications.reduce(
      (acc, app) => {
        const key =
          app.status === 'Interview Scheduled' ? 'Interviewing' : app.status
        acc[key] = (acc[key] || 0) + 1
        return acc
      },
      { Applied: 0, Interviewing: 0, Offer: 0, Rejected: 0 },
    )
  }, [applications])

  const monthlyData = useMemo(() => {
    const counts = {}
    applications.forEach((app) => {
      const date = new Date(app.appliedDate)
      if (Number.isNaN(date)) return
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
      counts[key] = (counts[key] || 0) + 1
    })
    return Object.entries(counts)
      .sort(([a], [b]) => (a > b ? 1 : -1))
      .map(([key, value]) => {
        const [year, month] = key.split('-')
        return { label: `${month}/${year}`, total: value }
      })
  }, [applications])

  const value = {
    applications,
    addApplication,
    updateApplication,
    deleteApplication,
    toggleBookmark,
    stats,
    stageCounts,
    monthlyData,
    marketJobs,
    marketLoading,
    marketError,
    refreshMarketJobs,
  }

  return (
    <ApplicationContext.Provider value={value}>
      {children}
    </ApplicationContext.Provider>
  )
}

export const useApplicationContext = () => {
  const ctx = useContext(ApplicationContext)
  if (!ctx) {
    throw new Error(
      'useApplicationContext must be used within an ApplicationProvider',
    )
  }
  return ctx
}

export default ApplicationContext
