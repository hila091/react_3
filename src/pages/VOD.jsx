import VODItem from '../components/VODItem';
import React, { useEffect, useState } from 'react'
import axios from 'axios';

export default function VOD() {
  const [allMovies , setallMovies] = useState([]);

  useEffect(()=>{
    getAPI();
  },[])

  const getAPI = async()=>{
  const url = "https://api.themoviedb.org/3/list/20?api_key=d4bc3c640586e7f90dc68d8b300247ff&language=en-US";
    try{
    const resp = await axios.get (url);
    console.log(resp.data.items);
    setallMovies(resp.data.items);
    }
    catch (err){
      console.log("error : ", err)
    }
  }


  return (
    <div className='container'>
    <h4>Welcome To VOD Page</h4>
    <section>
      <div style={{background:"#eee8aa"}} className='row'>
        {allMovies.map (item=>{
          return (
            <VODItem key = {item.id} item = {item}/>
          )
        })}
      </div>
    </section>
    </div>
  )

  
}
