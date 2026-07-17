"use client";

import { useState } from "react";


export default function Home() {
  const [display, setDisplay] = useState("0");
   const buttonStyle =
  "bg-gray-200 hover:bg-gray-300 rounded p-4 text-xl font-semibold";
const handleClear = () => {
  setDisplay("0");
};
const handleBackspace =() =>{
  if(display.length ===1){
    setDisplay("0");
  }else{
    setDisplay(display.slice(0,-1));
  }
};
  const handleNumberClick = (number: string) => {
  setDisplay(display === "0" ? number : display + number);
};
const handleOperatorClick = (operator:string)=>{
  if(display === "0"){
    setDisplay(operator);
  }else{
    setDisplay(display + operator);
  }
};

const handleCalculate = ()=>{
  try{
  const expression = display
      .replace(/×/g, "*")
      .replace(/÷/g, "/");

    const result = eval(expression);

    setDisplay(result.toString());
  } 
  catch {
    setDisplay("Error");
  }

};

  return (
  <div className="flex justify-center items-center min-h-screen bg-gray-100">
    <div className="bg-white p-6 rounded-xl shadow-lg w-80">

      {/* Display */}
      <div className="bg-black text-white text-right text-3xl p-4 rounded mb-4">
        {display}
      </div>

      {/* Buttons */}
      <div className="grid grid-cols-4 gap-3">

        <button
        className={buttonStyle}
  onClick={handleClear}>C</button>
        <button
        className={buttonStyle}
        onClick={() => handleOperatorClick("÷")}
        >÷</button>
        <button className={buttonStyle}
        onClick={() => handleOperatorClick("×")}
        >
          ×
        </button>
        <button 
  className={buttonStyle}
  onClick={handleBackspace}
>
  ⌫
</button>
        
        

        <button
  className={buttonStyle}
  onClick={() => handleNumberClick("7")}
>
  7
</button>
        <button
  className={buttonStyle}
  onClick={() => 
    handleNumberClick("8")
  }
>
  8
</button>
        <button
  className={buttonStyle}
  onClick={() => handleNumberClick("9")}
>
  9
</button>
        <button className={buttonStyle}
        onClick={() => handleOperatorClick("-")}
        >
          -
        </button>

        <button
  className={buttonStyle}
  onClick={() => handleNumberClick("4")}
>
  4
</button>
        <button
  className={buttonStyle}
  onClick={() => handleNumberClick("5")}
>
  5
</button>
        <button
  className={buttonStyle}
  onClick={() => handleNumberClick("6")}
>
  6
</button>
        <button className={buttonStyle}
        onClick={() => handleOperatorClick("+")}
        >
          +
        </button>

        <button
  className={buttonStyle}
  onClick={() => handleNumberClick("1")}
>
  1
</button>
        <button
  className={buttonStyle}
  onClick={() => handleNumberClick("2")}
>
  2
</button>
        <button
  className={buttonStyle}
  onClick={() => handleNumberClick("3")}
>
  3
</button>
        
        <button
  className={buttonStyle}
  onClick={handleCalculate}
>
  =
</button>

       <button
  className={`${buttonStyle} col-span-4`}
  onClick={() => handleNumberClick("0")}
>
  0
</button>

      </div>
    </div>
  </div>
);
}