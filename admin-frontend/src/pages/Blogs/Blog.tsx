import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LoadingSpinner from '../../components/loader/LoadingSpinner';
import { API_BASE_URL } from '../../config';
interface Blog {
  id: number;
  title: string;
  content: string;
}

export default function Blogs() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const loadBlogs = async () => {
    setLoading(true);
    const res = await fetch(`${API_BASE_URL}/blogs`);
    const data = await res.json();
    setBlogs(data);
    setLoading(false);
  };

  useEffect(() => {
    loadBlogs();
  }, []);

  return (
    <div className="space-y-6 p-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">All Blogs</h2>
        <button
          onClick={() => navigate('/blog/add')}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Add Blog
        </button>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="bg-white shadow rounded overflow-hidden">
          <table className="min-w-full table-auto">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left">ID</th>
                <th className="px-6 py-3 text-left">Title</th>
                <th className="px-6 py-3 text-left">Content</th>
                <th className="px-6 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {blogs.map((blog) => (
                <tr key={blog.id} className="border-t">
                  <td className="px-6 py-4">{blog.id}</td>
                  <td className="px-6 py-4">{blog.title}</td>
                  <td className="px-6 py-4">{blog.content}</td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => navigate(`/blog/edit/${blog.id}`)}
                      className="text-blue-500 hover:underline"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
