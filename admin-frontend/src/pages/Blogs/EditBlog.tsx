import EditBlog from '../../components/blogs/EditBlog';
import { useNavigate, useParams } from 'react-router-dom';

export default function EditBlogPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  if (!id) return <p>Invalid blog ID</p>;

  return (
    <div className="p-6">
      <EditBlog id={parseInt(id)} onUpdated={() => navigate('/blog')} />
    </div>
  );
}
