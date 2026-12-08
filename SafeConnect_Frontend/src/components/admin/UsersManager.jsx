import { useCallback, useEffect, useState } from 'react'
import { Ban, CheckCircle2, Search, Shield, UserCheck } from 'lucide-react'
import { listAdminUsers, setAdminUserBlocked } from '../../services/adminService'
import { AdminAlert, AdminLoadingState } from './AdminCommon.jsx'

function formatDate(iso) {
  if (!iso) return '—'
  try {
    return new Date(iso).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  } catch {
    return iso
  }
}

function UsersManager({ token }) {
  const [users, setUsers] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [alert, setAlert] = useState({ type: 'error', message: '' })
  const [updatingId, setUpdatingId] = useState(null)

  const loadUsers = useCallback(
    async (query = '') => {
      setLoading(true)
      try {
        const data = await listAdminUsers(token, query)
        setUsers(Array.isArray(data) ? data : [])
      } catch (err) {
        setAlert({ type: 'error', message: err.message })
      } finally {
        setLoading(false)
      }
    },
    [token]
  )

  useEffect(() => {
    loadUsers('')
  }, [loadUsers])

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    loadUsers(search)
  }

  const handleToggleBlock = async (user) => {
    setUpdatingId(user.id)
    setAlert({ type: 'error', message: '' })
    try {
      const updated = await setAdminUserBlocked(token, user.id, !user.blocked)
      setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)))
      setAlert({
        type: 'success',
        message: `${user.fullName} has been ${updated.blocked ? 'blocked' : 'unblocked'}.`,
      })
    } catch (err) {
      setAlert({ type: 'error', message: err.message })
    } finally {
      setUpdatingId(null)
    }
  }

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-3xl border border-lavender-200 shadow-card p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-purple-900">User Management</h2>
          <p className="text-xs sm:text-sm text-navy-600 mt-0.5">
            Search registered accounts and block or unblock user access. Passwords are never exposed.
          </p>
        </div>

        <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 w-full lg:w-auto">
          <div className="relative flex-1 lg:w-72">
            <Search className="h-4 w-4 text-purple-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, username, or email..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-lavender-50/40 border border-lavender-200 text-sm focus:outline-none focus:border-purple-500"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs sm:text-sm font-bold cursor-pointer"
          >
            Search
          </button>
        </form>
      </div>

      <AdminAlert
        type={alert.type}
        message={alert.message}
        onClose={() => setAlert({ type: 'error', message: '' })}
      />

      {loading ? (
        <AdminLoadingState label="Loading registered users..." />
      ) : (
        <div className="bg-white rounded-3xl border border-lavender-200 shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-lavender-50 border-b border-lavender-200 text-[11px] font-bold uppercase tracking-wider text-purple-900">
                  <th className="py-3.5 px-5">User</th>
                  <th className="py-3.5 px-4">Role</th>
                  <th className="py-3.5 px-4">Joined</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-lavender-100 text-sm">
                {users.map((user) => {
                  const isAdmin = user.role === 'ADMIN'
                  return (
                    <tr key={user.id} className="hover:bg-lavender-50/40 transition-colors">
                      <td className="py-3.5 px-5">
                        <p className="font-bold text-navy-900">
                          {user.fullName}
                          {user.username && (
                            <span className="ml-2 text-xs font-semibold text-purple-700">
                              @{user.username}
                            </span>
                          )}
                        </p>
                        <p className="text-xs text-navy-600">{user.email}</p>
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                            isAdmin
                              ? 'bg-purple-700 text-white'
                              : 'bg-lavender-100 text-purple-900'
                          }`}
                        >
                          {isAdmin && <Shield className="h-3 w-3" />}
                          {user.role}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-navy-600">
                        {formatDate(user.createdAt)}
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                            user.blocked
                              ? 'bg-red-50 text-red-700 border-red-200'
                              : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          }`}
                        >
                          {user.blocked ? (
                            <>
                              <Ban className="h-3 w-3" /> Blocked
                            </>
                          ) : (
                            <>
                              <CheckCircle2 className="h-3 w-3" /> Active
                            </>
                          )}
                        </span>
                      </td>
                      <td className="py-3.5 px-5 text-right">
                        {isAdmin ? (
                          <span className="text-xs text-navy-500 font-medium">Protected Admin</span>
                        ) : (
                          <button
                            type="button"
                            disabled={updatingId === user.id}
                            onClick={() => handleToggleBlock(user)}
                            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer disabled:opacity-50 ${
                              user.blocked
                                ? 'bg-emerald-50 hover:bg-emerald-600 text-emerald-800 hover:text-white border border-emerald-200'
                                : 'bg-red-50 hover:bg-red-600 text-red-700 hover:text-white border border-red-200'
                            }`}
                          >
                            {user.blocked ? (
                              <>
                                <UserCheck className="h-3.5 w-3.5" />
                                Unblock
                              </>
                            ) : (
                              <>
                                <Ban className="h-3.5 w-3.5" />
                                Block User
                              </>
                            )}
                          </button>
                        )}
                      </td>
                    </tr>
                  )
                })}

                {users.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-10 text-center text-sm text-navy-600">
                      No matching users found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

export default UsersManager
