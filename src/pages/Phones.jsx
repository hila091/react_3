import axios from 'axios';
import React, { useEffect, useRef, useState } from 'react'
import {useNavigate,useSearchParams} from 'react-router-dom';
import PhoneItem from '../components/PhoneItem';


export default function Phones() {
  const [list, setList] = useState([]);
  const inputRef = useRef();
  // מאפשר שיגור לכתובת אחרת דרך הג'יי אס 
  const nav = useNavigate();
  const [query] = useSearchParams();

  useEffect(() => {
    doApi();
    // query -> כדי שנעשה חיפוש יפעיל מחדש את האיי פי איי
  }, [query])

  const doApi = async () => {
    // ?s - איסוף קווארי
    const queryS = query.get("s") || "iphone"
    const url = "https://monkeys.co.il/api2/phones/search.php?s="+queryS;
    try {
      const resp = await axios.get(url);
      console.log(resp.data)
      // בודק שהמערך אכן קיים כדי שלא נקבל אירור
      if(resp.data[0]){
        setList(resp.data);
      }
    }
    catch (err) {
      console.log(err)
    }

  }

  const onSub = (e) => {
    // מונע את הברירת מחדל של שיגור הטופס
    e.preventDefault();
    console.log(inputRef.current.value);
    nav("/phones?s="+inputRef.current.value)
  }

  return (
    <div className='container'>
      <h1>Phones list:</h1>
      <form  onSubmit={onSub} className='col-lg-6 d-flex my-3'>
        <input ref={inputRef}  placeholder='Search for phones/cpu/gpu...' className='form-control' type="search" />
        <button className='btn btn-info'>Search</button> 
      </form>
      <div className='row'>
        {list.map(item => {
          return (
            <PhoneItem key={item.id} item={item} />
          )
        })}
      </div>
    </div>
  )
}
