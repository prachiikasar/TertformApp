import React, { useState } from 'react'

export default function Textforms(props) {
    let handleUpClick = ()=>{
        // console.log("uppercase was clicked" + text);
        let newtext = text.toUpperCase();
        Settext (newtext)
        props.showAlert("converted to uppercase", "Success !")
    }

    let handlelowClick = ()=>{
        // console.log("uppercase was clicked" + text);
        let newtext = text.toLowerCase();
        Settext (newtext)
         props.showAlert("converted to lowercase", "Success !")
    }

        const handleonchange = (event)=>{
        // console.log("onchange")
        Settext(event.target.value)
    }


       const handleclearClick = (event)=>{
        // console.log("onchange")
        let newtext =''
        Settext (newtext)
         props.showAlert("clear text", "Success !")
    }

       const handlepasteClick = (event)=>{
        // console.log("onchange")
        event.preventDefault();
        const pastedText = event.clipboardData.getData('text');
        Settext(pastedText);
    }
     
    const handleCopy =()=>{
      var text = document.getElementById("mybox")
     text.select();
     navigator.clipboard.writeText(text.value);
      props.showAlert("text copied", "Success !")
      
    }

    const handleExtraSpaces =()=>{
      let newtext = text.split(/[ ]+/);
      Settext(newtext.join(" "))
       props.showAlert("Extra spaces are removed all done now", "Success !")
    }
    const [text,Settext]= useState(" ");
  return (
    <>
    <div className='container' style={{color: props.mode==='dark'?'white':'black'}}>
      
      <h1>{props.heading}</h1>
      <div className="mb-3">
  <textarea className="form-control" id="mybox" rows="8" value={text} onChange={handleonchange} style={{backgroundColor:props.mode==='dark'?'#3b4046ff':'white',color: props.mode==='dark'?'white':'black'}}></textarea>
</div>

     <button className="btn btn-primary mx-2" onClick={handleUpClick}>convert to uppercase</button>
     <button className="btn btn-primary mx-2" onClick={handlelowClick}>convert to lowercase</button>
     <button className="btn btn-primary mx-2" onClick={handleclearClick}>clear all</button>
     {/* <button className="btn btn-primary mx-2" onClick={handlepasteClick}>paste here</button> */}
     
     <button className="btn btn-primary mx-2" onClick={handleCopy}>copy text</button>
     <button className="btn btn-primary mx-2" onClick={handleExtraSpaces}>Remove extra spaces</button>


    </div>
    <div className='container' style={{color: props.mode==='dark'?'white':'black'}}>
        <h2>your text summary</h2>
        <p>{text.split(" ").length} words and {text.length} charaters</p>
        <h6>{0.008 * text.split("").length}minutes required</h6>
       <h6>preview</h6>
       <p>{text.length>0?text:"enter something in the textbox above to preview it here"}</p>
   
    </div>
    </>
  )
}

