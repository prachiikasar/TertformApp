import React from 'react'

export default function Alert(props) {
     return (//if props .alert is evaluated then only proceed 
   props.alert && <div className={`alert alert-${props.alert.type} alert-dismissible fade show`} role="alert">
 {props.alert.type}:{props.alert.msg}
  <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
</div>
  )
}

