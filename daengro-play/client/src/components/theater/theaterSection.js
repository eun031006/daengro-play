import { useEffect, useState } from "react";
import axios from "axios";
import { TheaterListBody, TheaterListFooter, TheaterListHeader, TheaterListInput } from "../../styles/theater/theaterSection.styles";
import TheaterCard from "./theaterCard";
import { Pagination } from "@mui/material";

const TheaterSection = ()=>{
  const [theaterList, setTheaterList] = useState([]);
  const [keyword, setKeyword] = useState('');
  const [totalPage, setTotalPage] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  let cntPerPage = 6;

  useEffect(()=>{
    let tmp = async()=>{
      try{
        let res = await axios.get(
          `/api/theater?currentPage=${currentPage}&cnt=${cntPerPage}&keyword=${keyword}`
        );
        setTheaterList(res.data.theaterList);
        setTotalPage(res.data.totalPage);
      }catch(err){
        console.error("극장 목록 조회 실패", err);
        alert('극장 목록 조회 중 오류 발생');
      }
    };

    tmp();
  }, [currentPage, keyword]);

  const onInputChange = (e)=>{
    setKeyword(e.target.value);
    setCurrentPage(1);
  }

  const handleChange = (e, v)=>{
    setCurrentPage(v);
  }

  return(
    <section>
      <TheaterListHeader>
        <TheaterListInput placeholder="극장 검색" value={keyword} onChange={onInputChange}/>
      </TheaterListHeader>
      <TheaterListBody>
        {theaterList.map(
          (theater)=><TheaterCard key={theater.theaterId} theater={theater}/>
        )}
      </TheaterListBody>
      <TheaterListFooter>
        {totalPage > 0
        && <Pagination page={currentPage} count={totalPage} onChange={handleChange}/>}
      </TheaterListFooter>
    </section>
  );
}

export default TheaterSection;