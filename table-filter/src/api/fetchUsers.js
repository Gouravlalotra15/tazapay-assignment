const API_URL = `https://swapi.dev/api/`

export async function fetchUsers({ page, search }) {

    const response =await fetch(`${API_URL}people/?page=${page}&search=${encodeURIComponent(search)}`);

    if(response.status !== 200) {
        throw new Error('Failed to fetch users');
    }

    return response.json();
}