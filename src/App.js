import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Textforms from './components/Textforms'
import About from './components/About'
import Alert from './components/Alert'


// import {
//   BrowserRouter as Router,

//  Routes,
//   Route
// }from "react-router-dom";



function App() {
  const [mode, setMode] = useState('light')// wheter datrk mode is enabeled or not
  const [alert, setAlert] = useState();

  const showAlert = (message, type) =>{
    setAlert({
      msg: message,
      type: type
    })
    setTimeout(() => {
      setAlert(null)
    }, 3000);
  }

  const toggleMode =()=>{
    if (mode ==='light'){
      setMode( 'dark')
      document.body.style.backgroundColor = '#021832ff';
      showAlert("Dark mode has been enabled","Success");
    }
    else{
      setMode ('light')
      document.body.style.backgroundColor = 'white';
        showAlert("Light mode has been enabled","success");
    }
  }
  return (
      <div>
    {/* <Router> */}
   <Navbar title="textApp" mode={mode} toggleMode={toggleMode}/>
   <Alert alert={alert}/>
   <div className='container my-3'>
{/* <Routes> */}
      {/* <Route path ="/about"element={ <About/>} */}
        
      <About/>
       {/* <Route path='/' element={<Textforms showAlert={showAlert} heading ="Enter the text to analyse below" mode= {mode}/> */}
      <Textforms showAlert={showAlert} heading ="Enter the text to analyse below" mode= {mode}/>

 

{/* </Routes> */}
   </div>
  {/* </Router> */}
  </div>

   


      
   

  )
}

export default App
