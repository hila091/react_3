import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
// npm install react-router-dom axios בשביל להשתמש בזה בפרוייקט צריך להוריד את ה

export default function PhoneInfo() {
  const [itemPhone, setItemPhone] = useState({ name: "", img_url: "", gpu: "", cpu: "", battery_score: "", camera_score: "", connect_score: "", total_score: "", price: "" });
  // ידאג להציג לואדינג
  const [loading, setLoading] = useState(false);

  const nav = useNavigate();
  // לאיסוף מידע של פארמס מהכתובת יו אר אל
  const params = useParams();
  useEffect(() => {
    doApi();
  }, [])

  const doApi = async () => {
    const url = "https://monkeys.co.il/api2/phones/single.php?id=" + params["id"]
    try {
      setLoading(true);
      const { data } = await axios.get(url);
      console.log(data)
      setItemPhone(data[0]);
      setLoading(false)
    } catch (error) {
      console.log(error)
    }
  }
  return (
    <div className='container mt-3 text-center'>
      {/* {loading && <h2>Loading...</h2>} */}
      { loading ? <h2>Loading 2222....</h2> :
      <>
        <h2>{itemPhone.name}</h2>
        <img src={itemPhone.img_url} height={170} alt="phone" />
        <div>Gpu: {itemPhone.gpu} , Cpu: {itemPhone.cpu}</div>
        <div>Battery score: {itemPhone.battery_score} , Total score: {itemPhone.total_score}</div>
        <div>Price: {itemPhone.price} NIS</div>
        <button className='btn btn-info mt-3' onClick={() => {
          // -1 -> כמו ללחוץ בק/אחורה בדפדפן
          nav(-1)
        }}>Back to list</button>
      </>}
    </div>
  )
}
