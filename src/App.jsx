import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { createBrowserRouter, RouterProvider, Link, Outlet } from 'react-router';
import CreateTest from './pages/test/CreateTest.jsx';
import TestDashboard from './pages/test/TestDashboard.jsx';
import TestGrid from './pages/test/TestGrid.jsx';

const Home = () => <h2>🏠 Home Page - Welcome!</h2>;
const About = () => <h2>ℹ️ About Page - Learn about us.</h2>;
const NotFound = () => <h2>⚠️ 404 - Page Not Found</h2>;

// 2. Define a Layout Component (with shared Navbar)
const RootLayout = () => {
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <nav style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
        {/* Always use <Link> instead of <a href> to prevent page reloads */}
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/create-test">Create Test</Link>
        <Link to="/test-dashboard">Test Dashboard</Link>
        <Link to="/test-grid">Test Grid</Link>
        <Link to="/contact-us">Broken Link (Test 404)</Link>
      </nav>
      <hr />
      <main style={{ marginTop: '20px' }}>
        {/* <Outlet> acts as a placeholder where child pages render */}
        <Outlet />
      </main>
    </div>
  );
}
// 3. Configure the Router Matrix
const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />, // Wraps children with the Navbar layout
    errorElement: <NotFound />, // Catches 404s and crashes
    children: [
      { index: true, element: <Home /> }, // Loads at http://localhost:5173/
      { path: 'about', element: <About /> }, // Loads at http://localhost:5173/about
      { path: 'create-test', element: <CreateTest /> },
      { path: 'test-dashboard', element: <TestDashboard /> },
      { path: 'test-grid', element: <TestGrid /> },
    ],
  },
]);

// 4. Export App component wrapped with the provider
function App() {
  const [count, setCount] = useState(0)
return <RouterProvider router={router} />;
}

export default App
