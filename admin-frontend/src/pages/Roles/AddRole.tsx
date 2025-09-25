import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../../config';
import LoadingSpinner from '../../components/loader/LoadingSpinner';

export default function AddRole() {
  const [role, setRole] = useState({ name: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/roles`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(role),
      });

      if (res.ok) navigate('/roles');
      else {
        const error = await res.json();
        alert(error.error || 'Failed to create role');
      }
    } catch (err) {
      console.error(err);
      alert('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-4">Add Role</h2>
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
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          disabled={loading}
        >
          {loading ? <LoadingSpinner /> : 'Add Role'}
        </button>
      </form>
    </div>
  );
}
