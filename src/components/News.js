import React, {useEffect ,useState} from 'react'
import NewsItem from './NewsItem'
import PropTypes from 'prop-types'
import Spinner from './Spinner';
import InfiniteScroll from 'react-infinite-scroll-component';

const News = (props) => {
  
const [articles,setArticles]=useState([]);
const [loading,setLoading]=useState(false);
const [page,setPage]=useState(1);
const [totalResult,setTotalResult]=useState(0);


    // document.title=`${props.category}-News_monkey`
  
 const updateNews =async (pageNo)=>{
      props.setProgress(10)

     setLoading(true)
     let url=`https://gnews.io/api/v4/top-headlines?country=us&category=${props.category}&page=${pageNo}&max=${props.pageSize}&apikey=${props.apikey}`;
    let data=await fetch(url);
    let result=await data.json();
    
    console.log(result);
    setArticles(result.articles);
    setTotalResult(result.totalArticles);
    setLoading(false);
    setPage(pageNo);
    props.setProgress(100);
 }

useEffect (()=>{
 updateNews(1);
},[])
  // const componentDidMount = () => {
  //   console.log("hi i am cdm");
    
    
  
  //  handlePrevClick=async ()=>{
  //   this.updateNews(this.state.page-1)
  //setPage(page-1);
    
  // }
  // handleNextClick=async()=>{
    
  //   if (this.state.page + 1 > Math.ceil(this.state.totalresult / props.pageSize)) return;
  //   this.updateNews(this.state.page+1)
    //setPage(page+1);

    
  // }

 const fetchMoreData = async() => {
    let url=`https://gnews.io/api/v4/top-headlines?category=${props.category}&country=us&page=${page+1}&max=${props.pageSize}&apikey=${props.apikey}`;
    let data=await fetch(url);
    let result=await data.json();
  console.log(result);
    setArticles(articles.concat(result.articles));
    setTotalResult(result.totalArticles)
    setPage(page + 1);
    console.log(page);
    setLoading(false)

    
  };
 
    
    return (
     <>
     { loading &&<Spinner/>}
      <div className=" my-3 text-center">
      <h2 style={{textAlign:'center' , marginTop:'90px'}}>Top-{props.category}-Headlines</h2>
      <InfiniteScroll
      
        dataLength={articles?.length ||0} //This is important to render the next data
        next={fetchMoreData}
        hasMore={articles.length<totalResult}
        loader={<Spinner/>}
        endMessage={
          <p style={{ textAlign: 'center' }}>
            <b>wait a while!</b>
          </p>
        }
      >
      <div className="container">
      <div className="row" >
      {!loading &&articles?.map((element,index)=>{
        if (!element) {
      return null;
    }
        return <div className="col-md-4" key={`${element.url}-${index}`}> <NewsItem title={element.title?element.title:" "} description={element.description?element.description:" "} imageUrl={element.image?element.image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREzbxSP-LZFH4OyMjpm94xRNsnaA5nu2EPGw&s"} newsUrl={element.url} author={element.author} date={element.publishedAt} source={element.source?.name || "unknown"}/>
        </div>
      })}
     </div>
     
      </div>
       </InfiniteScroll>
      </div>
</>
    )
  }
  

News.defaultProps={
  country:'us',
  pageSize:8,
  category :'general'
}
News.propTypes={
  pageSize:PropTypes.number,
  category:PropTypes.string,
}
export default News