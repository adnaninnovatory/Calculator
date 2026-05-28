import React, { useEffect, useState } from "react";
import "./App.css";
import sun from "./assets/sun.png";
import moon from "./assets/half-moon.png";
import Screen from "./components/screen/Screen";
import KeyPad from "./components/keypad/KeyPad";

const App = () => {
  const [isDarkModeON, setDarkModeON] = useState(JSON.parse(localStorage.getItem('calculator-theme-mode')));
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");
  const [history,setHistory] = useState(JSON.parse(localStorage.getItem('calculator-expression-history')))
  useEffect(() => {
    localStorage.setItem('calculator-expression-history',JSON.stringify(history))
  }, [history]);
  useEffect(()=>{
    localStorage.setItem('calculator-theme-mode',JSON.stringify(isDarkModeON))
  },[isDarkModeON])
  const usedKeys = [
    8, 13, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 96, 97, 98, 99, 100, 101,
    102, 103, 104, 105, 106, 107, 109, 111, 187, 189, 190, 191,61
  ];
  const numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
  const operators = ["+", "-", "/", "*"];
  const handleKeyPress = (keyCode, key) => {
  
    console.log(keyCode, key);
    if (!keyCode) return;
    if (!usedKeys.includes(keyCode)) return;
    if (numbers.includes(key)) {
      console.log("Number");
      if (key === "0") {
        if (expression.length === 0) return;
      }
      calResult(expression+key)
      setExpression(expression+key)
    }
    if (operators.includes(key)) {
      console.log("Operator");
      if(!expression) return //if expression is empty then return

      const lastChar = expression.slice(-1);
      if(operators.includes(lastChar)) return
      if(lastChar==='.') return
      setExpression(expression+key)
    }
    if (keyCode === 8) {
      console.log("Backspace");
      if(!expression) return
      const removeLast = expression.slice(0,-1);
      calResult(removeLast)
      setExpression(removeLast)
      
    }
    if(key==='.'){
      if(!expression) return
      const lastChar = expression.slice(-1);
      if(!numbers.includes(lastChar)) return
      
      setExpression(expression+key)
    }
    if(keyCode===13 || keyCode===61){
      if(!expression) return
      calResult(expression)

      let tempHistory = [...history];
      if(history.length>20){
        tempHistory = tempHistory.splice(0,1);
      }

      tempHistory.push(expression)
      setHistory(tempHistory)
     
    }
  };
  const calResult = (exp)=>{
    const lastChar = exp.slice(-1);
    if(!numbers.includes(lastChar)) exp = exp.slice(0,-1);
    const result = eval(exp)
    setResult(result);
  }
  return (
    <div
      className="app"
      dark-theme={`${isDarkModeON ? "dark" : ""}`}
      onKeyDown={(event) => handleKeyPress(event.keyCode, event.key)}
    >
      <div className="app-calculator">
        <div className="app-calculator-navbar">
          <div
            className="app-calculator-navbar-toggle"
            onClick={() => setDarkModeON(!isDarkModeON)}
          >
            <div
              className={`app-calculator-navbar-toggle-circle ${
                isDarkModeON ? "active" : ""
              }`}
            />
          </div>
          <img src={isDarkModeON ? moon : sun} alt="" />
        </div>
        <Screen expression={expression} result={result} history={history}/>
        <KeyPad handleKeyPress={handleKeyPress} />
      </div>
    </div>
  );
};

export default App;
