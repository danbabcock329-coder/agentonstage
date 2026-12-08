"use client";
import { useState, type FormEvent } from "react";
export default function Newsletter(){
  const [email,setEmail]=useState(""); const [msg,setMsg]=useState("");
  async function submit(e:FormEvent){ e.preventDefault(); setMsg("…");
    const r=await fetch("/api/subscribe",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email})});
    const j=await r.json(); setMsg(j.message); }
  return (<form onSubmit={submit} className="newsletter">
    <p className="kicker">Weekly</p>
    <strong>AI on Stage, a weekly newsletter</strong>
    <p>New agent use cases for live events, once a week.</p>
    <div className="newsletter-row">
      <input type="email" required aria-label="Email address" placeholder="you@venue.com" value={email} onChange={e=>setEmail(e.target.value)}/>
      <button type="submit">Subscribe</button>
    </div>
    {msg&&<p className="form-msg" role="status">{msg}</p>}
  </form>);
}
