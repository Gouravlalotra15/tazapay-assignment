import { useEffect, useState } from 'react'
import useDebounce from '../../../shared/hooks/useDebounce'
import { fetchUsers } from '../api/usersApi'

function useUsers() {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [request, setRequest] = useState({
    users: [],
    isLoading: true,
    error: null,
  })
  const debouncedSearch = useDebounce(search, 500)

  useEffect(() => {
    if (search !== debouncedSearch) return undefined

    const controller = new AbortController()

    async function loadUsers() {
      setRequest((current) => ({ ...current, isLoading: true, error: null }))

      try {
        const data = await fetchUsers({
          page,
          search: debouncedSearch,
          signal: controller.signal,
        })

        if (!controller.signal.aborted) {
          setRequest({
            users: data.results,
            isLoading: false,
            error: null,
          })
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setRequest((current) => ({
            ...current,
            isLoading: false,
            error: error instanceof Error ? error.message : 'An unexpected error occurred.',
          }))
        }
      }
    }

    loadUsers()
    return () => controller.abort()
  }, [debouncedSearch, page, search])

  function handleSearchChange(value) {
    setSearch(value)
    setPage(1)
    setRequest((current) => ({ ...current, isLoading: true, error: null }))
  }

  function handlePageChange(value) {
    setPage(value)
    setRequest((current) => ({ ...current, isLoading: true, error: null }))
  }

  return {
    search,
    setSearch: handleSearchChange,
    page,
    setPage: handlePageChange,
    ...request,
  }
}

export default useUsers
