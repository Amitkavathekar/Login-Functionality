import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { getCurrentUser, logout } from "../utils/auth"

function Dashboard() {
  const navigate = useNavigate()

  useEffect(() => {
    const user = getCurrentUser()

    if (!user) {
      navigate("/login") // protecting route
    }
  }, [navigate])

  const Logoutfunctionality = () => {
    logout() // remove user from localStorage
    navigate("/login")
  }

  return (
    <div className="flex h-screen flex-col items-center justify-center">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      <p className="mt-2"> Welcome to Dashboard</p>

      <button
        onClick={Logoutfunctionality}
        className="mt-4 rounded bg-red-500 px-4 py-2 text-white"
      >
        Logout
      </button>
    </div>
  )
}

export default Dashboard
