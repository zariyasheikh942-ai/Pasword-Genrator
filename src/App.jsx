import axios from 'axios'
import { useState } from 'react';
import Project from './Components/Project';



function App() {
// async function api(){
//   let response = await fetch('https://picsum.photos/v2/list');
//  let data = await response.json();
//  console.log(data);
 
//  }
// npm i axios
// const [apidata, setapidata] = useState([])
//  async function api(){
//      let response = await axios('https://picsum.photos/v2/list');
// setapidata(response.data);
     
// }
  return (
   <div className='card-container'>
{/* //    <h1>Api Calling</h1>
//    <button onClick={api}>Call Api</button>
//  {apidata.map((elm,index)=>{ */}
{/* // return <div class="card-container">
 
//     <div class="card">
//         <img src={elm.download_url} alt="Card Image" />
//         <h3>{elm.author}</h3>
//         <p>Short description goes here.</p>
//     </div>
// </div> */}
<center>
<h1 style={{ color: 'white', paddingBottom: 30}}>Password Genrator</h1></center>
<Project />
    </div>
  )
}

export default App