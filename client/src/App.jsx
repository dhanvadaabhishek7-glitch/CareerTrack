import { useState, useEffect } from 'react'
import './App.css'

const API_BASE = 'http://localhost:5000/api/applications'

function App() {
  const [applications, setApplications] = useState([])
  const [company, setCompany] = useState('')
  const [role, setRole] = useState('')
  const [status, setStatus] = useState('Applied')
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)

  const fetchApplications = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await fetch(API_BASE)
      if (!response.ok) {
        throw new Error(`Failed to fetch applications: ${response.status}`)
      }
      const data = await response.json()
      setApplications(data)
    } catch (err) {
      setError(err.message)
      console.error('Fetch error:', err)
    } finally {
      setLoading(false)
    }
  }

  // Fetch all applications on load
  useEffect(() => {
    fetchApplications()
  }, [])

  const handleAddApplication = async (e) => {
    e.preventDefault()
    if (company.trim() === '' || role.trim() === '') {
      alert('Please enter company name and job role')
      return
    }

    try {
      setError(null)
      if (editingId !== null) {
        // Edit existing application
        const response = await fetch(`${API_BASE}/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ company, role, status })
        })
        if (!response.ok) {
          const errorData = await response.json()
          throw new Error(errorData.message || `Failed to update: ${response.status}`)
        }
        const updated = await response.json()
        setApplications(applications.map(app => app._id === editingId ? updated : app))
        setEditingId(null)
      } else {
        // Add new application
        const response = await fetch(API_BASE, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ company, role, status })
        })
        if (!response.ok) {
          const errorData = await response.json()
          throw new Error(errorData.message || `Failed to add: ${response.status}`)
        }
        const created = await response.json()
        setApplications([...applications, created])
      }
      setCompany('')
      setRole('')
      setStatus('Applied')
    } catch (err) {
      setError(err.message)
      console.error('Add/Edit error:', err)
    }
  }

  const editApplication = (app) => {
    setCompany(app.company)
    setRole(app.role)
    setStatus(app.status)
    setEditingId(app._id)
  }

  const deleteApplication = async (id) => {
    try {
      setError(null)
      const response = await fetch(`${API_BASE}/${id}`, {
        method: 'DELETE'
      })
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || `Failed to delete: ${response.status}`)
      }
      setApplications(applications.filter(app => app._id !== id))
    } catch (err) {
      setError(err.message)
      console.error('Delete error:', err)
    }
  }

  const stats = {
    total: applications.length,
    applied: applications.filter(a => a.status === 'Applied').length,
    interview: applications.filter(a => a.status === 'Interview').length,
    selected: applications.filter(a => a.status === 'Selected').length
  }

  return (
    <div>
      <h1>CareerTrack</h1>
      <p>Track your placement applications in one place.</p>

      <h2>Placement Dashboard</h2>

      <div>
        <h3>Total Applications</h3>
        <p>{stats.total}</p>
      </div>

      <div>
        <h3>Applied</h3>
        <p>{stats.applied}</p>
      </div>

      <div>
        <h3>Interviews</h3>
        <p>{stats.interview}</p>
      </div>

      <div>
        <h3>Selected</h3>
        <p>{stats.selected}</p>
      </div>

      <h2>Add New Application</h2>

      {error && (
        <div style={{ color: 'red', marginBottom: '16px', padding: '10px', background: '#ffe6e6', borderRadius: '4px' }}>
          Error: {error}
        </div>
      )}

      <form onSubmit={handleAddApplication}>
        <input
          type="text"
          placeholder="Company Name"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />

        <input
          type="text"
          placeholder="Job Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Selected">Selected</option>
          <option value="Rejected">Rejected</option>
        </select>

        <button type="submit">
          {editingId !== null ? 'Update Application' : 'Add Application'}
        </button>

        {editingId !== null && (
          <button
            type="button"
            onClick={() => {
              setCompany('')
              setRole('')
              setStatus('Applied')
              setEditingId(null)
            }}
            style={{ marginLeft: '10px', background: '#666' }}
          >
            Cancel Edit
          </button>
        )}
      </form>

      <h2>My Applications</h2>

      {loading ? (
        <p>Loading applications...</p>
      ) : applications.length === 0 ? (
        <p>No applications added yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Company</th>
              <th>Job Role</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {applications.map((app) => (
              <tr key={app._id}>
                <td>{app.company}</td>
                <td>{app.role}</td>
                <td>{app.status}</td>
                <td>
                  <button onClick={() => editApplication(app)}>
                    Edit
                  </button>
                  <button
                    onClick={() => deleteApplication(app._id)}
                    style={{ marginLeft: '8px', background: '#dc2626' }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default App