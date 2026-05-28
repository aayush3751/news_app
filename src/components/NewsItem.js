import React from 'react'

const NewsItem =(props)=> {

  
    // let {title,description,imageUrl,newsUrl,author,date,source}=props; // by this we cannot use props. to access the props
    return (
      <div className="card" style={{marginTop:'5%'}}>
      <span className="position-absolute top-0  translate-middle badge rounded-pill bg-danger" style={{zIndex:'1' ,left:'90%'}}>
   {props.source}
    <span className="visually-hidden">unread messages</span>
  </span>
  <img src={props.imageUrl} className="card-img-top" alt="..."/>
  <div className="card-body" >
    <h5 className="card-title">{props.title.slice(0,71)}..</h5>
    <p className="card-text">{props.description.slice(0,95)}..</p>
    <p className="card-text"><small className="text-body-secondary">BY  {props.author?props.author:"unknown"} on {new Date(props.date).toGMTString()} </small></p>
    <a href={props.newsUrl} target="-blank" className="btn btn-primary">Go somewhere</a>
  </div>
</div>
    )
  }


export default NewsItem