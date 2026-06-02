const display = document.getElementById("display"); 

function appendToDisplay(input){
    display.value += input; 
}

function clearDisplay(){
    display.value = "";
}

function calculate(){
    // try{
    //     display.value = eval(display.value);
    // }
    // catch(error){
    //     display.value = "Error";
    // }
    
    try{
        const expression = display.value; 

        const numbers = expression.split(/[\+\-\*\/]/).map(Number); 
        const operators = expression.match(/[\+\-\*\/]/g) || []; 

        let i = 0; 

        while(i < operators.length){
            if(operators[i] === "*" || operators[i] === "/"){
                let result; 

                if(operators[i] === "*"){
                    result = numbers[i] * numbers[i+1]; 
                }else{
                    if(numbers[i+1] === 0){
                        display.value = "Error";
                        return;
                    }

                    result = numbers[i] / numbers[i+1]; 
                }

                numbers.splice(i,2, result);
                operators.splice(i, 1);

            }else{
                i++;
            }
        }

        let result = numbers[0];

        for (let i = 0; i < operators.length; i++) {
            if(operators[i] === "+"){
                result += numbers[i+1];
            
            }else{
                result -= numbers[i+1];
            }
        }
        
        display.value = result;
    } catch{
        display.value = "Error";
    }
}