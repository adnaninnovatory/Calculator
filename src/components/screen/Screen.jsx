import React, { useEffect, useRef } from 'react'
import './screen.css'
const Screen = ({expression,result,history}) => {
  const resultRef = useRef();
  const expressionRef = useRef()
  useEffect(()=>{
    resultRef.current.scrollIntoView({
      behavior: "smooth"
    });;
  },[history])
  useEffect(()=>{
   expressionRef.current.scrollLeft = expressionRef.current.scrollWidth;
  },[expression])
  return (
    <div className='screen  custom-scroll'>
      <div className="screen_history">
       {history && history.map((item,index)=> <p key={index}>{item}</p>)}
      </div>
      <br />
      <div className="screen_expression custom-scroll" ref={expressionRef}>
        <p>{expression}</p>
      </div>
      <p className="screen_result" ref={resultRef}>
        {result}
      </p>
    </div>
  )
}

export default Screen
