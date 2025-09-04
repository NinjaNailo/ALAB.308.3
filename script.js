// Part 1: Fizz Buzz

for (let i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("Fizz Buzz");                
    } else if (i % 3 === 0) {
        console.log("Fizz");       
    } else if (i % 5 === 0) {
        console.log("Buzz");       
    } else { 
        console.log(i);             
    }
}

// Part 2: Prime Time 

let n = 9;

for (let num = n + 1;  ; num++) {
    let isPrime = true;

    if (num <=1) {
        isPrimel = false;
    } else {

        for (let i=2; i< num; i++) {
            if (num % i === 0) {
                isPrime = false;
                break;
            }
        }
    }

        if (isPrime) {
            console.log(`The next prime after ${n} is ${num}`);
            break; // stop when prime found
        }
    }
    
    //Part 3: Feeling Loopy 
    

let csvData = "Index,Mass (kg),Spring 1 (m),Spring 2 (m)\n1,0.00,0.050,0.050\n2,0.49,0.066,0.066\n3,0.98,0.087,0.080\n4,1.47,0.116,0.108\n5,1.96,0.142,0.138\n6,2.45,0.166,0.158\n7,2.94,0.193,0.174\n8,3.43,0.204,0.192\n9,3.92,0.226,0.205\n10,4.41,0.238,0.232";

let cell = "" 
let cells = []
let allRows = []

for(let i=0; i<csvData.length;i++){
    if(csvData[i] === ","){
        cell += ` `
    }
    else if(csvData[i] === "\n"){
        cells.push(cell)
        cell = ""
    }
    else {
        cell += csvData[i]
    }
}
for(let i=0; i<cells.length;i++){
    console.log(cells[i])
}