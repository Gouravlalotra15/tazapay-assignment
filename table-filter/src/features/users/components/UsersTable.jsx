function UsersTable({ users }) {
  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Gender</th>
            <th>Birth year</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.url}>
              <td>{user.name}</td>
              <td className="capitalize">{user.gender}</td>
              <td>{user.birth_year}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default UsersTable
