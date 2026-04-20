import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import ApplicationForm from '../components/ApplicationForm'
import useApplications from '../hooks/useApplications'

const today = new Date().toISOString().slice(0, 10)

const AddApplication = () => {
  const { addApplication } = useApplications()
  const navigate = useNavigate()

  const handleSubmit = (data) => {
    addApplication(data)
    toast.success('Application added')
    navigate('/applications')
  }

  const defaults = {
    company: '',
    role: '',
    location: '',
    locationType: 'Remote',
    salary: '',
    platform: 'LinkedIn',
    status: 'Applied',
    appliedDate: today,
    interviewDate: '',
    notes: '',
    website: '',
  }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Add</p>
          <h1>New application</h1>
        </div>
      </div>
      <ApplicationForm defaultValues={defaults} onSubmit={handleSubmit} submitLabel="Create application" />
    </div>
  )
}

export default AddApplication
