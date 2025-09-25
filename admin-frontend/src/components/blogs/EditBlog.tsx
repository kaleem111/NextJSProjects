import { useEffect, useState } from 'react';
import LoadingSpinner from '../../components/loader/LoadingSpinner';
import { API_BASE_URL } from '../../config';

export default function EditPost({
  id,
  onUpdated,
}: {
  id: number;
  onUpdated: () => void;
}) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const res = await fetch(`${API_BASE_URL}/blogs/${id}`);
      const data = await res.json();
      setTitle(data.title);
      setContent(data.content || '');
      setLoading(false);
    };
    load();
  }, [id]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch(`${API_BASE_URL}/blogs/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ title, content }),
      headers: { 'Content-Type': 'application/json' },
    });
    onUpdated();
  };

  return (
    loading ? (
      <LoadingSpinner />
    ) : (
      <form onSubmit={handleUpdate} className="space-y-4 bg-yellow-50 p-6 shadow rounded">
        <h3 className="text-lg font-semibold">Edit Blog</h3>
        <input
          className="border p-2 w-full"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          className="border p-2 w-full"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <div className="flex gap-4">
          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Update
          </button>
          <button
            type="button"
            onClick={onUpdated}
            className="text-red-500 hover:underline"
          >
            Cancel
          </button>
        </div>
      </form>
    )
  );
}
