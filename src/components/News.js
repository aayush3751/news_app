import React, { Component } from 'react'
import NewsItem from './NewsItem'
import PropTypes from 'prop-types'
import { Spinner } from './Spinner';
import InfiniteScroll from 'react-infinite-scroll-component';

export class News extends Component {
  
static defaultProps={
  country:'us',
  pageSize:8,
  category :'general'
}
static propTypes={
  pageSize:PropTypes.number,
  category:PropTypes.string,
}
  constructor(props){
    super(props);
    console.log("i am a constructor");
    this.state={
      articles:[],
      loading:false,
      page:1,
      totalResult:0
    }
    document.title=`${this.props.category}-News_monkey`
  }
async updateNews(pageNo)
{
      this.props.setProgress(10)

     this.setState({loading:true})
    let url=`https://newsapi.org/v2/top-headlines?country=us&category=${this.props.category}&apikey=${this.props.apikey}&page=${pageNo}&pageSize=${this.props.pageSize}&category=${this.props.category}`;
    let data=await fetch(url);
    let result=await data.json();
    
    console.log(result);
    this.setState({
      articles:result.articles,
      totalResult: result.totalResults,
       loading:false,
       page:pageNo
    })
    this.props.setProgress(100)

}
  async componentDidMount()
  {
    console.log("hi i am cdm");
    this.updateNews(1);
    
  }
  //  handlePrevClick=async ()=>{
  //   this.updateNews(this.state.page-1)
    
  // }
  // handleNextClick=async()=>{
    
  //   if (this.state.page + 1 > Math.ceil(this.state.totalresult / this.props.pageSize)) return;
  //   this.updateNews(this.state.page+1)
    
  // }

 fetchMoreData = async() => {
    let url=`https://newsapi.org/v2/top-headlines?country=us&category=${this.props.category}&apikey=${this.props.apikey}&page=${this.state.page+1}&pageSize=${this.props.pageSize}&category=${this.props.category}`;
    let data=await fetch(url);
    let result=await data.json();
    
    console.log(result);
    this.setState({
      articles:this.state.articles.concat(result.articles),
      totalResult: result.totalResults,
      page: this.state.page + 1,
       loading:false

    })
  };
  render() {
    
    return (
     <>
     { this.state.loading &&<Spinner/>}
      <div className=" my-3 text-center">
      <h2 style={{textalign:'center'}}>Top-{this.props.category}-Headlines</h2>
      <InfiniteScroll
        dataLength={this.state.articles.length} //This is important to render the next data
        next={this.fetchMoreData}
        hasMore={this.state.articles.length!==this.state.totalResult}
        loader={<spinner/>}
        endMessage={
          <p style={{ textAlign: 'center' }}>
            <b>wait a while!</b>
          </p>
        }
      >
      <div className="container">
      <div className="row" >
      {!this.state.loading &&this.state.articles.map((element)=>{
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
  
}

export default News