import React, {useState} from 'react'

export default function Textbar(props) {
  const handleupclick =()=>{
    console.log("Uppercase was clicked");
    setText("you have clicked on handleupclick  ")
  }
 const handleonchange =()=>{
    console.log("on change");
  }

  const[text, setText]= useState('Enter text here');
  setText("new text");//way to chsngre the state 
  return (
    <div>
        <h1>{props.heading}-{text}</h1>
      <div className="mb-3">
      
         <textarea className="form-control" value={text} onChange={handleonchange} id="mybox" rows="8"></textarea>
      </div>
         <button className="btn btn-primary" onClick={handleupclick}>convert to uppercase</button>
        
      </div>
  )
}





