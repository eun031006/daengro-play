import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { UserContext } from '../../provider/userProvider';

const ProtectedRouter = ({ children }) => {
  const { user, loading } = useContext(UserContext);

  if(loading){
    return <p>로그인 상태 확인 중...</p>
  }

  if (!user) {
    alert('로그인이 필요한 페이지입니다.');
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRouter;