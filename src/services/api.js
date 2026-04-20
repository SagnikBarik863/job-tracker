import axios from 'axios'

export const fetchDummyJobs = async () => {
  const { data } = await axios.get('https://dummyjson.com/products?limit=8')
  return data.products.map((item) => ({
    id: `api-${item.id}`,
    company: item.brand || 'Acme Corp',
    role: item.title,
    location: 'Remote',
    locationType: 'Remote',
    salary: Math.round(item.price * 3000),
    platform: 'DummyJSON',
    status: 'Applied',
    appliedDate: new Date().toISOString().slice(0, 10),
    interviewDate: '',
    notes: item.description,
    bookmarked: false,
    website: `${(item.brand || 'acme').toLowerCase()}.com`,
  }))
}
