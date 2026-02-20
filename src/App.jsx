import React, { useState } from 'react'

import './App.css'

function App() {
  const [text,setText]=useState("");
  const countWords=(e)=>{
    setText(e.target.value)}
  const words= text.trim() === "" ? 0 : text.trim().split(" ").filter(word => word !== "").length;

  return (
    <>
     <div className="text-area">
      <textarea name="txt" id="" placeholder='Enter anything' value={text} onChange={countWords}></textarea>
     </div>
     <div className="display-count">
      <h3>You entered {words} words.</h3>
     </div>
      
      
    
    </>
  )
}

export default App
