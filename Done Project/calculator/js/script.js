
    // Custom Cursor
    let cursorDot = document.getElementById("cursorDot");
    let cursorCircle = document.getElementById("cursorCircle");
    window.addEventListener("mousemove", (e) => {
        let posX = e.clientX;
        let posY = e.clientY;
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;
        
        cursorCircle.animate({
            left : `${posX}px`,
            top : `${posY}px`
        }, {duration: 500, fill:"forwards"});
    });
    
    // Calculator
    let firstValue = 0;
    let secondValue = 0;
    let operator = '';
    let display = document.getElementById("display");
    let currentValue = 0
    display.innerText = currentValue;
    const updateDisplay = () => {
        currentValue = display.innerText;
    }
    document.querySelectorAll('.numberBtn').forEach(numberBtn => {
        numberBtn.addEventListener("click", ()=> {
            let value = numberBtn.innerText;
            if(display.innerText == 0){
                display.innerText = value;
            }else{
                display.innerText += value;
            }
            updateDisplay();
        });
    });

    document.querySelector(".dotBtn").addEventListener("click", () => {
        if(!currentValue.includes('.')){
            display.innerText += '.';
        }
    });

    document.querySelectorAll(".operatorBtn").forEach(operatorBtn => {
        operatorBtn.addEventListener("click", ()=> {
            let operatorValue = operatorBtn.innerText;
            if(!currentValue.includes('+','-','*','/')){
                if(firstValue == 0){
                    firstValue = currentValue;
                    operator = operatorValue;
                    display.innerText = 0;
                }else{
                    secondValue = currentValue;
                    display.innerText= `${firstValue} ${operatorValue} ${secondValue}`;
                }
            }
        });
    });
