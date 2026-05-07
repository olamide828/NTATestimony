import { createContext, useContext, useState, useEffect } from 'react'
import { adminLogin as loginApi, getAdminMe } from '../utils/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(() => {
    const stored = localStorage.getItem('tp_admin')
    return stored ? JSON.parse(stored) : null
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('tp_admin_token')
    if (token) {
      getAdminMe()
        .then((res) => setAdmin(res.data.admin))
        .catch(() => logout())
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [])

  const login = async (email, password) => {
    const res = await loginApi({ email, password })
    const { token, admin } = res.data
    localStorage.setItem('tp_admin_token', token)
    localStorage.setItem('tp_admin', JSON.stringify(admin))
    setAdmin(admin)
    return admin
  }

  const logout = () => {
    localStorage.removeItem('tp_admin_token')
    localStorage.removeItem('tp_admin')
    setAdmin(null)
  }

  return (
    <AuthContext.Provider value={{ admin, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
