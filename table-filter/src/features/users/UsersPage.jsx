import Pagination from './components/Pagination'
import SearchInput from './components/SearchInput'
import UsersTable from './components/UsersTable'
import useUsers from './hooks/useUsers'
import './UsersPage.css'

function UsersPage() {
  const {
    search,
    setSearch,
    page,
    setPage,
    users,
    isLoading,
    error,
  } = useUsers()

  return (
    <div className="users-page">
      <div className="users-card">
        <div className="card-toolbar">
          <div>
            <h2>All people</h2>
            <p className="results-caption">Search results update as you type</p>
          </div>
          <SearchInput value={search} onChange={setSearch} />
        </div>

        <div className="results-region">
          {isLoading && (
            <p className="message">Loading ...</p>
          )}
          {error && (
            <p className="message message-error">{error}</p>
          )}
          {!isLoading && !error && users.length === 0 && (
            <p className="message">No people found. Try a different search.</p>
          )}
          {!error && users.length > 0 && <UsersTable users={users} />}
        </div>

        <Pagination
          page={page}
          hasUsers={users.length > 0}
          loading={isLoading}
          onPageChange={setPage}
        />
      </div>
    </div>
  )
}

export default UsersPage
