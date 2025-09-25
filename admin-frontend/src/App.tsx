import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import LoginPage from "./pages/Login/LoginPage";
import About from "./pages/About";
import Blog from "./pages/Blogs/Blog";
import MainLayout from "./layout/MainLayout";
import AddBlogPage from "./pages/Blogs/AddBlog";
import EditBlogPage from "./pages/Blogs/EditBlog";

import Users from "./pages/Users/Users";
import AddUser from "./pages/Users/AddUser";
import EditUser from "./pages/Users/EditUser";


import Roles from "./pages/Roles/Roles";
import AddRole from "./pages/Roles/AddRole";
import EditRole from "./pages/Roles/EditRole";
import Profile from "./pages/Profile";
import PrivateRoute from "./auth/PrivateRoute";

const App = () => {
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/add" element={<AddBlogPage />} />
          <Route path="/blog/edit/:id" element={<EditBlogPage />} />

          <Route path="/users" element={<Users />} />
          <Route path="/user/add" element={<AddUser />} />
          <Route path="/user/edit/:id" element={<EditUser />} />

          <Route path="/roles" element={<Roles />} />
          <Route path="/role/add" element={<AddRole />} />
          <Route path="/role/edit/:id" element={<EditRole />} />

        </Routes>
        
      </MainLayout>
    </Router>
  );
};

export default App;
