import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../../config';
import LoadingSpinner from '../../components/loader/LoadingSpinner';

interface Role {
  id: number;
  name: string;
}

export default function RoleList() {
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const loadRoles = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/roles`);
      const data = await res.json();
      setRoles(data);
    } catch (err) {
      console.error(err);
      alert('Failed to load roles');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRoles();
  }, []);

  const handleDelete = async (id?: number) => {
    if (!id || !confirm('Are you sure?')) return;
    try {
      const res = await fetch(`${API_BASE_URL}/roles/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete failed');
      loadRoles();
    } catch (err) {
      console.error(err);
      alert((err as Error).message);
    }
  };

  return (
    <div className="p-4 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">All Roles</h2>
        <button
          onClick={() => navigate('/role/add')}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Add Role
        </button>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <table className="min-w-full table-auto bg-white shadow rounded overflow-hidden">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left">ID</th>
              <th className="px-6 py-3 text-left">Name</th>
              <th className="px-6 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {roles.map((role) => (
              <tr key={role.id} className="border-t">
                <td className="px-6 py-4">{role.id}</td>
                <td className="px-6 py-4">{role.name}</td>
                <td className="px-6 py-4 space-x-2">
                  <button
                    onClick={() => navigate(`/role/edit/${role.id}`)}
                    className="text-blue-500 hover:underline"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(role.id)}
                    className="text-red-500 hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
