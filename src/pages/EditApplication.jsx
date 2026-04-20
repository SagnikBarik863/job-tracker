import { useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import ApplicationForm from '../components/ApplicationForm'
import useApplications from '../hooks/useApplications'

const EditApplication = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { applications, updateApplication, deleteApplication } = useApplications()

  const current = useMemo(
    () => applications.find((app) => app.id === id),
    [applications, id],
  )

  if (!current) {
    return (
      <div className="page">
        <p className="eyebrow">Edit</p>
        <h1>Application not found</h1>
      </div>
    )
  }

  const handleSubmit = (data) => {
    updateApplication(id, data)
    toast.success('Application updated')
    navigate('/applications')
  }

  const handleDelete = () => {
    deleteApplication(id)
    toast.info('Application deleted')
    navigate('/applications')
  }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Edit</p>
          <h1>{current.company}</h1>
        </div>
        <button type="button" className="ghost-btn danger" onClick={handleDelete}>
          Delete
        </button>
      </div>
      <ApplicationForm
        defaultValues={current}
        onSubmit={handleSubmit}
        submitLabel="Save changes"
      />
    </div>
  )
}

export default EditApplication
