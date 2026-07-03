import Layout from "./componenets/Layout"
import Home from "./pages/Home"
import Projects from "./pages/Projects"
import ProjectDetail from "./pages/ProjectDetail"
import Blog from "./pages/Blog"
import BlogPost from "./pages/BlogPost"
import About from "./pages/About"
import Contact from "./pages/Contact"
import NotFound from "./pages/NotFound"
import { createBrowserRouter, RouterProvider } from 'react-router-dom';


const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <NotFound />,
    children: [
      { index: true,           element: <Home /> },
      { path: 'projects',      element: <Projects /> },
      { path: 'projects/:id',  element: <ProjectDetail /> },
      { path: 'blog',          element: <Blog /> },
      { path: 'blog/:slug',    element: <BlogPost /> },
      { path: 'about',         element: <About /> },
      { path: 'contact',       element: <Contact /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}


export default App;
