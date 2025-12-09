let current = "0";
let history = "";
let operand = null;
let operator = null;
let justEvaluated = false;

const currentEl = document.getElementById('current');
const historyE1 = document.getElementById('history');


const updateDisplay = ()=> {
    currentEl.textContent = current;
    historyE1.textContent = history;
}

const isFiniteNumber = (val)=> Number.isFinite(Number(val));

const formatResult = (val)=>{
    const num = Number(val)
    if(!Number.isFinite(num)) return "خطا";
          // محدود کردن رقم‌های اعشاری اضافی
      const str = num.toString();
      if (str.includes("e")) return num.toPrecision(10).replace(/0+$/,"").replace(/\.$/,"");
      const fixed = Math.round(num * 1e10) / 1e10;
      return fixed.toString();

}
const applyOperator = (a, b, op)=> {
    const x = Number(a), y = Number(b);
    switch(op){
        case "+": return x + y;
        case "-": return x - y;
        case "_": return x - y;
        case "*": return x * y;
        case "×": return x * y;
        case "/": return y !== 0 ? x / y : "تقسیم بر صفر مجاز نیست";
        case "÷": return y !== 0 ? x / y :  "تقسیم بر صفر مجاز نیست";
        case "%": return x % y;
        default: return y;
    }
};

const appendNumber = (n)=> {
    if(justEvaluated) {current = "0"; justEvaluated = false}
    if(current === "0") current = n;
    else current += n;
    updateDisplay();
}

const addDot = ()=> {
    if(justEvaluated) {current = "0"; justEvaluated = false};
    if(!current.includes(".")) current += ".";
    updateDisplay();
}

const chooseOperator = (op)=> {
    if(!isFiniteNumber(current)) return;
    if(operand && operator !== null){
        const result = applyOperator(operand, current, operator);
            if(typeof result === "string"){  
                current = result
                history = ""
                operand = null
                operator = null
                justEvaluated = true
                return updateDisplay()
        }
        operand = formatResult(result);
        history = `${operand} ${op}`;
        operator = op;
        current = "0";

    }else{
        operand = current;
        history = `${operand} ${op}`;
        operator = op;
        current = "0"
    }
    updateDisplay();
}

const clearAll = ()=> {
    current = "0";
    history = "";
    operand = null;
    operator = null;
    justEvaluated = false;
    updateDisplay();
}

const deleteLast = ()=> {
    if(justEvaluated) {justEvaluated = false}
    if(current.length <= 1) current = "0";
    else current = current.slice(0, -1);
    updateDisplay(); 
}

const equals = ()=> {
    if(operand === null || operator === null) return;
    const result = applyOperator(operand, current, operator);
    if(typeof result === "string"){
        current = result;
        history = `${operand} ${operator} ${current}`;
        operand = null;
        operator = null;
        justEvaluated = true;
        return updateDisplay();
    }
    const formatted = formatResult(result);
    history = `${operand} ${operator} ${current} =`;
    current = formatted;
    operand = null;
    operator = null;
    justEvaluated = true;
    updateDisplay();
}

document.querySelectorAll("[data-num]").forEach(btn => {
    btn.addEventListener("click", () => appendNumber(btn.dataset.num));
});
document.querySelectorAll("[data-op]").forEach(btn => {
    btn.addEventListener("click", () => chooseOperator(btn.dataset.op));
});

document.querySelector("[data-dot]").addEventListener("click", addDot);
document.querySelector("[data-action='clear']").addEventListener("click", clearAll);
document.querySelector("[data-action='delete']").addEventListener("click", deleteLast)
document.querySelector("[data-action='equals']").addEventListener("click", equals);


// Keyboard support
window.addEventListener("keydown", () =>{
    const k = e.key;
    if(/\d/.test(k)) return appendNumber(k);
    if(k === ".") return addDot()
    if(["+", "-", "*", "/"].includes(k)) return chooseOperator(k);
    if(k === "Enter" || k === "=") return equals();
    if(k === "Backspace") return deleteLast();
    if(k.toLowerCase() === "c") return clearAll();
})