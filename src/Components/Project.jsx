import React, { useCallback, useEffect, useRef, useState } from 'react'

function Project() {
    const [length, setlength] = useState(6);
    const [number, setnumber] = useState(false);
    const [charc, setcharc] = useState(false);
    const [Paswrd, setPaswrd] = useState("");

//use refrence for copy
let copy = useRef(null);


    const PaswrdGenrtor = useCallback(()=>{
 let pass = "";
 let string = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
 if(number) string += "1234567890";
 if(charc)  string += "~!@#$%^&*()_+-<>/?"

  for (let i = 0; i < length; i++) {
 let rndm =    Math.floor(Math.random()*string.length + 1);
 pass += string.charAt(rndm)
   
  }
setPaswrd(pass);
},[length,number,charc,setPaswrd])
  
useEffect(()=>{
PaswrdGenrtor()
},[length,number,charc,setPaswrd])

let copypass = useCallback(()=>{
copy.current.select();
    window.navigator.clipboard.writeText(Paswrd);
  
},[Paswrd])


return (
    <div className='main'>
        <div> 
          
            <input type="text" value={Paswrd} readOnly ref={copy}/>
            <button onClick={copypass}>Copy</button>
        </div>
        <div>
            <input type="range" min={6} max={100} value={length} onChange={(e)=>  setlength(e.target.value)}/>
            <label >Length : {length}</label>

            <input type="checkbox" defaultChecked={number} onChange={()=> setnumber((e)=> !e)}/>
            <label> Number</label>
             <input type="checkbox" defaultChecked={charc} onChange={()=> setcharc((e)=> !e)} />
             <label> Characters</label>
        </div>
    </div>
  )
}

export default Project