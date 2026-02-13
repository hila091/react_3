import React from 'react'
import { Link } from 'react-router-dom';

export default function VODItem({item}) {
  return (
    <div className='col-md-6 border p-2'>
      <h4>{item.title}</h4>
      <div>Release date: {item.release_date}</div>
      <img src={"https://image.tmdb.org/t/p/w500"+item.backdrop_path} alt="pic"/> 

      <Link to={`/vod/info/${item.id}`}>More info</Link>
    </div>
  )
}
