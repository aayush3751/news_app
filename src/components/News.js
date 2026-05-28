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
    let url=`https://newsapi.org/v2/top-headlines?country=us&category=${props.category}&apikey=${props.apikey}&page=${pageNo}&pageSize=${props.pageSize}&category=${props.category}`;
    let data=await fetch(url);
    let result=await data.json();
    
    console.log(result);
    setArticles(result.articles);
    setTotalResult(result.totalResults);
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
    let url=`https://newsapi.org/v2/top-headlines?country=us&category=${props.category}&apikey=${props.apikey}&page=${page+1}&pageSize=${props.pageSize}&category=${props.category}`;
    let data=await fetch(url);
    let result=await data.json();
    
    console.log(result);
    setArticles(articles.concat(result.articles));
    setTotalResult(result.totalResults);
    setPage(page + 1);
    setLoading(false)

    
  };
 
    
    return (
     <>
     { loading &&<Spinner/>}
      <div className=" my-3 text-center">
      <h2 style={{textalign:'center'}}>Top-{props.category}-Headlines</h2>
      <InfiniteScroll
        dataLength={articles.length} //This is important to render the next data
        next={fetchMoreData}
        hasMore={articles.length!==totalResult}
        loader={<spinner/>}
        endMessage={
          <p style={{ textAlign: 'center' }}>
            <b>wait a while!</b>
          </p>
        }
      >
      <div className="container">
      <div className="row" >
      {!loading &&articles.map((element)=>{
        return <div className="col-md-4" key={element.url}> <NewsItem title={element.title?element.title:" "} description={element.description?element.description:" "} imageUrl={element.urlToImage?element.urlToImage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREzbxSP-LZFH4OyMjpm94xRNsnaA5nu2EPGw&s"} newsUrl={element.url} author={element.author} date={element.publishedAt} source={element.source.name}/>
        </div>
      })}
     </div>
     
      </div>
       </InfiniteScroll>
      {/* <div className="container d-flex justify-content-between">
      <button type="button" className="btn btn-dark" disabled={this.state.page<=1} onClick={this.handlePrevClick}>&larr; Prev</button>
      <button type="button" className="btn btn-dark" onClick={this.handleNextClick}>Next &rarr;</button>
      </div> */}
       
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