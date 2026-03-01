import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import AddPet from './pages/shelter/AddPet'
import Success from './pages/shelter/Success'

const Dashboard = () => {
  return (
    <div className="page">
      <div className="card">
        <h1 className="title">Shelter Dashboard</h1>
        <p className="muted">This is a placeholder dashboard page.</p>
        <Link className="btn btn-primary" to="/shelter/pets/new">
          Add New Pet
        </Link>
      </div>
    </div>
  )
}

const App = () => {
  return (
    <Routes>
      {/* default route goes directly to the registration page */}
      <Route path="/" element={<AddPet />} />
      <Route path="/shelter/dashboard" element={<Dashboard />} />
      <Route path="/shelter/pets/new" element={<AddPet />} />
      <Route path="/shelter/success" element={<Success />} />
    </Routes>
  )
}

export default App
