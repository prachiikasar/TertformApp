import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar(props) {
    //what is props? it is passing of properties from the app.js component ande accepting the same props from the app.js to the another component props can be obj{},string ,num,
    //proptype? componment.proptype={//proptype give the type of props if userr use differt type then you see error in the console
    // title:proptype.string.isrequired//if isrequired then it is reuried to enter }
    //defaultprops? if not provided props then what value is to be sent on the props by default that was set to be in the defaultprops
  return (
   
        <nav className={`navbar navbar-expand-lg navbar-${props.mode} bg-${props.mode}`}>
  <div className="container-fluid">
    <a className="navbar-brand" href="#">{props.title}</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href ="#">Home</a>
        </li>
        {/* <li className="nav-item">
          <Link className="nav-link" to="/about">About</Link>
        </li> */}
        
    </ul>
       <div className={`form-check form-switch text-${props.mode==='light'? 'dark':'light'}`}>
            <input className="form-check-input" type="checkbox" role="switch"  onClick={props.toggleMode} id="switchCheckDefault"/>
            <label className="form-check-label" htmlfor="switchCheckDefault">Enable dark mode</label>
        </div>
    </div>
  </div>
</nav>
   
  )
}


