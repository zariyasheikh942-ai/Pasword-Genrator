import React, { useCallback, useState } from 'react'
import Child from './Components/Child';

function Call() {
    const [x, setx] = useState(0);
  const add = useCallback(()=>{
setx((x)=> x+1 )
  },[])
  return (
    <div>
        <h1>{x}</h1>
        <button onClick={add}>Increment</button>
        <Child  grt="Hello frds"/>
    </div>
  )
}

export default Call