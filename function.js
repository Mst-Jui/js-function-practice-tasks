// Task-1

// Take four parameters. Multiply the four numbers and then return the result

function fourNumbers(w, x, y ,z){
  const multiply = w * x * y* z;
  return multiply;
}
const example = fourNumbers(2, 4, 6, 8);
console.log(example);
// output: 384



// Task-2

// Take a number if the number is odd multiply it by 2 and return the result. If the number is even divide it by two and return the result.

function numbers(x){
  if(x % 2 === 1){
    const odd = x * 2;
    return odd;
  }
  else{
    const even = x / 2;
    return even;
  }
}

const number = numbers(8);
console.log(number);


// Task-3

// Write a function called make_avg() which will take an array of integers and the size of that array and return the average of those values.

function makeAvg(array){
  let sum = 0;
  for(let i=0 ; i<array.length ; i++){
    sum = sum + array[i];
  }
  const avg = sum / array.length;
  return avg;
}

const array = [1, 2, 3,4];
const result = makeAvg(array);
console.log(result);
// output: 2.5



// Task-4

// Write a function called count_zero() which will take a binary string (Binary string is a string which is consist of only 0 and 1) as parameter and count how many 0’s are there in that string.

function countZero(str){
  let count = 0;
  for(let i=0 ; i<str.length ; i++){
    if(str[i] === "0"){
       count++;
    }
  }
  return count;
}
const binaryString = "10100100";
const finalResult = countZero(binaryString);
console.log(finalResult);

// Task-5

// Write a function called odd_even() which takes an integer value and tells whether this value is even or odd. If even return Even. If odd return Odd

function oddEven(x){
  if(x % 2 ===0){
    return "Even";
  }
  else{
    return "Odd";
  }
}
const xNumber = oddEven(13);
console.log(xNumber);


