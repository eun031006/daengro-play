import { useEffect } from "react";
import axios from "axios";

const App = ()=>{
  useEffect(async()=>{
    await axios.get('/api');
    console.log('5001번 실행');
  }, [])

  return(
    <h1>App 페이지입니다</h1>
  );
}

export default App;