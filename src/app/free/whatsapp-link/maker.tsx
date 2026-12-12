"use client";
import { useState } from "react";
import { Copy, ArrowUpRight } from "lucide-react";
export function LinkMaker(){
  const [number,setNumber]=useState("");
  const [message,setMessage]=useState("Hi, I’d like to check your availability.");
  const [status,report]=useState("");
  const digits=number.replace(/[\s()-]/g,"");
  const valid=/^\+[1-9]\d{7,14}$/.test(digits) && (!digits.startsWith("+91") || /^\+91[6-9]\d{9}$/.test(digits));
  const url="https://wa.me/"+digits.slice(1)+(message.trim()?"?text="+encodeURIComponent(message.trim()):"");
  async function copy(){
    try{await navigator.clipboard.writeText(url);report("Link copied.")}
    catch{report("Select the link above and copy it manually.")}
  }
  return <>
    <label>WhatsApp number with country code
      <input type="tel" placeholder="+91 98765 43210" value={number} maxLength={24} onChange={e=>{setNumber(e.target.value);report("")}}/>
    </label>
    {!valid&&number&&<p role="status">Start with + and the country code. Indian mobile numbers need 10 digits after +91.</p>}
    <label>Customer’s message (optional)
      <textarea rows={3} maxLength={350} value={message} onChange={e=>{setMessage(e.target.value);report("")}}/>
    </label>
    {valid&&<><label>Your link<input readOnly value={url} onFocus={e=>e.target.select()}/></label>
      <div className="actions"><button className="pill" onClick={copy}>Copy link <Copy/></button><a className="under" href={url} target="_blank" rel="noopener noreferrer">Try it <ArrowUpRight/></a></div>
      <p role="status">{status}</p></>}
    <p>Anyone with the link can read the number and message. Use a business number you’re happy to share.</p>
  </>
}
