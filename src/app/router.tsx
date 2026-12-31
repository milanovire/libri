import { Navigate, createBrowserRouter } from 'react-router-dom';
import { AboutPage } from '@pages/about';
import { HomePage } from '@pages/home';
import { AppLayout } from './ui/AppLayout';

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/about', element: <AboutPage /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]);
