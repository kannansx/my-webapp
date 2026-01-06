import { useEffect, useState } from "react";

const USERS_API = "https://fake-json-api.mock.beeceptor.com/users";

export interface User {
  id: number;
  name: string;
  company: string;
  username: string;
  email: string;
  address: string;
  zip: string;
  state: string;
  country: string;
  phone: string;
}


export default function UsersTable() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch(USERS_API);
        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }
        const data: User[] = await response.json();
        setUsers(data);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return <div className="p-4 text-gray-500">Loading users...</div>;
  }

  if (error) {
    return <div className="p-4 text-red-600">{error}</div>;
  }

  var object = Object()
  console.log(object);
  
  return (
    <div className="overflow-x-auto p-4">
      <table className="min-w-full border border-gray-200 rounded-lg">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-2 text-left">Name</th>
            <th className="px-4 py-2 text-left">Username</th>
            <th className="px-4 py-2 text-left">Company</th>
            <th className="px-4 py-2 text-left">Email</th>
            <th className="px-4 py-2 text-left">Phone</th>
            <th className="px-4 py-2 text-left">Location</th>
          </tr>
        </thead>
        <tbody className="text-start">
          {users.map((user) => (
            <tr
              key={user.id}
              className="border-t hover:bg-gray-50 transition"
            >
            
              <td className="border-r px-4 py-2 font-medium">{user.name}</td>
              <td className="border-r px-4 py-2 text-gray-600">{user.username}</td>
              <td className="border-r px-4 py-2">{user.company}</td>
              <td className="border-r px-4 py-2">{user.phone}</td>
              <td className="border-r px-4 py-2 text-sm text-gray-600">
                {user.state}, {user.country}
              </td>
              <td className="px-4 py-2 text-blue-600">{user.email}</td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
