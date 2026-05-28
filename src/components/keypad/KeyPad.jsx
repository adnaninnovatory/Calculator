import React from 'react'
import './keypad.css'
const KeyPad = ({handleKeyPress}) => {
  const keys = [
    {
      label:'7',
      keyCode:55
    },
    {
      label:'8',
      keyCode:56
    },
    {
      label:'9',
      keyCode:57
    },
    {
      label:'4',
      keyCode:52
    },
    {
      label:'5',
      keyCode:53
    },
    {
      label:'6',
      keyCode:54
    },
    {
      label:'3',
      keyCode:51
    },
    {
      label:'2',
      keyCode:50
    },
    {
      label:'1',
      keyCode:49
    },
    {
      label:'0',
      keyCode:48
    },
    {
      label:'.',
      keyCode:190
    },
    {
      label:'=',
      keyCode:61
    },
  ];
  const symbols = [
    {
      label:'<-',
      keyCode:8,
      value:'backspace'
    },
    {
      label:'÷',
      keyCode:191,
      value:'/'
    },
    {
      label:'x',
      keyCode:56 || 106,
      value:'*'
    },
    {
      label:'+',
      keyCode:187 || 107,
      value:'+'
    },
    {
      label:'-',
      keyCode:189,
      value:'-'
    },
  ];
  return (
    <div className='keypad'>
      <div className="keypad_keys">
        {
          keys.map((item,index)=><p onClick={()=>handleKeyPress(item.keyCode,item.label)} key={index}>{item.label}</p>)
        }
      </div>
      <div className="keypad_symbols">
      {
          symbols.map((item,index)=><p onClick={()=>handleKeyPress(item.keyCode,item.value)} key={index}>{item.label}</p>)
      }
      </div>
    </div>
  )
}

export default KeyPad
