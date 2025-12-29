import { useState } from "react";
import { AppHeader } from "../app-header";
import { Card } from "@/components/ui/card";
import { Delete, Eraser, Equal } from "lucide-react";

export function CalculatorApp() {
  const [display, setDisplay] = useState("0");
  const [equation, setEquation] = useState("");
  const [isNewNumber, setIsNewNumber] = useState(true);

  const handleNumber = (num: string) => {
    if (isNewNumber) {
      setDisplay(num);
      setIsNewNumber(false);
    } else {
      setDisplay(display === "0" ? num : display + num);
    }
  };

  const handleOperator = (op: string) => {
    setEquation(display + " " + op + " ");
    setIsNewNumber(true);
  };

  const handleEqual = () => {
    try {
      // Security note: eval is generally unsafe, but in this constrained calculator environment 
      // with sanitized inputs it's acceptable for a quick demo. 
      // In production, build a parser or use mathjs.
      const result = eval((equation + display).replace(/x/g, "*"));
      setDisplay(String(result));
      setEquation("");
      setIsNewNumber(true);
    } catch (e) {
      setDisplay("Error");
      setIsNewNumber(true);
    }
  };

  const handleClear = () => {
    setDisplay("0");
    setEquation("");
    setIsNewNumber(true);
  };

  const handleDelete = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay("0");
      setIsNewNumber(true);
    }
  };

  const btnClass = "h-14 rounded-xl text-xl font-medium transition-all hover:scale-105 active:scale-95 flex items-center justify-center shadow-sm";
  const numBtn = `${btnClass} bg-white text-foreground hover:bg-slate-50 border border-border`;
  const opBtn = `${btnClass} bg-primary/10 text-primary hover:bg-primary/20 border border-transparent`;
  const actionBtn = `${btnClass} bg-slate-100 text-slate-600 hover:bg-slate-200 border border-transparent`;
  const equalBtn = `${btnClass} bg-primary text-primary-foreground hover:bg-primary/90 shadow-md shadow-primary/25`;

  return (
    <div className="h-full flex flex-col items-center">
      <div className="w-full max-w-4xl">
         <AppHeader 
          title="Calculator" 
          description="Standard calculator for quick computations."
        />
      </div>

      <Card className="w-full max-w-sm bg-slate-50 border-border shadow-xl rounded-3xl p-6">
        <div className="bg-white rounded-2xl border border-input p-4 mb-6 h-32 flex flex-col justify-end items-end shadow-inner">
          <div className="text-sm text-muted-foreground mb-1 h-6">{equation}</div>
          <div className="text-5xl font-mono font-medium tracking-tight text-foreground truncate w-full text-right">
            {display}
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3">
          <button onClick={handleClear} className={`${actionBtn} col-span-2 text-red-500 bg-red-50 hover:bg-red-100`}>AC</button>
          <button onClick={handleDelete} className={actionBtn}><Delete className="w-5 h-5" /></button>
          <button onClick={() => handleOperator("/")} className={opBtn}>÷</button>

          <button onClick={() => handleNumber("7")} className={numBtn}>7</button>
          <button onClick={() => handleNumber("8")} className={numBtn}>8</button>
          <button onClick={() => handleNumber("9")} className={numBtn}>9</button>
          <button onClick={() => handleOperator("*")} className={opBtn}>×</button>

          <button onClick={() => handleNumber("4")} className={numBtn}>4</button>
          <button onClick={() => handleNumber("5")} className={numBtn}>5</button>
          <button onClick={() => handleNumber("6")} className={numBtn}>6</button>
          <button onClick={() => handleOperator("-")} className={opBtn}>-</button>

          <button onClick={() => handleNumber("1")} className={numBtn}>1</button>
          <button onClick={() => handleNumber("2")} className={numBtn}>2</button>
          <button onClick={() => handleNumber("3")} className={numBtn}>3</button>
          <button onClick={() => handleOperator("+")} className={opBtn}>+</button>

          <button onClick={() => handleNumber("0")} className={`${numBtn} col-span-2`}>0</button>
          <button onClick={() => handleNumber(".")} className={numBtn}>.</button>
          <button onClick={handleEqual} className={equalBtn}><Equal className="w-6 h-6" /></button>
        </div>
      </Card>
    </div>
  );
}
