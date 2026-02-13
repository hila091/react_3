import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios';

export default function VODInfo() {
  const [item, setItem] = useState({id: "", title: "",original_title: "", overview: "",  poster_path: "",  backdrop_path: "",release_date: "",vote_average: 0, vote_count: 0});
  
  const [loading, setLoading] = useState(false);

  
  const nav = useNavigate();
  const params = useParams();
  useEffect(() => {
    getAPI();
  }, [params.id])

    const getAPI = async()=>{
    const url = "https://api.themoviedb.org/3/list/20?api_key=d4bc3c640586e7f90dc68d8b300247ff&language=en-US";
      try{
          setLoading(true);
          const resp = await axios.get (url);
          setItem(resp.data.items.find(item=> item.id == params.id));
          console.log(item);
          setLoading(false);
      }
      catch (err){
        console.log("error : ", err)
      }
    }



  return (
    <div className='container mt-3 text-center'>
      {/* {loading && <h2>Loading...</h2>} */}
      { loading ? <h2>Loading Movie....</h2> :
      <>
        <h2>{item.original_title}</h2>
        <hr />
        <img src={"https://image.tmdb.org/t/p/w500"+item.backdrop_path} alt="backdrop_path"/> 
        <h6>Description {item.overview}</h6><br />
        <img src={"https://image.tmdb.org/t/p/w500"+item.poster_path} alt="poster_path"/> 
        <hr />
        <div>Release date: {item.release_date} , Vote average: {item.vote_average} | Vote count: {item.vote_count}  </div>
        <button className='btn btn-info mt-3' onClick={() => {
          // -1 -> כמו ללחוץ בק/אחורה בדפדפן
          nav(-1)
        }}>Back to list</button>
      </>}
    </div>
  );
}