import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../../config';
import LoadingSpinner from '../../components/loader/LoadingSpinner';

interface Role {
  id: number;
  name: string;
}

export default function EditRole() {
  const { id } = useParams<{ id: string }>();
  const [role, setRole] = useState({ id: 0, name: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const loadRole = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${API_BASE_URL}/roles/${id}`);
        const data = await res.json();
        setRole(data);
      } catch (err) {
        console.error(err);
        alert('Failed to load role');
      } finally {
        setLoading(false);
      }
    };
    loadRole();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch(`${API_BASE_URL}/roles/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: role.name }),
      });

      if (res.ok) navigate('/roles');
      else {
        const error = await res.json();
        alert(error.error || 'Failed to update role');
      }
    } catch (err) {
      console.error(err);
      alert('Something went wrong');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="p-4 max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-4">Edit Role</h2>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={role.name}
          onChange={(e) => setRole({ ...role, name: e.target.value })}
          className="w-full p-2 border rounded"
          required
        />       
        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          disabled={saving}
        >
          {saving ? <LoadingSpinner /> : 'Update Role'}
        </button>
      </form>
    </div>
  );
}
