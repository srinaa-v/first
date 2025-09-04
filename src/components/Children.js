import React from 'react'

function Children(props) {
  return (
    <div>
      <h1 style={{color: 'red', textAlign: 'center'}}>Hi {props.name} you are registered to{[props.course]} FROM {props.dept} Department</h1>
    </div>
  )
}

export default Children
