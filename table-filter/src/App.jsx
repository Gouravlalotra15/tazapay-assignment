import { useState,useEffect } from "react";
import useDebounce from "./hooks/useDebounce";
import {fetchUsers} from "./api/fetchUsers"; 
import Pagination from "./component/Pagination";
const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);

  const [loading,setLoading] = useState(false)
  const [error,setError] = useState(null)

  const [users,setUsers] = useState([])

  const debouncedSearchTerm = useDebounce(searchTerm, 500);


  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await fetchUsers({ page, search: debouncedSearchTerm, signal });
          setUsers(data.results);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    return () => {
      controller.abort();
    };
  }, [debouncedSearchTerm, page]);

  return (
    <div>
      <label htmlFor="search">Search Users:</label>
      <input
        placeholder="Search users..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
      {!loading&&users.length===0&&<p>No Data found</p>}
      {!loading&&<table>
        <thead>
          {
            <tr>
              <th>Name</th>
              <th>Gender</th>
              <th>Birth Year</th>
            </tr>}
        </thead>
        <tbody>
          {users.length > 0 && (
            users.map((user) => (
              <tr key={user.url}><td>{user.name}</td>
                <td>{user.gender}</td>
                <td>{user.birth_year}</td>
              </tr>
            )))
          }
        </tbody>
        </table>}


        <div>
          <Pagination page={page} setPage={setPage} />
        </div>
    </div>
  );
};

export default App;

/// Build a small paginated, searchable table with a debounce and a loading or error state
// api call - { loading states, abortcontroller}
// table
//search component - { debounce}
