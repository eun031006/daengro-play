import '../src/styles/index.css';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ReactDOM from 'react-dom/client';
import App from './App';
import TheaterDetailPage from './pages/theater/theaterDetail';
import ReviewPage from './pages/review/review'
import MyReviewPage from './pages/review/myReview';
import ProtectedRouter from './components/utils/protectedRouter';
import UserProvider from './provider/userProvider';
import LoginPage from './pages/auth/login';
import JoinPage from './pages/auth/join';

const router = createBrowserRouter([
  {path: '/', element: <App/>},
  {path: '/login', element: <LoginPage/>},
  {path: '/join', element: <JoinPage/>},
  {path: '/theater/:theaterId', element: <TheaterDetailPage/>},
  {path: '/review/:theaterId', element: <ReviewPage/>},
  {path: '/review/my', element: <ProtectedRouter><MyReviewPage/></ProtectedRouter>},
]);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <UserProvider>
    <RouterProvider router={router}/>
  </UserProvider>
);