import React from 'react'

function Child(props) {
    console.log("Child render horhaaaa hhh ");
    
  return (
    <div>
        <h2>Im child</h2>
        <span>{props.grt}</span>
    </div>
  )
}

export default React.memo(Child)