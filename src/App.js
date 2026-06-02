
import './App.css';
import Navbar from './components/Navbar'
import News from './components/News'
import React ,{useState} from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LoadingBar from "react-top-loading-bar";

const App = () => {
  let apikey=process.env.REACT_APP_NEWS_API;
  const [progress,setProgress]=useState(0)
 
  
    return (
      <BrowserRouter>
        <Navbar />
        <LoadingBar
        color="#f11946"
        progress={progress}
        
      />
        <Routes>
          <Route exact path="/" element={<News setProgress={setProgress} apikey={apikey} key="general" pageSize={5} category="general" />} />
          <Route exact path="/business" element={<News setProgress={setProgress}  apikey={apikey} key="business" pageSize={5} category="business" />} />
          <Route exact path="/entertainment" element={<News setProgress={setProgress} apikey={apikey} key="entertainment" pageSize={5} category="entertainment" />} />
          <Route exact path="/health" element={<News setProgress={setProgress} apikey={apikey} key="health" pageSize={5} category="health" />} />
          <Route exact path="/science" element={<News setProgress={setProgress} apikey={apikey} key="science" pageSize={5} category="science" />} />
          <Route exact path="/sports" element={<News setProgress={setProgress} apikey={apikey}  key="sports" pageSize={5} category="sports" />} />
          <Route exact path="/technology" element={<News setProgress={setProgress} apikey={apikey}  key="technology" pageSize={5} category="technology" />} />
        </Routes>
      </BrowserRouter>
    )
  
}

export default App
