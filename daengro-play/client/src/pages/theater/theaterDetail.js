import { useParams } from "react-router-dom";
import Layout from "../../components/common/layout";
import TheaterDetailSection from "../../components/theater/theaterDetailSection";
import TheaterPlaySection from "../../components/theater/theaterPlaySection";
import { useEffect, useState } from "react";
import axios from "axios";

const TheaterDetailPage = ()=>{
  const {theaterId} = useParams();
  const [theater, setTheater] = useState(null);
  const [currentPlays, setCurrentPlays] = useState([]);
  const [upcomingPlays, setUpcomingPlays] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(()=>{
    const tmp = async()=>{
      try{
        setIsLoading(true);

        let res = await axios.get(`/api/theater/${theaterId}`);
        
        setTheater(res.data.theater);
        setCurrentPlays(res.data.currentPlays);
        setUpcomingPlays(res.data.upcomingPlays);
      }catch(err){
        console.log(err);
        alert('극장 조회 실패');
      }finally{
        setIsLoading(false);
      }
    };

    tmp();
  }, [theaterId]);

  if(isLoading){
    return(
      <Layout>
        <h1>로딩 중...</h1>
      </Layout>
    );
  }

  return(
    <Layout>
      {/* 극장 정보 */}
      <TheaterDetailSection theater={theater}/>
      {/* 공연 정보 */}
      <TheaterPlaySection currentPlays={currentPlays} upcomingPlays={upcomingPlays}/>
    </Layout>
  );
}

export default TheaterDetailPage;