'use client'
import Header from "./components/Header";
import Image from "next/image";
import { useState } from "react";
 
function Counter(props){
  const [count, setCount] = useState(props.initCounter)
  return (
    <div>
      {count}
      <button type="button"onClick={() => setCount(count+1)} >Increase</button>
      <button type="button"onClick={() => setCount(count-1)} >Decrease</button>
      <button type="button"onClick={() => setCount(0)} >Reset</button>
 
    </div>
  );
}
 
function Footer(){
  return (
    <div>
      <p>This is footer</p>
    </div>
  );
}
 
export default function Home() {
  return (
    <div>
      <Header />
      <p>My name is Sauce</p>
      <Counter initCounter={10}/>
      <Counter initCounter={-10}/>
      <Footer />
    </div>
  );
}
 