import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const UserContext = createContext(null);

const UserProvider = (props)=>{
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  

  // 최초로 그려질 때 로그인한 사용자 정보를 가져옴
  // useEffect(()=>{
  //   const token = localStorage.getItem('accessToken');

  //   let tmp = async ()=>{
  //     try{
  //       let res = await axios.get('/api/user/loggedin', {
  //         headers: {
  //           Authorization: `Bearer ${localStorage.getItem('accessToken')}`
  //         },
  //         timeout: 5000,
  //       })
  //       setUser(res.data);
  //     }catch(err){
  //       console.error('loggedin 실패', err);
  //     }finally{
  //       setLoading(false);
  //     }
  //   }
  //   tmp();
  // }, []);
  useEffect(() => {
    const token = localStorage.getItem('accessToken');

    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    setUser({ isAuthenticated: true });  // 토큰 있으면 로그인 상태 유지

    const fetchUser = async () => {
      try {
        const res = await axios.get('/api/user/loggedin', {
          headers: { Authorization: `Bearer ${token}` },
          timeout: 5000,
        });
        setUser(res.data);  // 진짜 유저 정보
      } catch (err) {
        console.warn('loggedin 실패:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  return(
    // user는 어디서든 사용 가능
    // js 객체에서, {user : user} == {user}
    <UserContext.Provider value={{user, setUser, loading}}>
      {props.children}
    </UserContext.Provider>
  )
}

export default UserProvider;