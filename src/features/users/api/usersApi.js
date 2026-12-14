const API_URL = 'https://swapi.dev/api/people/'

export async function fetchUsers({ page, search, signal }) {
  const params = new URLSearchParams({ page: String(page), search })
  const response = await fetch(`${API_URL}?${params}`, { signal })

  if (!response.ok) {
    throw new Error('Unable to load users. Please try again.')
  }

  return response.json()
}
