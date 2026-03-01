import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { ArrowLeft, Save } from 'lucide-react'

const DOG_IMAGE_URL = '/dog-background.jpg'

const defaultCreatePet = async (payload) => {
  const baseURL = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '')
  const response = await fetch(`${baseURL}/pets`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })

  if (!response.ok) {
    let message = 'Failed to add pet'
    try {
      const errorData = await response.json()
      message = errorData?.message || message
    } catch {
      // Keep default message when response body is not JSON.
    }
    throw new Error(message)
  }

  try {
    return await response.json()
  } catch {
    return null
  }
}

const AddPet = ({
  createPet = defaultCreatePet,
  redirectPath = '/shelter/dashboard'
}) => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    species: '',
    breed: '',
    age: '',
    gender: '',
    size: '',
    color: '',
    description: '',
    weight: '',
    is_vaccinated: false,
    is_neutered: false,
    special_needs: ''
  })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const payload = {
        ...formData,
        age: Number(formData.age),
        weight: formData.weight === '' ? null : Number(formData.weight)
      }

      await createPet(payload)
      toast.success('Pet added successfully')
      navigate(redirectPath)
    } catch (error) {
      const message =
        error?.response?.data?.message || error?.message || 'Failed to add pet'
      toast.error(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <style>{`
        .addpet-wrap {
          min-height: 100vh;
          background: linear-gradient(130deg, #b6c8d2 0%, #9ebac6 46%, #8caebc 100%);
          padding: 24px;
        }

        .addpet-layout {
          max-width: 1200px;
          margin: 0 auto;
          border-radius: 20px;
          overflow: hidden;
          background: #dce5ed;
          border: 1px solid #b7c4d1;
          box-shadow: 0 24px 48px rgba(15, 23, 42, 0.12);
          display: grid;
          grid-template-columns: 1fr;
        }

        .addpet-image {
          min-height: 340px;
          background-image: linear-gradient(180deg, rgba(8, 47, 73, 0.1), rgba(8, 47, 73, 0.18)), url(${DOG_IMAGE_URL});
          background-repeat: no-repeat;
          background-size: cover;
          background-position: center center;
        }

        .addpet-content {
          padding: 24px;
          background: #dce5ed;
        }

        .addpet-back {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          border: 0;
          background: transparent;
          color: #334155;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          margin-bottom: 16px;
          padding: 4px;
          transition: color 0.2s ease, transform 0.2s ease;
        }

        .addpet-back:hover {
          color: #0f766e;
          transform: translateX(-2px);
        }

        .addpet-title {
          margin: 0;
          font-size: clamp(1.5rem, 2vw, 2rem);
          color: #0f172a;
          line-height: 1.2;
          letter-spacing: -0.01em;
        }

        .addpet-subtitle {
          margin: 10px 0 0;
          color: #475569;
          font-size: 0.96rem;
        }

        .addpet-form {
          margin-top: 22px;
          display: grid;
          gap: 18px;
        }

        .addpet-grid {
          display: grid;
          gap: 14px;
          grid-template-columns: 1fr;
        }

        .addpet-field {
          display: grid;
          gap: 7px;
        }

        .addpet-label {
          font-size: 0.84rem;
          font-weight: 700;
          color: #334155;
        }

        .addpet-input,
        .addpet-textarea,
        .addpet-select {
          width: 100%;
          border: 1px solid #aebccc;
          background: #eaf0f5;
          color: #0f172a;
          border-radius: 12px;
          padding: 11px 12px;
          font-size: 0.95rem;
          transition: border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
        }

        .addpet-textarea {
          resize: vertical;
          min-height: 100px;
        }

        .addpet-input::placeholder,
        .addpet-textarea::placeholder {
          color: #94a3b8;
        }

        .addpet-input:hover,
        .addpet-textarea:hover,
        .addpet-select:hover {
          border-color: #8ea0b3;
          background: #f0f5f9;
        }

        .addpet-input:focus,
        .addpet-textarea:focus,
        .addpet-select:focus {
          outline: none;
          border-color: #0f766e;
          box-shadow: 0 0 0 4px rgba(15, 118, 110, 0.14);
          background: #f3f7fb;
        }

        .addpet-check-grid {
          display: grid;
          gap: 12px;
          grid-template-columns: 1fr;
        }

        .addpet-check-item {
          display: flex;
          align-items: center;
          gap: 10px;
          border: 1px solid #b2c1cf;
          border-radius: 12px;
          background: #eaf0f5;
          padding: 12px;
          cursor: pointer;
          font-weight: 600;
          color: #334155;
          transition: border-color 0.2s ease, background-color 0.2s ease;
        }

        .addpet-check-item:hover {
          border-color: #8ea0b3;
          background: #f0f5f9;
        }

        .addpet-check {
          width: 16px;
          height: 16px;
          accent-color: #0f766e;
        }

        .addpet-actions {
          display: flex;
          justify-content: flex-end;
          gap: 10px;
          margin-top: 4px;
        }

        .addpet-btn {
          border-radius: 11px;
          padding: 11px 16px;
          font-weight: 700;
          font-size: 0.92rem;
          border: 1px solid transparent;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          transition: transform 0.15s ease, box-shadow 0.2s ease, background-color 0.2s ease, border-color 0.2s ease;
        }

        .addpet-btn:active {
          transform: translateY(1px);
        }

        .addpet-btn:disabled {
          opacity: 0.65;
          cursor: not-allowed;
          transform: none;
          box-shadow: none;
        }

        .addpet-btn-outline {
          color: #334155;
          border-color: #aebccc;
          background: #eaf0f5;
        }

        .addpet-btn-outline:hover {
          background: #f0f5f9;
          border-color: #8ea0b3;
        }

        .addpet-btn-primary {
          color: #ffffff;
          background: #0f766e;
          border-color: #0f766e;
          box-shadow: 0 8px 20px rgba(15, 118, 110, 0.28);
        }

        .addpet-btn-primary:hover {
          background: #115e59;
          border-color: #115e59;
          box-shadow: 0 10px 24px rgba(17, 94, 89, 0.32);
        }

        .addpet-spinner {
          width: 14px;
          height: 14px;
          border: 2px solid rgba(255, 255, 255, 0.45);
          border-top-color: #ffffff;
          border-radius: 50%;
          animation: addpet-spin 0.8s linear infinite;
        }

        @keyframes addpet-spin {
          to {
            transform: rotate(360deg);
          }
        }

        @media (min-width: 768px) {
          .addpet-wrap {
            padding: 30px;
          }

          .addpet-content {
            padding: 30px;
          }

          .addpet-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .addpet-check-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (min-width: 1024px) {
          .addpet-layout {
            grid-template-columns: minmax(360px, 42%) 1fr;
          }

          .addpet-image {
            min-height: 100%;
            background-position: left center;
          }

          .addpet-content {
            max-height: calc(100vh - 60px);
            overflow-y: auto;
            scrollbar-width: none;
            -ms-overflow-style: none;
          }

          .addpet-content::-webkit-scrollbar {
            display: none;
          }
        }
      `}</style>

      <div className="addpet-wrap">
        <div className="addpet-layout">
          <div className="addpet-image" role="img" aria-label="Dog background" />

          <div className="addpet-content">
            <button
              onClick={() => navigate(redirectPath)}
              className="addpet-back"
              type="button"
            >
              <ArrowLeft size={16} />
              Back to Dashboard
            </button>

            <h1 className="addpet-title">Register New Pet</h1>
            <p className="addpet-subtitle">
              Add a pet using fields supported by your backend registration API.
            </p>

            <form onSubmit={handleSubmit} className="addpet-form">
              <div className="addpet-grid">
                <div className="addpet-field">
                  <label htmlFor="name" className="addpet-label">Pet Name *</label>
                  <input id="name" name="name" type="text" value={formData.name} onChange={handleChange} className="addpet-input" required />
                </div>

                <div className="addpet-field">
                  <label htmlFor="species" className="addpet-label">Species *</label>
                  <select id="species" name="species" value={formData.species} onChange={handleChange} className="addpet-select" required>
                    <option value="">Select species</option>
                    <option value="dog">Dog</option>
                    <option value="cat">Cat</option>
                    <option value="bird">Bird</option>
                    <option value="rabbit">Rabbit</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="addpet-field">
                  <label htmlFor="breed" className="addpet-label">Breed</label>
                  <input id="breed" name="breed" type="text" value={formData.breed} onChange={handleChange} className="addpet-input" placeholder="e.g. Golden Retriever" />
                </div>

                <div className="addpet-field">
                  <label htmlFor="age" className="addpet-label">Age (years) *</label>
                  <input id="age" name="age" type="number" min="0" max="30" value={formData.age} onChange={handleChange} className="addpet-input" required />
                </div>

                <div className="addpet-field">
                  <label htmlFor="gender" className="addpet-label">Gender *</label>
                  <select id="gender" name="gender" value={formData.gender} onChange={handleChange} className="addpet-select" required>
                    <option value="">Select gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>

                <div className="addpet-field">
                  <label htmlFor="size" className="addpet-label">Size *</label>
                  <select id="size" name="size" value={formData.size} onChange={handleChange} className="addpet-select" required>
                    <option value="">Select size</option>
                    <option value="small">Small</option>
                    <option value="medium">Medium</option>
                    <option value="large">Large</option>
                  </select>
                </div>

                <div className="addpet-field">
                  <label htmlFor="color" className="addpet-label">Color</label>
                  <input id="color" name="color" type="text" value={formData.color} onChange={handleChange} className="addpet-input" placeholder="e.g. Brown, White" />
                </div>

                <div className="addpet-field">
                  <label htmlFor="weight" className="addpet-label">Weight (kg)</label>
                  <input id="weight" name="weight" type="number" step="0.01" min="0" value={formData.weight} onChange={handleChange} className="addpet-input" placeholder="e.g. 12.5" />
                </div>
              </div>

              <div className="addpet-field">
                <label htmlFor="description" className="addpet-label">Description</label>
                <textarea id="description" name="description" rows={4} value={formData.description} onChange={handleChange} className="addpet-textarea" placeholder="Temperament, behavior, care notes..." />
              </div>

              <div className="addpet-field">
                <label htmlFor="special_needs" className="addpet-label">Special Needs</label>
                <textarea id="special_needs" name="special_needs" rows={3} value={formData.special_needs} onChange={handleChange} className="addpet-textarea" placeholder="Medical or special care requirements..." />
              </div>

              <div className="addpet-check-grid">
                <label className="addpet-check-item">
                  <input
                    type="checkbox"
                    name="is_vaccinated"
                    checked={formData.is_vaccinated}
                    onChange={handleChange}
                    className="addpet-check"
                  />
                  Vaccinated
                </label>

                <label className="addpet-check-item">
                  <input
                    type="checkbox"
                    name="is_neutered"
                    checked={formData.is_neutered}
                    onChange={handleChange}
                    className="addpet-check"
                  />
                  Neutered
                </label>
              </div>

              <div className="addpet-actions">
                <button type="button" onClick={() => navigate(redirectPath)} className="addpet-btn addpet-btn-outline">
                  Cancel
                </button>
                <button type="submit" disabled={loading} className="addpet-btn addpet-btn-primary">
                  {loading ? (
                    <>
                      <span className="addpet-spinner" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save size={16} />
                      Register Pet
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}

export default AddPet
