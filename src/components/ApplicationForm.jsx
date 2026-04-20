import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import {
  locationTypeOptions,
  platformOptions,
  statusOptions,
} from '../utils/helpers'

const schema = yup.object({
  company: yup.string().required('Company is required'),
  role: yup.string().required('Role is required'),
  location: yup.string().required('Location is required'),
  locationType: yup.string().required(),
  salary: yup.number().typeError('Enter a number').min(0),
  platform: yup.string().required(),
  status: yup.string().required(),
  appliedDate: yup.string().required('Applied date is required'),
  interviewDate: yup.string().nullable(),
  notes: yup.string().max(500, 'Keep it concise'),
  website: yup.string().nullable(),
})

const ApplicationForm = ({ defaultValues, onSubmit, submitLabel = 'Save' }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues,
  })

  useEffect(() => {
    reset(defaultValues)
  }, [defaultValues, reset])

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)}>
      <div className="form-grid">
        <label>
          Company *
          <input placeholder="Netflix" {...register('company')} />
          {errors.company && <span className="error">{errors.company.message}</span>}
        </label>

        <label>
          Role *
          <input placeholder="Frontend Engineer" {...register('role')} />
          {errors.role && <span className="error">{errors.role.message}</span>}
        </label>

        <label>
          Location *
          <input placeholder="Remote, USA" {...register('location')} />
          {errors.location && <span className="error">{errors.location.message}</span>}
        </label>

        <label>
          Location Type
          <select {...register('locationType')}>
            {locationTypeOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        <label>
          Salary Range
          <input type="number" placeholder="120000" {...register('salary')} />
          {errors.salary && <span className="error">{errors.salary.message}</span>}
        </label>

        <label>
          Platform
          <select {...register('platform')}>
            {platformOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        <label>
          Status
          <select {...register('status')}>
            {statusOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
            <option value="Interview Scheduled">Interview Scheduled</option>
          </select>
        </label>

        <label>
          Applied Date *
          <input type="date" {...register('appliedDate')} />
          {errors.appliedDate && (
            <span className="error">{errors.appliedDate.message}</span>
          )}
        </label>

        <label>
          Interview Date
          <input type="date" {...register('interviewDate')} />
        </label>

        <label>
          Company Website (for logo)
          <input placeholder="netflix.com" {...register('website')} />
        </label>

        <label className="wide">
          Notes
          <textarea rows="3" placeholder="Follow-up plan, recruiter notes..." {...register('notes')} />
          {errors.notes && <span className="error">{errors.notes.message}</span>}
        </label>
      </div>
      <button type="submit" className="primary-btn">
        {submitLabel}
      </button>
    </form>
  )
}

export default ApplicationForm
