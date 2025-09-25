import AddBlog from '../../components/blogs/AddBlog';
import { useNavigate } from 'react-router-dom';

export default function AddBlogPage() {
  const navigate = useNavigate();

  return (
    <div className="p-6">
      <AddBlog onCreated={() => navigate('/blog')} />
    </div>
  );
}
