"use client";
import {useState} from "react";
export default function Home(){
 const [topic,setTopic]=useState("Coffee universe");
 const [result,setResult]=useState(null);
 async function submit(e){e.preventDefault();try{const r=await fetch("/api/creative",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({topic,duration:30,ratio:"16:9"})});setResult(await r.json());}catch{setResult({error:"Request failed"});}}
 return <main style={{maxWidth:720,margin:"60px auto",padding:24,fontFamily:"system-ui"}}><h1>AI Creative Studio</h1><p>Day 1 — Mock storyboard / no AI charges</p><form onSubmit={submit}><label>Topic <input value={topic} onChange={e=>setTopic(e.target.value)} required /></label><button>Generate storyboard</button></form>{result&&<pre style={{whiteSpace:"pre-wrap"}}>{JSON.stringify(result,null,2)}</pre>}</main>;
}
