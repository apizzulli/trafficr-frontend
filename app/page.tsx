'use client';
import Image from "next/image";
import Button from '@mui/material/Button';
const boros = ["Brooklyn", "Queens", "Manhattan", "Bronx", "Staten Island"];

const getData = async (boro) => {
  const res = await fetch(`http://localhost:8000/data/boro_data/${boro}`);
  const data = await res.json();
  return data;
} 
export default function Home() {
  return (
    <div style={{columnGap:'3%',display:'flex', alignItems:'center', justifyContent:'center',height:'100vh',width:'100vw', backgroundColor:'blue'}}>
      
      {boros.map((boro, i) => ( 
        <div key={i} onClick={()=>getData(boro)} >
          <Button variant="outlined" style={{color:'white',borderColor:'white'}}>{boro}</Button>
        </div>
        ))
      }
     
    </div>
  );
}
