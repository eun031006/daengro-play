import { SearchInput, SearchSection } from "../../styles/review/reviewSearchSection.styles";

const ReviewSearchSection = ({keyword, setKeyword, setCurrentPage})=>{

  const onInputChange = (e)=>{
    setKeyword(e.target.value);
    setCurrentPage(1);
  }

  return(
    <SearchSection>
      <SearchInput type="text" placeholder="좌석 번호 입력" value={keyword} onChange={onInputChange}/>
    </SearchSection>
  );
};

export default ReviewSearchSection;