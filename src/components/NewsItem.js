import React, { Component } from 'react'

export class NewsItem extends Component {

  render() {
    let {title,description,imageUrl,newsUrl,author,date,source}=this.props;
    return (
      <div className="card" style={{marginTop:'5%'}}>
      <span className="position-absolute top-0  translate-middle badge rounded-pill bg-danger" style={{zIndex:'1' ,left:'90%'}}>
   {source}
    <span className="visually-hidden">unread messages</span>
  </span>
  <img src={imageUrl} className="card-img-top" alt="..."/>
  <div className="card-body" >
    <h5 className="card-title">{title.slice(0,71)}..</h5>
    <p className="card-text">{description.slice(0,95)}..</p>
    <p className="card-text"><small className="text-body-secondary">BY  {author?author:"unknown"} on {new Date(date).toGMTString()} </small></p>
    <a href={newsUrl} target="-blank" className="btn btn-primary">Go somewhere</a>
  </div>
</div>
    )
  }
}

export default NewsItem